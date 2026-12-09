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
import NotAllowedView from '@/views/NotAllowedView.vue';
import Auth from '@/firebase/Auth.js';
import WorldCollection from '@/firebase/WorldCollection.js';

// One entry per page. path is what the address bar shows; name is what the
// code uses ({ name: 'forge' }), so a path can change without touching links.
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    // meta:    Notes the guard below reads. requiresAuth = logged-in only.
    //          guestOnly = logged-out only (no point logging in twice).
    //          creatorOnly = only this World's Creator; anyone else goes
    //          to Not allowed.
    routes: [
        { path: '/', name: 'home', component: HomeView },
        { path: '/gallery', name: 'gallery', component: GalleryView },
        { path: '/signup', name: 'signup', component: SignupView, meta: { guestOnly: true } },
        { path: '/login', name: 'login', component: LoginView, meta: { guestOnly: true } },
        // Worlds: every one needs a login. props: true hands :worldId to
        // the page as a prop.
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
        // Where the Creator-only check sends a Player, with a link back
        // to the World
        {
            path: '/worlds/:worldId/not-allowed',
            name: 'notAllowed',
            component: NotAllowedView,
            props: true,
            meta: { requiresAuth: true },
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
//              A Creator-only page (Edit World, the Entry Designer) asks
//              Firebase for the World and lets in only its Creator.
router.beforeEach(async (to) => {
    const uid = await Auth.currentUid();
    const signedIn = uid !== null;

    if (to.meta.requiresAuth && !signedIn) {
        return { name: 'login', query: { redirect: to.fullPath } };
    }

    if (to.meta.guestOnly && signedIn) {
        return { name: 'worlds' };
    }

    if (to.meta.creatorOnly) {
        return creatorCheck(to.params.worldId, uid);
    }
});

// The Creator-only check. Hands back Not allowed for anyone who isn't the
// World's Creator (or for a World that isn't there), and nothing (let them
// in) for the Creator. If Firebase can't be reached, it lets the page open:
// the page shows its own error, checks the Creator again itself, and the
// Firebase rules refuse any change from a Player either way.
async function creatorCheck(worldId, uid) {
    try {
        const world = await WorldCollection.getWorld(worldId);

        if (world === null || !world.isCreator(uid)) {
            return { name: 'notAllowed', params: { worldId } };
        }
    } catch (problem) {
        console.error(problem);
    }
}

export default router;
