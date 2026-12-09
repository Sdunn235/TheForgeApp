<script>
import ChoiceGroup from '@/components/molecules/ChoiceGroup.vue';
import EmptyState from '@/components/molecules/EmptyState.vue';
import PageContentHeader from '@/components/molecules/PageContentHeader.vue';
import SkeletonCard from '@/components/atoms/SkeletonCard.vue';
import WorldCard from '@/components/molecules/WorldCard.vue';
import WorldCollection from '@/firebase/WorldCollection.js';
import RequestCollection from '@/firebase/RequestCollection.js';
import UserCollection from '@/firebase/UserCollection.js';
import { genres } from '@/data/genres.js';

// Find a World: every World you didn't make, narrowed by a search box
// (World or Creator name) and the genre buttons. Each card's button says
// where you stand: Ask to join, Requested, or You're in.
export default {
    components: { ChoiceGroup, EmptyState, PageContentHeader, SkeletonCard, WorldCard },

    // inject:  From App.vue's provide. authUser = who is logged in.
    inject: ['authUser'],

    // data:    worlds      = every World you could look for
    //          requestedIds = the Worlds you've asked to join (still waiting)
    //          ownerNames  = user id → display name, for "Run by" and search
    //          search      = what's in the search box
    //          genre       = the genre button that's picked ('all' = any)
    //          sendingId   = the World whose request is being sent, so its
    //                        button can't be clicked twice
    data: function () {
        return {
            loading: true,
            error: '',
            worlds: [],
            requestedIds: [],
            ownerNames: {},
            search: '',
            genre: 'all',
            sendingId: '',
        };
    },

    computed: {
        // The logged-in person's id. A computed, so it is always the
        // current authUser's, never a copy from when the page opened.
        uid: function () {
            return this.authUser.id;
        },

        // ChoiceGroup's buttons: All, then one per genre from genres.js
        genreOptions: function () {
            return [{ id: 'all', label: 'All' }, ...Object.values(genres).map((genre) => ({ id: genre.id, label: genre.name }))];
        },

        // The Worlds that pass the genre buttons and the search box
        shownWorlds: function () {
            const wanted = this.search.trim().toLowerCase();

            return this.worlds.filter((world) => {
                const genreMatches = this.genre === 'all' || world.genre === this.genre;
                const owner = (this.ownerNames[world.ownerId] || '').toLowerCase();
                const searchMatches = wanted === '' || world.name.toLowerCase().includes(wanted) || owner.includes(wanted);

                return genreMatches && searchMatches;
            });
        },
    },

    created: function () {
        this.load();
    },

    methods: {
        load: async function () {
            this.loading = true;
            this.error = '';

            try {
                const [worlds, requested] = await Promise.all([
                    WorldCollection.worldsToFind(this.uid),
                    RequestCollection.worldsRequestedBy(this.uid),
                ]);

                this.ownerNames = await UserCollection.displayNames(worlds.map((world) => world.ownerId));
                this.worlds = worlds;
                this.requestedIds = requested.map((world) => world.id);
            } catch (problem) {
                console.error(problem);
                this.error = 'The Worlds could not be loaded. Try again in a moment.';
            } finally {
                this.loading = false;
            }
        },

        // Where you stand with one World: 'member', 'requested', or 'open'
        standing: function (world) {
            if (world.isMember(this.uid)) {
                return 'member';
            }

            return this.requestedIds.includes(world.id) ? 'requested' : 'open';
        },

        ask: async function (world) {
            this.sendingId = world.id;
            this.error = '';

            try {
                await RequestCollection.sendRequest(world.id, this.uid);
                this.requestedIds.push(world.id);
            } catch (problem) {
                console.error(problem);
                this.error = 'Your request could not be sent. Try again in a moment.';
            } finally {
                this.sendingId = '';
            }
        },

        openWorld: function (worldId) {
            this.$router.push({ name: 'world', params: { worldId } });
        },
    },
};
</script>

<template>
    <div class="container text-start">
        <PageContentHeader title="Find a World" description="Ask to join a World. Its Creator says yes or no." />

        <div class="row g-3 align-items-center mb-4">
            <div class="col-lg-6">
                <label for="worldSearch" class="visually-hidden">Search by World or Creator name</label>
                <div class="input-group">
                    <span class="input-group-text"><i class="bi bi-search" aria-hidden="true"></i></span>
                    <input id="worldSearch" type="search" class="form-control" v-model="search"
                        placeholder="Search by World or Creator name">
                </div>
            </div>
            <div class="col-lg-6">
                <ChoiceGroup name="findGenre" label="Genre" :options="genreOptions" v-model="genre" />
            </div>
        </div>

        <div v-if="error" class="alert alert-danger d-flex align-items-center gap-3" role="alert">
            <span class="flex-grow-1">{{ error }}</span>
            <button type="button" class="btn btn-outline-danger" @click="load">Try again</button>
        </div>

        <p v-if="!loading" class="text-body-secondary">Showing {{ shownWorlds.length }} of {{ worlds.length }} Worlds
        </p>

        <!-- TransitionGroup draws the row (tag="div"), and cards that the
            search or genre filter brings in slide into place -->
        <TransitionGroup name="list" tag="div" class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-5"
            :aria-busy="loading">
            <template v-if="loading">
                <div v-for="n in 3" :key="'finding-' + n" class="col">
                    <SkeletonCard />
                </div>
            </template>
            <template v-else>
                <div v-for="world in shownWorlds" :key="world.id" class="col">
                    <WorldCard :world="world" :role="world.roleFor(uid)" :owner-name="ownerNames[world.ownerId]">
                        <!-- Fills WorldCard's action slot instead of Open World -->
                        <template #action>
                            <button v-if="standing(world) === 'member'" type="button"
                                class="btn btn-outline-primary w-100" @click="openWorld(world.id)">You're in ·
                                Open</button>
                            <button v-else-if="standing(world) === 'requested'" type="button"
                                class="btn btn-secondary w-100" disabled>Requested</button>
                            <button v-else type="button" class="btn btn-primary w-100"
                                :disabled="sendingId === world.id" @click="ask(world)">{{ sendingId === world.id ?
                                'Asking…' : 'Ask to join' }}</button>
                        </template>
                    </WorldCard>
                </div>
                <div v-if="shownWorlds.length === 0" key="none" class="col">
                    <EmptyState icon="bi bi-compass" title="No Worlds by that name. Maybe it's still being forged."
                        message="Try another name or genre." />
                </div>
            </template>
        </TransitionGroup>
    </div>
</template>