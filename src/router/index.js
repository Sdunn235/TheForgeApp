import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import ForgeView from '@/views/ForgeView.vue';
import RosterView from '@/views/RosterView.vue';
import GalleryView from '@/views/GalleryView.vue';
import SignupView from '@/views/SignupView.vue';
import LoginView from '@/views/LoginView.vue';
import MyWorldsView from '@/views/MyWorldsView.vue';
import WorldView from '@/views/WorldView.vue';
import WorldFormView from '@/views/WorldFormView.vue';
import FindWorldView from '@/views/FindWorldView.vue';
import LibraryView from '@/views/LibraryView.vue';
import EntryDesignerView from '@/views/EntryDesignerView.vue';
import Auth from '@/firebase/Auth.js';

// One entry per page. path is what the address bar shows; name is what the
// code uses ({ name: 'forge' }), so a path can change without touching links.
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    // meta:    Notes the guard below reads. requiresAuth = logged-in only.
    //          guestOnly = logged-out only (no point logging in twice).
    routes: [
        { path: '/', name: 'home', component: HomeView },
        { path: '/gallery', name: 'gallery', component: GalleryView },
        { path: '/signup', name: 'signup', component: SignupView, meta: { guestOnly: true } },
        { path: '/login', name: 'login', component: LoginView, meta: { guestOnly: true } },
        // Worlds: every one needs a login. props: true hands :worldId to
        // the page as a prop. creatorOnly is a note for the Creator-only
        // check (B-64); for now each page checks it itself.
        { path: '/worlds', name: 'worlds', component: MyWorldsView, meta: { requiresAuth: true } },
        { path: '/worlds/new', name: 'newWorld', component: WorldFormView, meta: { requiresAuth: true } },
        { path: '/worlds/find', name: 'findWorld', component: FindWorldView, meta: { requiresAuth: true } },
        // ?saved= is the name of a character Character Design just saved,
        // for the World page's green banner
        {
            path: '/worlds/:worldId',
            name: 'world',
            component: WorldView,
            props: (route) => ({ worldId: route.params.worldId, saved: route.query.saved || '' }),
            meta: { requiresAuth: true },
        },
        {
            path: '/worlds/:worldId/edit',
            name: 'editWorld',
            component: WorldFormView,
            props: true,
            meta: { requiresAuth: true, creatorOnly: true },
        },
        // A World's characters. The names didn't change ('forge', 'roster'),
        // so a link only adds params: { worldId }. ?id= on the forge says
        // which character to edit.
        { path: '/worlds/:worldId/forge', name: 'forge', component: ForgeView, props: true, meta: { requiresAuth: true } },
        // ?owner= narrows the Roster to one member's characters (a name
        // clicked on the World page's Members list)
        {
            path: '/worlds/:worldId/roster',
            name: 'roster',
            component: RosterView,
            props: (route) => ({ worldId: route.params.worldId, owner: route.query.owner || '' }),
            meta: { requiresAuth: true },
        },
        // The Library. props as a function: it hands the page the World from
        // the path and the open tab from ?kind= in the query.
        {
            path: '/worlds/:worldId/library',
            name: 'library',
            component: LibraryView,
            props: (route) => ({ worldId: route.params.worldId, kind: route.query.kind || 'spell' }),
            meta: { requiresAuth: true },
        },
        // The Entry Designer, Creator only
        {
            path: '/worlds/:worldId/library/:kind/new',
            name: 'newEntry',
            component: EntryDesignerView,
            props: true,
            meta: { requiresAuth: true, creatorOnly: true },
        },
        {
            path: '/worlds/:worldId/library/:kind/:entryId/edit',
            name: 'editEntry',
            component: EntryDesignerView,
            props: true,
            meta: { requiresAuth: true, creatorOnly: true },
        },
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
        return { name: 'worlds' };
    }
});

export default router;
