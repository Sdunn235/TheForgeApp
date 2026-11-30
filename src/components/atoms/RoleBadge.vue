<script>
import World from '@/models/World.js';

// Creator or Player, next to a World. The role comes from the World
// (world.roleFor(uid)), never from the account, so the same person shows
// Creator on one card and Player on the next.
export default {
    // props:   role = 'creator' or 'player' (World.roles)
    props: {
        role: {
            type: String,
            required: true,
            validator: (value) => Object.values(World.roles).includes(value),
        },
    },

    computed: {
        isCreator: function () {
            return this.role === World.roles.creator;
        },
    },
};
</script>

<template>
    <!-- text-bg-* picks a readable text colour for its background. -->
    <span class="badge" :class="isCreator ? 'text-bg-primary' : 'text-bg-dark'">
        {{ isCreator ? 'Creator' : 'Player' }}
    </span>
</template>