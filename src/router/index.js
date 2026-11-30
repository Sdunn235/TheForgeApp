import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import ForgeView from '@/views/ForgeView.vue';
import RosterView from '@/views/RosterView.vue';
import GalleryView from '@/views/GalleryView.vue';
import SignupView from '@/views/SignupView.vue';
import LoginView from '@/views/LoginView.vue';
import Auth from '@/firebase/Auth.js';


// One entry per page. path is what the address bar shows; name is what the
// code uses ({ name: 'forge' }), so a path can change without touching links.
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    // meta:    Notes the guard below reads. requiresAuth = logged-in only.
    //          guestOnly = logged-out only (no point logging in twice).
    routes: [
        { path: '/', name: 'home', component: HomeView },
        { path: '/forge', name: 'forge', component: ForgeView, meta: { requiresAuth: true } },
        { path: '/roster', name: 'roster', component: RosterView, meta: { requiresAuth: true } },
        { path: '/gallery', name: 'gallery', component: GalleryView },
        { path: '/signup', name: 'signup', component: SignupView, meta: { guestOnly: true } },
        { path: '/login', name: 'login', component: LoginView, meta: { guestOnly: true } },
        // Anything else (an old bookmark to view-characters.html, a typo)
        // goes home instead of showing a blank page
        { path: '/:pathMatch(.*)*', redirect: '/' },
    ],
});

// beforeEach:  Runs before EVERY page change, including the first one when
//              the app loads. Handing back a place sends them there instead;
//              handing back nothing lets them through.
//              A logged-out visit to the forge goes to Login, and carries
//              where they were going (redirect), so Login can send them back.
router.beforeEach(async (to) => {
    const signedIn = await Auth.isSignedIn();

    if (to.meta.requiresAuth && !signedIn) {
        return { name: 'login', query: { redirect: to.fullPath } };
    }

    if (to.meta.guestOnly && signedIn) {
        return { name: 'home' };
    }
});

export default router;
