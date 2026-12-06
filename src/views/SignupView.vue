<script>
import AppCard from '@/components/molecules/AppCard.vue';
import SignupForm from '@/components/organisms/SignupForm.vue';
import Auth from '@/firebase/Auth.js';
import WorldCollection from '@/firebase/WorldCollection.js';

// The Sign Up page. The form gathers what was typed; this page asks Auth to
// make the account, puts the new account in Test World (peer testing),
// waits until the app knows who signed up, then goes to My Worlds, or
// shows what went wrong.
export default {
    components: {
        AppCard,
        SignupForm,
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
            this.busy = true;
            this.errorMessage = '';

            Auth.signUp(form.displayName, form.email, form.password)
                .then((user) => this.joinTestWorld(user.id).then(() => this.untilAppKnows(user.id)))
                .then(() => this.$router.push({ name: 'worlds' }))
                .catch((error) => {
                    this.errorMessage = Auth.messageFor(error);
                })
                .finally(() => {
                    this.busy = false;
                });
        },

        // If Test World is gone, the account still works: it just starts
        // with no World, so a failure here is logged and not shown
        joinTestWorld: function (uid) {
            return WorldCollection.joinTestWorld(uid).catch((problem) => console.error(problem));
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