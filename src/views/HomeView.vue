<script>
import AppCard from '@/components/molecules/AppCard.vue';
import { forges } from '@/data/forges.js';

// The home page: what The Forge is, in one line over the video banner,
// with one button to start. Then the three steps, and one card for each
// thing a World can shape. Each card goes to My Worlds, which opens the
// right World's page (see data/forges.js), so the home page loops back
// into the app.
export default {
    components: { AppCard },

    // inject:  From App.vue's provide. authUser = who is logged in.
    inject: ['authUser'],

    // data:    steps  = how it works, in three steps
    //          forges = the "What you can forge" cards
    data: function () {
        return {
            steps: [
                { icon: 'bi bi-globe2', title: 'Create a World', text: 'Pick a genre. Its Library starts full, in its own words.' },
                { icon: 'bi bi-people', title: 'Invite your Players', text: 'They ask to join. You say yes.' },
                { icon: 'bi bi-hammer', title: 'Forge characters', text: 'Everyone builds from your World\'s Library.' },
            ],
            forges: forges,
        };
    },

    methods: {
        // My Worlds with open (and kind) in the address. Someone logged out
        // goes to Log in first, and comes back here after.
        forgeLink: function (forge) {
            const query = { open: forge.open };

            if (forge.kind) {
                query.kind = forge.kind;
            }

            return { name: 'worlds', query };
        },
    },
};
</script>

<template>
    <div class="video-hero">
        <iframe
            src="https://www.youtube.com/embed/ez68sFkO6Qo?autoplay=1&mute=1&loop=1&playlist=ez68sFkO6Qo&controls=0&playsinline=1"
            title="Background video" allow="autoplay; encrypted-media" allowfullscreen tabindex="-1">
        </iframe>

        <!-- Over the video: the name, one line, and one way in -->
        <div class="hero-text container text-center text-white">
            <h1 class="display-1 fw-bold">The Forge</h1>
            <p class="lead mb-4">Build a tabletop World, invite your Players, and forge characters that speak its
                language.</p>
            <RouterLink v-if="authUser.isSignedIn" class="btn btn-primary btn-lg" :to="{ name: 'worlds' }">
                Go to My Worlds
            </RouterLink>
            <div v-else class="d-flex justify-content-center gap-2">
                <RouterLink class="btn btn-primary btn-lg" :to="{ name: 'signup' }">Sign Up</RouterLink>
                <RouterLink class="btn btn-outline-light btn-lg" :to="{ name: 'login' }">Log in</RouterLink>
            </div>
        </div>
    </div>

    <div class="container text-start">
        <h2 class="h3 mb-3">How it works</h2>
        <ol class="row row-cols-1 row-cols-md-3 g-4 list-unstyled text-center mb-5">
            <li v-for="(step, index) in steps" :key="step.title" class="col">
                <i :class="step.icon" class="display-4 text-primary" aria-hidden="true"></i>
                <h3 class="h5 mt-2">{{ index + 1 }}. {{ step.title }}</h3>
                <p class="text-body-secondary mb-0">{{ step.text }}</p>
            </li>
        </ol>

        <h2 class="h3 mb-1">What you can forge</h2>
        <p class="text-body-secondary mb-3">Every World shapes its own. Each card opens it in one of your Worlds.</p>
        <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 mb-5">
            <div class="col" v-for="forge in forges" :key="forge.title">
                <AppCard :title="forge.title" :description="forge.description">
                    <template #footer>
                        <RouterLink class="btn btn-outline-primary w-100" :to="forgeLink(forge)">
                            <i :class="forge.icon" aria-hidden="true"></i> Forge {{ forge.title.toLowerCase() }}
                        </RouterLink>
                    </template>
                </AppCard>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
// Video banner behind the page heading
.video-hero {
    position: relative;
    height: 600px;
    overflow: hidden;
    background-color: #000;
    margin-bottom: 3rem;

    // Fill the banner and centre the video
    iframe {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 100%;
        height: 100%;
        transform: translate(-50%, -50%);
        pointer-events: none;
    }

    // Dark overlay so the text stays readable
    &::after {
        content: "";
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.45);
    }
}

// The words sit above the overlay (z-index), in the middle of the banner
.hero-text {
    position: absolute;
    inset: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}
</style>
