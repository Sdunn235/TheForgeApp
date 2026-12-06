<script>
import { computed } from 'vue';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/firebase/index.js';
import UserCollection from '@/firebase/UserCollection.js';
import User from '@/models/User.js';
import AppNavbar from '@/components/organisms/AppNavbar.vue';
import { isNavigationFailure, NavigationFailureType } from 'vue-router';
import Auth from '@/firebase/Auth.js';
import AppFooter from '@/components/organisms/AppFooter.vue';

// The whole app's frame: the navbar, and the hole the router fills with the
// current page. It is the one component that outlives every page, so it
// owns what every page shares: who is logged in.
export default {
    components: {
        AppNavbar,
        AppFooter,
    },

    // data:    authUser    = who is logged in. A blank User means nobody
    //                        (User.isSignedIn).
    //          authChecked = false until Firebase has said whether someone
    //                        is logged in, so no page shows too early.
    //          stopWatchingUser = stops watching the logged-in user's
    //                        document. null while nobody is watched.
    data: function () {
        return {
            authUser: new User(),
            authChecked: false,
            stopWatchingUser: null,
        };
    },

    // provide:     Hands things to every component below this one, however
    //              deep, without passing a prop through each level. A page
    //              takes what it needs with inject.
    //              authUser is REPLACED on every log in and log out, so it
    //              goes down inside computed(): a page then always sees the
    //              current one, not the blank User from when the app started.
    provide: function () {
        return {
            authUser: computed(() => this.authUser),
            authChecked: computed(() => this.authChecked),
            logOut: this.logOut,
        };
    },

    methods: {
        // Goes Home first, then logs out. If a page says "wait" (the forge's
        // Leave Character Design? pop-up), the move is aborted and nobody is
        // logged out, so unsaved work isn't lost by surprise.
        logOut: function () {
            this.$router.push({ name: 'home' }).then((failure) => {
                if (isNavigationFailure(failure, NavigationFailureType.aborted)) {
                    return;
                }

                Auth.logOut();
            });
        },

        // Firebase says who is logged in now: a Firebase user, or null.
        // Stop watching whoever was logged in before, then start on the new
        // person. Until their user document arrives, they are built from
        // what Firebase Auth knows: their id and email.
        //
        // The id goes in RIGHT AWAY, before the document arrives. Login
        // moves straight on to My Worlds, and that page asks Firestore for
        // "my" Worlds as soon as it opens: without the id it asked as
        // nobody, and the rules refused (the "could not be loaded" error).
        whenAuthChanges: function (firebaseUser) {
            if (this.stopWatchingUser !== null) {
                this.stopWatchingUser();
                this.stopWatchingUser = null;
            }

            if (firebaseUser === null) {
                this.authUser = new User();
                this.authChecked = true;
                return;
            }

            this.authUser = new User({ id: firebaseUser.uid });
            this.authUser.email = firebaseUser.email;

            this.stopWatchingUser = UserCollection.watchUser(firebaseUser.uid, (user) => {
                this.authUser = user ?? new User({ id: firebaseUser.uid });
                // The email lives in Firebase Auth, not the user document
                this.authUser.email = firebaseUser.email;
                this.authChecked = true;
            });
        },
    },

    // created:     Runs once, as the app starts. Firebase calls
    //              whenAuthChanges straight away (with whoever was logged in
    //              last time), then on every log in and log out.
    created: function () {
        onAuthStateChanged(auth, this.whenAuthChanges);
    },
};
</script>

<template>
    <AppNavbar />
    <!-- <main> grows to fill the screen (flex-grow-1), so on a short page
         the footer still sits at the bottom. The layout rules are in
         app.scss, under "Footer at the bottom". -->
    <main class="flex-grow-1">
        <!-- Until Firebase says who is logged in, a spinner instead of the page,
             so a logged-in person never sees a "logged out" page flash first -->
        <div v-if="!authChecked" class="d-flex justify-content-center py-5">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Checking who is logged in…</span>
            </div>
        </div>
        <!-- The router puts the current page here: HomeView, ForgeView... -->
        <RouterView v-else />
    </main>
    <AppFooter />
</template>