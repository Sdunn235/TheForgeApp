<script>
// One join request on the World page: who is asking, with Approve and
// Turn down. The Creator's choice goes up as an event; MemberList passes
// it on with the request, and the page saves it (WorldsApi).
export default {
    // props:   name = the display name of the person asking
    props: {
        name: { type: String, required: true },
    },

    // emits:   approve - let them in
    //          decline - turn them down
    emits: ['approve', 'decline'],
};
</script>

<template>
    <!-- aria-label adds the name, so a screen reader hears "Approve Ava",
        not five buttons that all say "Approve". -->
    <div class="border border-primary-subtle rounded bg-white p-2 mb-2">
        <p class="fw-bold mb-2">{{ name }} wants to join</p>
        <div class="d-flex gap-2">
            <button type="button" class="btn btn-sm btn-primary flex-fill" :aria-label="'Approve ' + name"
                @click="$emit('approve')">Approve</button>
            <button type="button" class="btn btn-sm btn-outline-primary flex-fill" :aria-label="'Turn down ' + name"
                @click="$emit('decline')">Turn down</button>
        </div>
    </div>
</template>