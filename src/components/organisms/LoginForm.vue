<script>
// The Login form: email and password. It emits log-in with what was typed
// and never talks to Firebase. The page does that, and passes back busy and
// errorMessage.
export default {
    // props:   busy         = true while the page waits on Firebase.
    //          errorMessage = what went wrong last time, in words. '' = nothing.
    props: {
        busy: { type: Boolean, default: false },
        errorMessage: { type: String, default: '' },
    },

    // emits:   log-in - the form was sent: { email, password }
    emits: ['log-in'],

    // data:    What is in the two boxes. Only this form uses it.
    data: function () {
        return {
            email: '',
            password: '',
        };
    },

    computed: {
        canSend: function () {
            return this.email.trim() !== '' && this.password !== '' && !this.busy;
        },
    },

    methods: {
        send: function () {
            if (!this.canSend) {
                return;
            }

            this.$emit('log-in', { email: this.email.trim(), password: this.password });
        },
    },
};
</script>

<template>
    <form @submit.prevent="send">
        <div class="mb-3">
            <label for="login-email" class="form-label">Email</label>
            <input id="login-email" v-model="email" type="email" class="form-control"
                autocomplete="email" required>
        </div>

        <div class="mb-3">
            <label for="login-password" class="form-label">Password</label>
            <input id="login-password" v-model="password" type="password" class="form-control"
                autocomplete="current-password" required>
        </div>

        <div v-if="errorMessage" class="alert alert-danger" role="alert">{{ errorMessage }}</div>

        <button type="submit" class="btn btn-primary w-100" :disabled="!canSend">
            {{ busy ? 'Logging in…' : 'Log In' }}
        </button>
    </form>
</template>