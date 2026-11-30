<script>
// The Sign Up form: name, email, password, and the password again.
// It checks what it can on its own (everything filled in, the passwords
// match) and then emits sign-up with what was typed. It never talks to
// Firebase. The page does that, and passes back busy and errorMessage.
export default {
    // props:   busy         = true while the page waits on Firebase. The
    //                         button turns off so it can't be sent twice.
    //          errorMessage = what went wrong last time, in words. '' = nothing.
    props: {
        busy: { type: Boolean, default: false },
        errorMessage: { type: String, default: '' },
    },

    // emits:   sign-up - the form was sent: { displayName, email, password }
    emits: ['sign-up'],

    // data:    What is in the four boxes. Only this form uses it.
    data: function () {
        return {
            displayName: '',
            email: '',
            password: '',
            confirmPassword: '',
        };
    },

    computed: {
        // Only complain once they have started typing the second password
        passwordsMismatch: function () {
            return this.confirmPassword !== '' && this.confirmPassword !== this.password;
        },

        canSend: function () {
            return this.displayName.trim() !== ''
                && this.email.trim() !== ''
                && this.password !== ''
                && this.password === this.confirmPassword
                && !this.busy;
        },
    },

    methods: {
        send: function () {
            if (!this.canSend) {
                return;
            }

            this.$emit('sign-up', {
                displayName: this.displayName.trim(),
                email: this.email.trim(),
                password: this.password,
            });
        },
    },
};
</script>

<template>
    <!-- @submit.prevent: Enter or the button sends the form, and .prevent
        stops the browser from reloading the page the old way -->
    <form @submit.prevent="send">
        <div class="mb-3">
            <label for="signup-name" class="form-label">Display name</label>
            <input id="signup-name" v-model="displayName" type="text" class="form-control"
                autocomplete="nickname" required>
            <div class="form-text">The name other players will see.</div>
        </div>

        <div class="mb-3">
            <label for="signup-email" class="form-label">Email</label>
            <input id="signup-email" v-model="email" type="email" class="form-control"
                autocomplete="email" required>
        </div>

        <div class="mb-3">
            <label for="signup-password" class="form-label">Password</label>
            <input id="signup-password" v-model="password" type="password" class="form-control"
                autocomplete="new-password" required>
            <div class="form-text">At least 6 characters.</div>
        </div>

        <div class="mb-3">
            <label for="signup-confirm" class="form-label">Confirm password</label>
            <input id="signup-confirm" v-model="confirmPassword" type="password" class="form-control"
                :class="{ 'is-invalid': passwordsMismatch }" autocomplete="new-password" required>
            <div class="invalid-feedback">The passwords don't match.</div>
        </div>

        <!-- role="alert": a screen reader reads it out as soon as it appears -->
        <div v-if="errorMessage" class="alert alert-danger" role="alert">{{ errorMessage }}</div>

        <button type="submit" class="btn btn-primary w-100" :disabled="!canSend">
            {{ busy ? 'Making your account…' : 'Sign Up' }}
        </button>
    </form>
</template>