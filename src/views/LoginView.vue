<script>
import AppCard from '@/components/molecules/AppCard.vue';
import LoginForm from '@/components/organisms/LoginForm.vue';
import Auth from '@/firebase/Auth.js';

// The Login page. The form gathers what was typed; this page asks Auth to
// log in, then goes Home (My Worlds, once that page exists) or shows what
// went wrong.
export default {
    components: {
        AppCard,
        LoginForm,
    },

    // data:    busy = waiting on Firebase. errorMessage = shown in the form.
    data: function () {
        return {
            busy: false,
            errorMessage: '',
        };
    },

    methods: {
        // form = { email, password } from LoginForm
        logIn: function (form) {
            this.busy = true;
            this.errorMessage = '';

            Auth.logIn(form.email, form.password)
                .then(() => this.$router.push(this.$route.query.redirect || { name: 'home' }))
                .catch((error) => {
                    this.errorMessage = Auth.messageFor(error);
                })
                .finally(() => {
                    this.busy = false;
                });
        },
    },
};
</script>

<template>
    <div class="container mt-5 pt-5">
        <div class="row justify-content-center">
            <div class="col-md-8 col-lg-5">
                <AppCard title="Log In" description="Welcome back. Log in to see your Worlds.">
                    <LoginForm :busy="busy" :error-message="errorMessage" @log-in="logIn" />

                    <template #footer>
                        <p class="mb-0 text-center">
                            New here? <RouterLink :to="{ name: 'signup' }">Make an account</RouterLink>
                        </p>
                    </template>
                </AppCard>
            </div>
        </div>
    </div>
</template>