<script>
import AppCard from '@/components/molecules/AppCard.vue';
import GenreBadge from '@/components/atoms/GenreBadge.vue';
import MemberList from '@/components/organisms/MemberList.vue';
import PageContentHeader from '@/components/molecules/PageContentHeader.vue';
import RoleBadge from '@/components/atoms/RoleBadge.vue';
import SkeletonCard from '@/components/atoms/SkeletonCard.vue';
import World from '@/models/World.js';
import WorldsApi from '@/api/WorldsApi.js';
import { currentUserId } from '@/helpers/currentUser.js';

// One World's home page. Every page inside a World starts here. Members
// see the World, where to go next, and who is in it; the Creator also
// sees Edit World and the join requests.
export default {
    components: { AppCard, GenreBadge, MemberList, PageContentHeader, RoleBadge, SkeletonCard },

    // props:   worldId = from the address (/worlds/:worldId). The route
    //                    has props: true, so the router hands it in as a
    //                    prop and this page never reads $route itself.
    props: {
        worldId: { type: String, required: true },
    },

    // data:    world   = the World, or null if there isn't one
    //          pending = join requests still waiting (Creator only)
    //          names   = user id → display name, for everyone shown
    data: function () {
        return {
            uid: currentUserId(),
            loading: true,
            error: '',
            world: null,
            pending: [],
            names: {},
        };
    },

    computed: {
        role: function () {
            return this.world === null ? null : this.world.roleFor(this.uid);
        },

        isCreator: function () {
            return this.role === World.roles.creator;
        },

        membersText: function () {
            const count = this.world.memberCount;

            return count + (count === 1 ? ' member' : ' members');
        },

        // MemberList's members: the Creator, then every Player
        members: function () {
            const creator = { uid: this.world.ownerId, name: this.nameOf(this.world.ownerId), role: World.roles.creator };
            const players = this.world.memberIds.map((uid) => ({ uid, name: this.nameOf(uid), role: World.roles.player }));

            return [creator, ...players];
        },

        requests: function () {
            return this.pending.map((request) => ({ uid: request.uid, name: this.nameOf(request.uid) }));
        },

        // The "Go to" cards. The Library's words come from this World's
        // terms, so a Cyberpunk World says programs and gear.
        places: function () {
            const spells = this.world.term('spells').toLowerCase();
            const items = this.world.term('items').toLowerCase();
            const feats = this.world.term('feats').toLowerCase();

            return [
                { title: 'Forge', description: 'Build a new character, one step at a time.', label: 'Forge a character', to: { name: 'forge' } },
                { title: 'Roster', description: 'Every character forged so far.', label: 'View roster', to: { name: 'roster' } },
                { title: 'Library', description: 'This World\'s ' + spells + ', ' + items + ', ' + feats + ', and more.', label: 'Open library', to: { name: 'library', params: { worldId: this.world.id } } },
            ];
        },
    },

    created: function () {
        this.load();
    },

    // watch:   The router keeps this same page when only :worldId changes
    //          (/worlds/iron-coast → /worlds/star-drift, or the browser's
    //          Back button), so created() doesn't run again. Watching the
    //          prop loads the new World instead of showing the old one.
    watch: {
        worldId: function () {
            this.load();
        },
    },

    methods: {
        nameOf: function (uid) {
            return this.names[uid] || 'Unknown player';
        },

        load: async function () {
            this.loading = true;
            this.error = '';
            this.pending = [];
            this.names = {};

            try {
                const world = await WorldsApi.getWorld(this.worldId);
                this.world = world;

                // No World, or not a member: the template says so
                if (world === null || !world.isMember(this.uid)) {
                    return;
                }

                this.pending = world.isCreator(this.uid) ? await WorldsApi.pendingRequests(world.id) : [];

                const everyone = [world.ownerId, ...world.memberIds, ...this.pending.map((request) => request.uid)];
                this.names = await WorldsApi.displayNames(everyone);
            } catch (problem) {
                console.error(problem);
                this.error = 'This World could not be loaded. Try again in a moment.';
            } finally {
                this.loading = false;
            }
        },

        // The page changes at once and saves after ("optimistic"): the
        // Creator sees the answer straight away. If the save fails, load()
        // puts the page back to what was really saved.
        approve: async function (request) {
            this.pending = this.pending.filter((waiting) => waiting.uid !== request.uid);
            this.world.addMember(request.uid);

            try {
                await WorldsApi.approveRequest(this.world.id, request.uid);
            } catch (problem) {
                console.error(problem);
                this.load();
            }
        },

        decline: async function (request) {
            this.pending = this.pending.filter((waiting) => waiting.uid !== request.uid);

            try {
                await WorldsApi.declineRequest(this.world.id, request.uid);
            } catch (problem) {
                console.error(problem);
                this.load();
            }
        },
    },
};
</script>

<template>
    <div class="container text-start mt-5 pt-5">
        <div v-if="loading" class="row g-4" aria-busy="true">
            <div class="col-lg-8">
                <SkeletonCard :lines="3" />
            </div>
            <div class="col-lg-4">
                <SkeletonCard :lines="5" />
            </div>
        </div>

        <div v-else-if="error" class="alert alert-danger d-flex align-items-center gap-3" role="alert">
            <span class="flex-grow-1">{{ error }}</span>
            <button type="button" class="btn btn-outline-danger" @click="load">Try again</button>
        </div>

        <div v-else-if="world === null || role === null" class="alert alert-warning" role="alert">
            <p class="mb-2">{{ world === null ? 'There is no World here.' : 'You are not in this World yet.' }}</p>
            <RouterLink :to="{ name: 'worlds' }">Back to My Worlds</RouterLink>
        </div>

        <template v-else>
            <PageContentHeader :title="world.name" :description="world.description" />

            <div class="d-flex flex-wrap align-items-center gap-2 mb-4">
                <GenreBadge :genre="world.genre" />
                <RoleBadge :role="role" />
                <span class="text-body-secondary">Made by {{ nameOf(world.ownerId) }} · {{ membersText }}</span>
                <RouterLink v-if="isCreator" class="btn btn-outline-primary ms-auto"
                    :to="{ name: 'editWorld', params: { worldId: world.id } }">Edit World</RouterLink>
            </div>

            <div class="row g-4">
                <div class="col-lg-8">
                    <h2 class="h4 mb-3">Go to</h2>
                    <div class="row row-cols-1 row-cols-md-3 g-3">
                        <div v-for="place in places" :key="place.title" class="col">
                            <AppCard :title="place.title" :description="place.description">
                                <template #footer>
                                    <RouterLink v-if="place.to" class="btn btn-primary w-100" :to="place.to">
                                        {{ place.label }}
                                    </RouterLink>
                                    <button v-else type="button" class="btn btn-primary w-100" disabled>
                                        {{ place.label }}
                                    </button>
                                </template>
                            </AppCard>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4">
                    <MemberList :members="members" :requests="requests" :show-requests="isCreator"
                        @approve="approve" @decline="decline" />
                </div>
            </div>
        </template>
    </div>
</template>
