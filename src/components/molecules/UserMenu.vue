<script>
import ActionMenu from '@/components/molecules/ActionMenu.vue';
import User from '@/models/User.js';

// The navbar's account corner. Logged out: Log In and Sign Up. Logged in:
// // the person's name, opening to Log out. It doesn't log
// anyone out itself; it emits log-out and the app does it.
export default {
    components: {
        ActionMenu,
    },

    // props:   user = who is logged in. A blank User means nobody.
    props: {
        user: { type: User, required: true },
    },

    // emits:   log-out - Log out was picked
    emits: ['log-out'],

    computed: {
        // displayName is empty for a moment right after sign up
        menuLabel: function () {
            return this.user.displayName || 'Account';
        },

        menuItems: function () {
            return [
                { action: 'log-out', label: 'Log out', icon: 'bi bi-box-arrow-right' },
            ];
        },
    },

    methods: {
        // ActionMenu only says which item was picked; this decides what it means
        pick: function (item) {
            if (item.action === 'log-out') {
                this.$emit('log-out');
            }
        },
    },
};
</script>

<template>
    <ActionMenu v-if="user.isSignedIn" variant="navbar" data-bs-theme="light" :label="menuLabel" :items="menuItems" @select="pick" />

    <div v-else class="d-flex gap-2">
        <RouterLink class="btn btn-outline-light" :to="{ name: 'login' }">Log In</RouterLink>
        <RouterLink class="btn btn-light" :to="{ name: 'signup' }">Sign Up</RouterLink>
    </div>
</template>