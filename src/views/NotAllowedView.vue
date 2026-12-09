<script>
import PageContentHeader from '@/components/molecules/PageContentHeader.vue';

// Where the router's Creator-only check sends anyone who isn't the World's
// Creator (Edit World, the Entry Designer). It says why, and links back to
// the World, so nobody is left at a dead end.
export default {
    components: {
        PageContentHeader,
    },

    // props:   worldId = from the address (/worlds/:worldId/not-allowed),
    //                    for the link back.
    props: {
        worldId: { type: String, required: true },
    },
};
</script>

<template>
    <div class="container text-start">
        <PageContentHeader title="Not allowed"
            description="That page is only for this World's Creator, the person who made it." />

        <div class="card p-4 bg-light border-primary-subtle shadow-sm">
            <p class="mb-2">
                Changing the World's details and designing its Library entries is the Creator's job.
                You can still make your characters and look through the Library.
            </p>
            <p class="text-body-secondary">The forge is closed to you here, but the tavern is open.</p>

            <div class="d-flex flex-wrap gap-2">
                <RouterLink class="btn btn-primary" :to="{ name: 'world', params: { worldId } }">
                    <i class="bi bi-arrow-left" aria-hidden="true"></i> Back to the World
                </RouterLink>
                <RouterLink class="btn btn-outline-primary" :to="{ name: 'worlds' }">My Worlds</RouterLink>
            </div>
        </div>
    </div>
</template>
