<script>
import EntryForm from '@/components/organisms/EntryForm.vue';
import PageContentHeader from '@/components/molecules/PageContentHeader.vue';
import SkeletonCard from '@/components/atoms/SkeletonCard.vue';
import LibraryEntry from '@/models/LibraryEntry.js';
import LibraryApi from '@/api/LibraryApi.js';
import WorldsApi from '@/api/WorldsApi.js';
import { currentUserId } from '@/helpers/currentUser.js';
import { entryKinds } from '@/data/entryKinds.js';

// The Entry Designer: make or edit one Library entry. Creator only. With no
// entryId it starts a new entry of the kind in the address; with one, it
// loads that entry. EntryForm is the form; this page loads, saves, and
// goes back to the Library, on the same tab.
export default {
    components: { EntryForm, PageContentHeader, SkeletonCard },

    // props:   worldId, kind, entryId = from the address. /new has no
    //          entryId, so it stays null.
    props: {
        worldId: { type: String, required: true },
        kind: { type: String, required: true },
        entryId: { type: String, default: null },
    },

    data: function () {
        return {
            uid: currentUserId(),
            loading: true,
            saving: false,
            error: '',
            world: null,
            entry: null,
            allowed: true,
        };
    },

    computed: {
        isNew: function () {
            return this.entryId === null;
        },

        kindInfo: function () {
            return entryKinds[this.kind] || entryKinds.spell;
        },

        // This World's word for one of the kind: "Spell", or "Program"
        noun: function () {
            return this.world === null ? '' : this.world.termOne(this.kindInfo.termKey);
        },

        title: function () {
            return (this.isNew ? 'New ' : 'Edit ') + this.noun;
        },

        subtitle: function () {
            return this.world === null ? '' : this.world.name + ' › Library › ' + this.title;
        },

        backToLibrary: function () {
            return { name: 'library', params: { worldId: this.worldId }, query: { kind: this.kindInfo.id } };
        },
    },

    created: function () {
        this.load();
    },

    // watch:   Same page, different entry or World (see WorldFormView)
    watch: {
        entryId: function () {
            this.load();
        },
        worldId: function () {
            this.load();
        },
    },

    methods: {
        load: async function () {
            this.loading = true;
            this.error = '';
            this.allowed = true;
            this.entry = null;

            try {
                this.world = await WorldsApi.getWorld(this.worldId);

                if (this.world === null) {
                    this.error = 'There is no World here.';
                } else if (!this.world.isCreator(this.uid)) {
                    this.allowed = false;
                } else if (this.isNew) {
                    this.entry = new LibraryEntry({ kind: this.kindInfo.id });
                } else {
                    this.entry = await LibraryApi.getEntry(this.worldId, this.entryId);

                    if (this.entry === null) {
                        this.error = 'There is no entry here.';
                    }
                }
            } catch (problem) {
                console.error(problem);
                this.error = 'This entry could not be loaded. Try again in a moment.';
            } finally {
                this.loading = false;
            }
        },

        save: async function (draft) {
            this.saving = true;
            this.error = '';

            try {
                await LibraryApi.saveEntry(this.worldId, draft);
                this.$router.push(this.backToLibrary);
            } catch (problem) {
                console.error(problem);
                this.error = 'The entry could not be saved. Try again in a moment.';
            } finally {
                this.saving = false;
            }
        },

        cancel: function () {
            this.$router.push(this.backToLibrary);
        },

        remove: async function () {
            this.saving = true;
            this.error = '';

            try {
                await LibraryApi.deleteEntry(this.worldId, this.entry.id);
                this.$router.push(this.backToLibrary);
            } catch (problem) {
                console.error(problem);
                this.error = 'The entry could not be deleted. Try again in a moment.';
            } finally {
                this.saving = false;
            }
        },
    },
};
</script>

<template>
    <div class="container text-start mt-5 pt-5">
        <PageContentHeader :title="world ? title : 'Entry Designer'" :description="subtitle" />

        <div v-if="error" class="alert alert-danger" role="alert">
            <p class="mb-2">{{ error }}</p>
            <RouterLink v-if="world" :to="backToLibrary">Back to the Library</RouterLink>
        </div>

        <div v-if="loading" aria-busy="true">
            <SkeletonCard :lines="6" />
        </div>

        <div v-else-if="!allowed" class="alert alert-warning" role="alert">
            <p class="mb-2">Only this World's Creator can change its Library.</p>
            <RouterLink :to="backToLibrary">Back to the Library</RouterLink>
        </div>

        <!-- The disabled fieldset stops a second click while saving (as on
            Edit World). :key gives each entry a fresh form. -->
        <fieldset v-else-if="entry !== null" :disabled="saving">
            <EntryForm :key="entry.id || 'new-' + kind" :entry="entry" :noun="noun" :cost-term="world.term('mana')"
                @save="save" @cancel="cancel" @delete="remove" />
        </fieldset>
    </div>
</template>
