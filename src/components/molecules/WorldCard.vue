<script>
import AppCard from '@/components/molecules/AppCard.vue';
import GenreBadge from '@/components/atoms/GenreBadge.vue';
import RoleBadge from '@/components/atoms/RoleBadge.vue';

// One World on My Worlds, built on AppCard: name, description, genre,
// the viewer's role, and the member count. The page passes in what the
// World can't know about itself (the Creator's name, waiting requests),
// and decides what Open does.
// The action slot lets a page put its own button where Open World goes.
export default {
    components: { AppCard, GenreBadge, RoleBadge },

    // props:   world        = a World
    //          role         = the viewer's role here (world.roleFor(uid))
    //          ownerName    = the Creator's display name, for "Run by"
    //          requestCount = join requests waiting (Creator only)
    //          openLabel    = the Open button's words ("Open Library" when
    //                         My Worlds is picking a World for a home card)
    props: {
        world: { type: Object, required: true },
        role: { type: String, default: null },
        ownerName: { type: String, default: '' },
        requestCount: { type: Number, default: 0 },
        openLabel: { type: String, default: 'Open World' },
    },

    // emits:   open - the Open World button, with the World's id
    emits: ['open'],

    computed: {
        membersText: function () {
            const count = this.world.memberCount;

            return count + (count === 1 ? ' member' : ' members');
        },

        requestsText: function () {
            return this.requestCount + (this.requestCount === 1 ? ' join request' : ' join requests');
        },
    },
};
</script>

<template>
    <AppCard :title="world.name" :description="world.description">
        <div class="d-flex flex-wrap gap-2 mb-2">
            <GenreBadge :genre="world.genre" />
            <RoleBadge v-if="role" :role="role" />
        </div>
        <p class="small text-body-secondary mb-1">
            {{ membersText }}<span v-if="ownerName"> · Run by {{ ownerName }}</span>
        </p>
        <p v-if="requestCount > 0" class="small fw-bold text-danger mb-0">{{ requestsText }}</p>
        <template #footer>
            <!-- Without an #action from the page, Open World shows
                (fallback content, like BudgetBadge's number) -->
            <slot name="action">
                <button type="button" class="btn btn-outline-primary w-100" @click="$emit('open', world.id)">
                    {{ openLabel }}
                </button>
            </slot>
        </template>
    </AppCard>
</template>