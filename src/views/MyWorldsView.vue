<script>
import EmptyState from '@/components/molecules/EmptyState.vue';
import PageContentHeader from '@/components/molecules/PageContentHeader.vue';
import SkeletonCard from '@/components/atoms/SkeletonCard.vue';
import WorldCard from '@/components/molecules/WorldCard.vue';
import WorldCollection from '@/firebase/WorldCollection.js';
import RequestCollection from '@/firebase/RequestCollection.js';
import UserCollection from '@/firebase/UserCollection.js';
import { entryKinds } from '@/data/entryKinds.js';

// My Worlds: the Worlds I create and the Worlds I play in. Everyone sees
// both lists, because roles come from each World, not the account. It
// loads from Firestore through the collection classes and shows
// SkeletonCards while it waits.
//
// A home page card sends ?open= (and ?kind=) to say where to go next:
// with one World to pick from it goes straight there; with more, a banner
// asks which, and the button on each card goes there instead of the World
// page. For the Library kinds, a World you made opens New (a new spell,
// in that World's words), and a World you play in opens its Library.
export default {
    components: { EmptyState, PageContentHeader, SkeletonCard, WorldCard },

    // inject:  From App.vue's provide. authUser = who is logged in.
    inject: ['authUser'],

    // data:    loading       = true until everything has arrived
    //          error         = what to say if loading failed
    //          created       = the Worlds I made
    //          playing       = the Worlds I'm a Player in
    //          requested     = the Worlds I've asked to join (still waiting)
    //          requestCounts = World id → join requests waiting (my Worlds)
    //          ownerNames    = user id → display name, for "Run by"
    data: function () {
        return {
            loading: true,
            error: '',
            created: [],
            playing: [],
            requested: [],
            requestCounts: {},
            ownerNames: {},
        };
    },

    computed: {
        // The logged-in person's id. A computed, so it is always the
        // current authUser's, never a copy from when the page opened.
        uid: function () {
            return this.authUser.id;
        },

        // Where a home page card asked to go: library, forge, editWorld,
        // or '' for none
        openTo: function () {
            return ['library', 'forge', 'editWorld'].includes(this.$route.query.open) ? this.$route.query.open : '';
        },

        // The banner's words for that place
        openBanner: function () {
            const words = {
                library: 'In a World you made, you\'ll start a new one. In a World you play in, you\'ll see its Library.',
                forge: 'You\'ll go to its Character Design.',
                editWorld: 'You\'ll go to Edit World, to rename its words.',
            };

            return words[this.openTo] || '';
        },

        // The Worlds that place can open in. Only a Creator can edit a World.
        pickable: function () {
            return this.openTo === 'editWorld' ? this.created : [...this.created, ...this.playing];
        },
    },

    // created:     Runs once, when the page is made. Starts loading at once,
    //              so the skeletons show while the data is on its way.
    created: function () {
        this.load();
    },

    methods: {
        load: async function () {
            this.loading = true;
            this.error = '';

            try {
                // All three lists at once (Promise.all), not one after the other
                const [created, playing, requested] = await Promise.all([
                    WorldCollection.worldsCreatedBy(this.uid),
                    WorldCollection.worldsPlayedBy(this.uid),
                    RequestCollection.worldsRequestedBy(this.uid),
                ]);

                // Then, also at once: the requests waiting on each World I
                // made, and the names of the people who run the others
                const [requestLists, ownerNames] = await Promise.all([
                    Promise.all(created.map((world) => RequestCollection.pendingRequests(world.id))),
                    UserCollection.displayNames([...playing, ...requested].map((world) => world.ownerId)),
                ]);

                const requestCounts = {};

                created.forEach((world, index) => {
                    requestCounts[world.id] = requestLists[index].length;
                });

                this.created = created;
                this.playing = playing;
                this.requested = requested;
                this.requestCounts = requestCounts;
                this.ownerNames = ownerNames;

                // Just one World to pick from: no need to ask
                if (this.openTo !== '' && this.pickable.length === 1) {
                    this.$router.replace(this.placeIn(this.pickable[0].id));
                }
            } catch (problem) {
                console.error(problem);
                this.error = 'Your Worlds could not be loaded. Try again in a moment.';
            } finally {
                // finally runs either way, so the skeletons always go away
                this.loading = false;
            }
        },

        // The Library kind a home card asked for (spell if it's unknown)
        askedKind: function () {
            return entryKinds[this.$route.query.kind] ? this.$route.query.kind : 'spell';
        },

        // The page a home card asked for, in one World. Only a Creator can
        // make Library entries, so a Player gets the Library's tab instead.
        placeIn: function (worldId) {
            const kind = this.askedKind();

            if (this.openTo === 'library' && this.created.some((world) => world.id === worldId)) {
                return { name: 'newEntry', params: { worldId, kind } };
            }

            if (this.openTo === 'library') {
                return { name: 'library', params: { worldId }, query: { kind } };
            }

            return { name: this.openTo, params: { worldId } };
        },

        // The button on each World card while picking: "New Knack" in a
        // Post-Apocalyptic World you made, "Open Library" in one you play in
        openLabelFor: function (world) {
            if (this.openTo === 'library') {
                return world.isCreator(this.uid)
                    ? 'New ' + world.termOne(entryKinds[this.askedKind()].termKey)
                    : 'Open Library';
            }

            if (this.openTo === 'forge') {
                return 'Design a character';
            }

            if (this.openTo === 'editWorld' && world.isCreator(this.uid)) {
                return 'Edit World';
            }

            return 'Open World';
        },

        // A Player's World can't be edited, so its card opens the World page
        openWorld: function (worldId) {
            const canGo = this.openTo !== '' && this.pickable.some((world) => world.id === worldId);

            this.$router.push(canGo ? this.placeIn(worldId) : { name: 'world', params: { worldId } });
        },

        // Never mind: back to plain My Worlds
        stopPicking: function () {
            this.$router.replace({ name: 'worlds' });
        },

        // The card goes at once, then the request is taken back. If that
        // fails, load() shows what is really saved.
        cancel: async function (world) {
            this.requested = this.requested.filter((waiting) => waiting.id !== world.id);

            try {
                await RequestCollection.cancelRequest(world.id, this.uid);
            } catch (problem) {
                console.error(problem);
                this.load();
            }
        },
    },
};
</script>

