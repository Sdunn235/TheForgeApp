<script>
import AppCard from '@/components/molecules/AppCard.vue';
import LoginForm from '@/components/organisms/LoginForm.vue';
import SignInWithGoogleButton from '@/components/atoms/SignInWithGoogleButton.vue';
import Auth from '@/firebase/Auth.js';

// The Login page. Two ways in: the form (email and password), or Google.
// Either way this page asks Auth to log in, waits until the app knows who
// logged in, then goes to the page that sent them here (or My Worlds), or
// shows what went wrong.
export default {
    components: {
        AppCard,
        LoginForm,
        SignInWithGoogleButton,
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
            this.goIn(Auth.logIn(form.email, form.password).then((credential) => credential.user.uid));
        },

        // Google's window opens. A first-time Google account gets its user
        // document and joins Test World inside Auth, the same as Sign Up.
        logInWithGoogle: function () {
            this.goIn(Auth.logInWithGoogle().then((user) => user.id));
        },

        // Both ways in finish the same way. loggingIn = a promise of the
        // id of whoever logged in.
        goIn: function (loggingIn) {
            this.busy = true;
            this.errorMessage = '';

            loggingIn
                .then((uid) => this.untilAppKnows(uid))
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

                    <!-- "or", with a line on each side -->
                    <div class="d-flex align-items-center gap-3 my-3 text-body-secondary">
                        <hr class="flex-grow-1 m-0"> or <hr class="flex-grow-1 m-0">
                    </div>
                    <SignInWithGoogleButton label="Log in with Google" :disabled="busy" @click="logInWithGoogle" />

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