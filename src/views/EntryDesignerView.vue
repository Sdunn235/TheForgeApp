<script>
import EntryForm from '@/components/organisms/EntryForm.vue';
import PageContentHeader from '@/components/molecules/PageContentHeader.vue';
import SkeletonCard from '@/components/atoms/SkeletonCard.vue';
import LibraryEntry from '@/models/LibraryEntry.js';
import LibraryCollection from '@/firebase/LibraryCollection.js';
import WorldCollection from '@/firebase/WorldCollection.js';
import CharacterLibrary from '@/models/CharacterLibrary.js';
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

    // inject:  From App.vue's provide. authUser = who is logged in.
    inject: ['authUser'],

    data: function () {
        return {
            loading: true,
            saving: false,
            error: '',
            world: null,
            entry: null,
            library: [],
            allowed: true,
        };
    },

    computed: {
        // The logged-in person's id. A computed, so it is always the
        // current authUser's, never a copy from when the page opened.
        uid: function () {
            return this.authUser.id;
        },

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
                this.world = await WorldCollection.getWorld(this.worldId);

                if (this.world === null) {
                    this.error = 'There is no World here.';

                    return;
                }

                if (!this.world.isCreator(this.uid)) {
                    this.allowed = false;

                    return;
                }

                // The School, Category and Skill menus list this World's
                // own, and the labels use this World's words
                this.library = await LibraryCollection.entries(this.worldId, true);
                CharacterLibrary.use(this.library, this.world);

                if (this.isNew) {
                    this.entry = new LibraryEntry({ kind: this.kindInfo.id });
                } else {
                    this.entry = await LibraryCollection.getEntry(this.worldId, this.entryId);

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
                await LibraryCollection.saveEntry(this.worldId, draft);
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

        // Like the Library's Delete: a group (or a skill) with something
        // still in it can't go, because what's in it would point at nothing
        remove: async function () {
            const inside = this.entry.usedBy(this.library);

            if (inside.length > 0) {
                const what = this.world.term(entryKinds[inside[0].kind].termKey).toLowerCase();

                this.error = this.entry.name + ' still has ' + inside.length + ' ' + what
                    + ' in it. Move them somewhere else or delete them first.';

                return;
            }

            this.saving = true;
            this.error = '';

            try {
                await LibraryCollection.deleteEntry(this.worldId, this.entry.id);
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
    <div class="container text-start">
        <PageContentHeader :title="world ? title : 'Entry Designer'" :description="subtitle" />

        <RouterLink v-if="world && !error" class="d-inline-block mb-3" :to="backToLibrary">
            <i class="bi bi-arrow-left" aria-hidden="true"></i> Back to the Library
        </RouterLink>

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
            <EntryForm :key="entry.id || 'new-' + kind" :entry="entry" :noun="noun"
                @save="save" @cancel="cancel" @delete="remove" />
        </fieldset>
    </div>
</template>
