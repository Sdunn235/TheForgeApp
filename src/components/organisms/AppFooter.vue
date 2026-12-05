<script>
// The footer at the bottom of every page. App.vue places it once, under
// the router's page, so every page gets it. Its top margin is the space
// between a page's last button and the end of the page.
export default {
    // data:    year = this year, so the line never goes out of date
    data: function () {
        return {
            year: new Date().getFullYear(),
        };
    },
};
</script>

<template>
    <!-- Styled like AppNavbar: the same purple, and data-bs-theme="dark"
        so Bootstrap uses light text on it. container-fluid lines the text
        up with "The Forge" in the navbar. -->
    <footer class="mt-5 py-4 bg-primary text-white" data-bs-theme="dark">
        <div class="container-fluid d-flex flex-wrap justify-content-between gap-2">
            <span>© {{ year }} The Forge</span>
            <span>Build a World, invite your table, forge your characters.</span>
        </div>
    </footer>
</template>