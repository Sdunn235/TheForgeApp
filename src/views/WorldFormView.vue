<script>
import ConfirmModal from '@/components/molecules/ConfirmModal.vue';
import PageContentHeader from '@/components/molecules/PageContentHeader.vue';
import SkeletonCard from '@/components/atoms/SkeletonCard.vue';
import WorldForm from '@/components/organisms/WorldForm.vue';
import World from '@/models/World.js';
import WorldCollection from '@/firebase/WorldCollection.js';
import LibraryCollection from '@/firebase/LibraryCollection.js';

// New World and Edit World, one page on two routes. With no worldId it
// starts a new World owned by the signed-in user, and a new World gets
// its own copy of the starter Library. With one, it loads that World,
// and only its Creator may change it. WorldForm is the form; this page
// loads, saves, and decides where to go after.
export default {
    components: { ConfirmModal, PageContentHeader, SkeletonCard, WorldForm },

    // props:   worldId = from the address on /worlds/:worldId/edit.
    //                    /worlds/new has none, so it stays null.
    props: {
        worldId: { type: String, default: null },
    },

    // inject:  From App.vue's provide. authUser = who is logged in.
    inject: ['authUser'],

    // data:    world   = what the form starts from
    //          allowed = false if the signed-in user isn't the Creator
    //          saving  = true while it saves or deletes
    //          dirty   = the form has changes that aren't saved (WorldForm's
    //                    dirty event)
    //          leaveConfirm, leaveTo, leaveApproved = the "leave without
    //                    saving?" pop-up, the same as Character Design's:
    //                    guardLeave remembers where you were going, a yes
    //                    sets leaveApproved, and the move happens once the
    //                    pop-up has finished closing (finishLeave)
    data: function () {
        return {
            loading: true,
            saving: false,
            error: '',
            world: null,
            allowed: true,
            dirty: false,
            leaveConfirm: {
                id: 'leaveWorldFormModal',
                title: 'Leave without saving?',
                message: 'You will lose the changes you made to this World. Are you sure you want to leave?',
                confirmLabel: 'Leave',
                cancelLabel: 'Keep Editing',
            },
            leaveTo: '',
            leaveApproved: false,
        };
    },

    computed: {
        // The logged-in person's id. A computed, so it is always the
        // current authUser's, never a copy from when the page opened.
        uid: function () {
            return this.authUser.id;
        },

        isNew: function () {
            return this.worldId === null;
        },

        title: function () {
            return this.isNew ? 'New World' : 'Edit World';
        },

        subtitle: function () {
            if (this.isNew) {
                return 'Name it, pick a genre, and rename anything you like.';
            }

            return this.world === null ? '' : this.world.name + ' · only this World\'s Creator can change these.';
        },
    },

    created: function () {
        this.load();
    },

    // watch:   The router keeps this same page when moving between its two
    //          routes or between two Worlds, so created() doesn't run
    //          again. Watching the prop starts over with the right World.
    watch: {
        worldId: function () {
            this.load();
        },
    },

    methods: {
        load: async function () {
            // Start over, so nothing from the last World is left behind
            this.loading = true;
            this.error = '';
            this.allowed = true;
            this.world = null;
            this.dirty = false;

            if (this.isNew) {
                this.world = new World({ ownerId: this.uid });
                this.loading = false;

                return;
            }

            try {
                const world = await WorldCollection.getWorld(this.worldId);

                if (world === null) {
                    this.error = 'There is no World here.';
                } else if (!world.isCreator(this.uid)) {
                    this.allowed = false;
                } else {
                    this.world = world;
                }
            } catch (problem) {
                console.error(problem);
                this.error = 'This World could not be loaded. Try again in a moment.';
            } finally {
                this.loading = false;
            }
        },

        save: async function (draft) {
            this.saving = true;
            this.error = '';

            try {
                const id = await WorldCollection.saveWorld(draft);

                // A new World gets its own copy of its genre's starter Library
                if (this.isNew) {
                    await LibraryCollection.addStarterEntries(id, draft.pack);
                }

                // Saved, so there is nothing to lose: leave without asking
                this.leaveApproved = true;
                this.$router.push({ name: 'world', params: { worldId: id } });
            } catch (problem) {
                console.error(problem);
                this.error = 'The World could not be saved. Try again in a moment.';
            } finally {
                this.saving = false;
            }
        },

        // Cancel goes back. With changes, the leave pop-up asks first, the
        // same as any other way out.
        cancel: function () {
            if (this.isNew) {
                this.$router.push({ name: 'worlds' });
            } else {
                this.$router.push({ name: 'world', params: { worldId: this.worldId } });
            }
        },

        remove: async function () {
            this.saving = true;
            this.error = '';

            try {
                await WorldCollection.deleteWorld(this.world.id);
                // The World is gone, so there is nothing to lose
                this.leaveApproved = true;
                this.$router.push({ name: 'worlds' });
            } catch (problem) {
                console.error(problem);
                this.error = 'The World could not be deleted. Try again in a moment.';
            } finally {
                this.saving = false;
            }
        },

        // --- Leaving --------------------------------------------------------

        // Let the move through when nothing would be lost, or once the
        // Creator has said yes. Otherwise remember where they were going,
        // ask, and stay for now. (The same as Character Design's guardLeave.)
        guardLeave: function (to) {
            if (this.leaveApproved || !this.dirty) {
                this.leaveApproved = false;

                return true;
            }

            this.leaveTo = to.fullPath;
            this.$refs.leaveModal.open();

            return false;
        },

        // The leave pop-up has finished closing. If the answer was yes, go
        // now. Waiting matters: leaving while it is still sliding shut stops
        // Bootstrap's clean-up, and the next page would not scroll.
        finishLeave: function () {
            if (this.leaveApproved) {
                this.$router.push(this.leaveTo);
            }
        },
    },

    // beforeRouteLeave:   The router asks before leaving this page, by any
    //                     route: Cancel, a link, the navbar, or Back.
    //                     Returning false keeps the Creator here.
    beforeRouteLeave: function (to) {
        return this.guardLeave(to);
    },

    // beforeRouteUpdate:  Same page, new address (New World → Edit World,
    //                     or another World's Edit). Same question.
    beforeRouteUpdate: function (to) {
        return this.guardLeave(to);
    },
};
</script>

<template>
    <div class="container text-start">
        <PageContentHeader :title="title" :description="subtitle" />

        <div v-if="error" class="alert alert-danger" role="alert">{{ error }}</div>

        <div v-if="loading" aria-busy="true">
            <SkeletonCard :lines="6" />
        </div>

        <div v-else-if="!allowed" class="alert alert-warning" role="alert">
            <p class="mb-2">Only this World's Creator can change it.</p>
            <RouterLink :to="{ name: 'world', params: { worldId } }">Back to the World</RouterLink>
        </div>

        <!-- A disabled fieldset disables every input and button inside it,
            even the ones inside WorldForm, so Save can't be clicked twice.
            :key makes a fresh WorldForm for each World: the form copies
            its World only once, when it is made. -->
        <fieldset v-else-if="world !== null" :disabled="saving">
            <WorldForm :key="world.id || 'new'" :world="world" @save="save" @cancel="cancel" @delete="remove"
                @dirty="dirty = $event" />
        </fieldset>

        <!-- One leave pop-up for every way out. Leaving waits until it has
            finished closing (finishLeave). -->
        <ConfirmModal ref="leaveModal" v-bind="leaveConfirm" danger @confirm="leaveApproved = true"
            @closed="finishLeave" />
    </div>
</template>
