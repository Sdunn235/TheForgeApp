import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import ForgeView from '@/views/ForgeView.vue';
import RosterView from '@/views/RosterView.vue';
import GalleryView from '@/views/GalleryView.vue';
import MyWorldsView from '@/views/MyWorldsView.vue';
import WorldView from '@/views/WorldView.vue';
import WorldFormView from '@/views/WorldFormView.vue';
import FindWorldView from '@/views/FindWorldView.vue';
import LibraryView from '@/views/LibraryView.vue';
import EntryDesignerView from '@/views/EntryDesignerView.vue';

// One entry per page. path is what the address bar shows; name is what the
// code uses ({ name: 'forge' }), so a path can change without touching links.
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', name: 'home', component: HomeView },
        { path: '/forge', name: 'forge', component: ForgeView },
        { path: '/roster', name: 'roster', component: RosterView },
        { path: '/gallery', name: 'gallery', component: GalleryView },
        // Worlds. props: true hands :worldId to the page as a prop.
        // meta is a note for the Creator-only check that comes after the
        // merge (B-56); nothing reads it yet.
        { path: '/worlds', name: 'worlds', component: MyWorldsView },
        { path: '/worlds/new', name: 'newWorld', component: WorldFormView },
        { path: '/worlds/find', name: 'findWorld', component: FindWorldView },
        { path: '/worlds/:worldId', name: 'world', component: WorldView, props: true },
        {
            path: '/worlds/:worldId/edit',
            name: 'editWorld',
            component: WorldFormView,
            props: true,
            meta: { creatorOnly: true },
        },
        // The Library. props as a function: it hands the page the World from
        // the path and the open tab from ?kind= in the query.
        {
            path: '/worlds/:worldId/library',
            name: 'library',
            component: LibraryView,
            props: (route) => ({ worldId: route.params.worldId, kind: route.query.kind || 'spell' }),
        },
        // The Entry Designer, Creator only
        {
            path: '/worlds/:worldId/library/:kind/new',
            name: 'newEntry',
            component: EntryDesignerView,
            props: true,
            meta: { creatorOnly: true },
        },
        {
            path: '/worlds/:worldId/library/:kind/:entryId/edit',
            name: 'editEntry',
            component: EntryDesignerView,
            props: true,
            meta: { creatorOnly: true },
        },
        // Anything else (an old bookmark to view-characters.html, a typo)
        // goes home instead of showing a blank page
        { path: '/:pathMatch(.*)*', redirect: '/' },
    ],
});

export default router;
