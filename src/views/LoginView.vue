<script>
import AppCard from '@/components/molecules/AppCard.vue';
import LoginForm from '@/components/organisms/LoginForm.vue';
import Auth from '@/firebase/Auth.js';

// The Login page. The form gathers what was typed; this page asks Auth to
// log in, waits until the app knows who logged in, then goes to the page
// that sent them here (or My Worlds), or shows what went wrong.
export default {
    components: {
        AppCard,
        LoginForm,
    },

    // inject:  From App.vue's provide. authUser = who is logged in.
    inject: ['authUser'],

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
                .then((credential) => this.untilAppKnows(credential.user.uid))
                .then(() => this.$router.push(this.$route.query.redirect || { name: 'worlds' }))
                .catch((error) => {
                    this.errorMessage = Auth.messageFor(error);
                })
                .finally(() => {
                    this.busy = false;
                });
        },

        // Firebase tells App.vue about a login a moment AFTER logIn
        // finishes. A page that opened before then asked Firestore as
        // nobody, and the rules refused it ("Your Worlds could not be
        // loaded"). So wait until App.vue's authUser has this id.
        // $watch runs the function whenever authUser.id changes.
        untilAppKnows: function (uid) {
            return new Promise((resolve) => {
                if (this.authUser.id === uid) {
                    resolve();
                    return;
                }

                const stopWatching = this.$watch(() => this.authUser.id, (id) => {
                    if (id === uid) {
                        stopWatching();
                        resolve();
                    }
                });
            });
        },
    },
};
</script>

<template>
    <div class="container">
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