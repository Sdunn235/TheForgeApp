<script>
import AppCard from '@/components/molecules/AppCard.vue';
import JoinRequestRow from '@/components/molecules/JoinRequestRow.vue';
import RoleBadge from '@/components/atoms/RoleBadge.vue';
import World from '@/models/World.js';
import vTooltip from '@/directives/tooltip.js';

// The World page's side panel, built on AppCard: the Creator and Players,
// and for the Creator, the join requests waiting. Names come in already
// looked up by the page, because a World only keeps user ids. A member
// with a "to" is a link (the page decides where: their characters).
export default {
    components: { AppCard, JoinRequestRow, RoleBadge },
    directives: {
        tooltip: vTooltip,
    },

    // props:   members      = [{ uid, name, role, to? }], everyone in the
    //                         World; to = where clicking the name goes
    //          requests     = [{ uid, name }], the people asking to join
    //          showRequests = true for the Creator. Players never see them.
    //          limit        = how many members show before "+ n more"
    props: {
        members: { type: Array, required: true },
        requests: { type: Array, default: () => [] },
        showRequests: { type: Boolean, default: false },
        limit: { type: Number, default: 5 },
    },

    // emits:   approve - with the request the Creator approved
    //          decline - with the request the Creator turned down
    emits: ['approve', 'decline'],

    // data:    showAll = the "+ n more" list is open
    data: function () {
        return {
            showAll: false,
        };
    },

    computed: {
        // The Creator first, then the Players by name. A sorted COPY:
        // sort() changes the array it runs on, and members is the page's.
        sortedMembers: function () {
            return [...this.members].sort((first, second) => {
                if (first.role !== second.role) {
                    return first.role === World.roles.creator ? -1 : 1;
                }

                return first.name.localeCompare(second.name);
            });
        },

        visibleMembers: function () {
            return this.showAll ? this.sortedMembers : this.sortedMembers.slice(0, this.limit);
        },

        hiddenCount: function () {
            return this.members.length - this.limit;
        },
    },
};
</script>

<template>
    <!-- AppCard's title is an h3, so the requests heading is an h4 -->
    <AppCard :title="'Members (' + members.length + ')'">
        <ul class="list-unstyled mb-2">
            <li v-for="member in visibleMembers" :key="member.uid"
                class="d-flex justify-content-between align-items-center py-1">
                <RouterLink v-if="member.to" :to="member.to" v-tooltip="'See ' + member.name + '\'s characters'">
                    {{ member.name }}
                </RouterLink>
                <span v-else>{{ member.name }}</span>
                <RoleBadge :role="member.role" />
            </li>
        </ul>
        <button v-if="hiddenCount > 0" type="button" class="btn btn-link p-0 align-self-start"
            @click="showAll = !showAll">
            {{ showAll ? 'Show fewer' : '+ ' + hiddenCount + ' more' }}
        </button>

        <template v-if="showRequests">
            <h4 class="h6 mt-3">Join requests ({{ requests.length }})</h4>
            <p v-if="requests.length === 0" class="small text-body-secondary mb-0">No one is knocking at the gate.</p>
            <JoinRequestRow v-for="request in requests" :key="request.uid" :name="request.name"
                @approve="$emit('approve', request)" @decline="$emit('decline', request)" />
        </template>
    </AppCard>
</template>