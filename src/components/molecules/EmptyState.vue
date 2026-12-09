<script>
// What a list shows when it has nothing in it: an icon, a line with a
// little humor, a line that says what to do next, and room for a button.
// The Roster, My Worlds, and Find a World use it, so every empty list
// looks and reads the same way.
export default {
    // props:   Data passed in from the parent through attributes.
    //          Read them, never assign to them. They belong to the parent.
    //          icon    = a Bootstrap Icons class, e.g. 'bi bi-fire'
    //          title   = the line with the humor ("The anvil is cold.")
    //          message = what to do about it. Optional.
    props: {
        icon: { type: String, default: 'bi bi-inbox' },
        title: { type: String, required: true },
        message: { type: String, default: '' },
    },
};
</script>

<template>
    <!-- role="status": a screen reader announces it when a search empties
        the list. The default slot is for an action (a button or a link). -->
    <div class="empty-state text-center p-4" role="status">
        <i class="empty-state-icon d-block mb-2" :class="icon" aria-hidden="true"></i>
        <p class="fw-semibold mb-1">{{ title }}</p>
        <p v-if="message" class="text-body-secondary mb-0">{{ message }}</p>
        <div v-if="$slots.default" class="mt-3">
            <slot></slot>
        </div>
    </div>
</template>

<style scoped lang="scss">
@use "@/sass/tools" as *;

// A dashed edge, like an outline where something will go
$empty-state-radius: .5rem;
$empty-state-icon-size: 2.5rem;

.empty-state {
    border: 2px dashed $primary-border-subtle;
    border-radius: $empty-state-radius;
    background-color: rgba($white, .5);
}

.empty-state-icon {
    font-size: $empty-state-icon-size;
    color: $primary;
}
</style>