<template>
    <div class="container text-start">
        <PageContentHeader title="My Worlds" description="Worlds you create and Worlds you play in." />
        <div class="d-flex flex-wrap align-items-center gap-2 mb-4">
            <RouterLink class="me-auto" :to="{ name: 'home' }">
                <i class="bi bi-arrow-left" aria-hidden="true"></i> Back to Home
            </RouterLink>
            <RouterLink class="btn btn-outline-primary btn-lg" :to="{ name: 'findWorld' }">
                <i class="bi bi-search" aria-hidden="true"></i> Find a World
            </RouterLink>

            <RouterLink class="btn btn-primary btn-lg" :to="{ name: 'newWorld' }">
                <i class="bi bi-plus-lg" aria-hidden="true"></i> New World
            </RouterLink>
        </div>

        <!-- A home page card sent us here to pick a World -->
        <div v-if="openTo && !loading" class="alert alert-info d-flex flex-wrap align-items-center gap-3" role="status">
            <span class="flex-grow-1">
                <template v-if="pickable.length > 0">Pick a World. {{ openBanner }}</template>
                <template v-else-if="openTo === 'editWorld'">Only a World's Creator can rename its words. Make a
                    World of your own with New World.</template>
                <template v-else>You aren't in a World yet. Make one with New World, or find one to join.</template>
            </span>
            <button type="button" class="btn btn-outline-secondary" @click="stopPicking">Never mind</button>
        </div>

        <div v-if="error" class="alert alert-danger d-flex align-items-center gap-3" role="alert">
            <span class="flex-grow-1">{{ error }}</span>
            <button type="button" class="btn btn-outline-danger" @click="load">Try again</button>
        </div>

        <h2 class="h4 mb-3">Worlds I create</h2>
        <!-- aria-busy tells a screen reader this list is still loading -->
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-5" :aria-busy="loading">
            <template v-if="loading">
                <div v-for="n in 2" :key="'creating-' + n" class="col">
                    <SkeletonCard />
                </div>
            </template>
            <template v-else>
                <div v-for="world in created" :key="world.id" class="col">
                    <WorldCard :world="world" :role="world.roleFor(uid)" :request-count="requestCounts[world.id]"
                        :open-label="openLabelFor(world)" @open="openWorld" />
                </div>
                <div v-if="created.length === 0" class="col">
                    <EmptyState icon="bi bi-map" title="No Worlds yet. Every legend starts with a blank map."
                        message="Start one with New World." />
                </div>
            </template>
        </div>

        <h2 class="h4 mb-3">Worlds I play in</h2>
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-5" :aria-busy="loading">
            <template v-if="loading">
                <div v-for="n in 2" :key="'playing-' + n" class="col">
                    <SkeletonCard />
                </div>
            </template>
            <template v-else>
                <div v-for="world in playing" :key="world.id" class="col">
                    <WorldCard :world="world" :role="world.roleFor(uid)" :owner-name="ownerNames[world.ownerId]"
                        :open-label="openLabelFor(world)" @open="openWorld" />
                </div>
                <div v-if="playing.length === 0" class="col">
                    <EmptyState icon="bi bi-signpost-split" title="No party yet. Adventure is a join request away."
                        message="You haven't joined anyone's World yet.">
                        <RouterLink class="btn btn-outline-primary" :to="{ name: 'findWorld' }">Find a World</RouterLink>
                    </EmptyState>
                </div>
            </template>
        </div>

        <!-- Only when there's something waiting. The Creator answers on
            their World page; until then the card can be taken back. -->
        <template v-if="!loading && requested.length > 0">
            <h2 class="h4 mb-3">Requests sent</h2>
            <TransitionGroup name="list" tag="div" class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-5">
                <div v-for="world in requested" :key="world.id" class="col">
                    <WorldCard :world="world" :owner-name="ownerNames[world.ownerId]">
                        <template #action>
                            <div class="d-flex align-items-center gap-2">
                                <span class="badge text-bg-warning">Pending</span>
                                <button type="button" class="btn btn-outline-danger flex-grow-1" @click="cancel(world)">
                                    Cancel request
                                </button>
                            </div>
                        </template>
                    </WorldCard>
                </div>
            </TransitionGroup>
        </template>
    </div>
</template>
