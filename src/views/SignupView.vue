<script>
import AppCard from '@/components/molecules/AppCard.vue';
import SignupForm from '@/components/organisms/SignupForm.vue';
import SignInWithGoogleButton from '@/components/atoms/SignInWithGoogleButton.vue';
import Auth from '@/firebase/Auth.js';

// The Sign Up page. Two ways to make an account: the form, or Google.
// Either way Auth makes the account and puts it in Test World (peer
// testing); this page waits until the app knows who signed up, then goes
// to My Worlds, or shows what went wrong.
export default {
    components: {
        AppCard,
        SignupForm,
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
        // form = { displayName, email, password } from SignupForm
        signUp: function (form) {
            this.goIn(Auth.signUp(form.displayName, form.email, form.password));
        },

        // Google's window opens. A Google account that already has an
        // account here is just logged in.
        signUpWithGoogle: function () {
            this.goIn(Auth.logInWithGoogle());
        },

        // Both ways finish the same way. signingUp = a promise of the User.
        goIn: function (signingUp) {
            this.busy = true;
            this.errorMessage = '';

            signingUp
                .then((user) => this.untilAppKnows(user.id))
                .then(() => this.$router.push({ name: 'worlds' }))
                .catch((error) => {
                    this.errorMessage = Auth.messageFor(error);
                })
                .finally(() => {
                    this.busy = false;
                });
        },

        // The same wait as on Login: until App.vue's authUser has this id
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
                <AppCard title="Sign Up" description="Make an account to create Worlds and join other people's.">
                    <SignupForm :busy="busy" :error-message="errorMessage" @sign-up="signUp" />

                    <!-- "or", with a line on each side -->
                    <div class="d-flex align-items-center gap-3 my-3 text-body-secondary">
                        <hr class="flex-grow-1 m-0"> or <hr class="flex-grow-1 m-0">
                    </div>
                    <SignInWithGoogleButton label="Sign up with Google" :disabled="busy" @click="signUpWithGoogle" />
                    <template #footer>
                        <p class="mb-0 text-center">
                            Already have an account? <RouterLink :to="{ name: 'login' }">Log in</RouterLink>
                        </p>
                    </template>
                </AppCard>
            </div>
        </div>
    </div>
</template>