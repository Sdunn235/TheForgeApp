<script>
// A grey stand-in table row, shown while the Library loads, the same idea
// as SkeletonCard. The table keeps its shape, so nothing jumps when the
// real rows arrive. placeholder-glow makes the bars pulse.
export default {
    // props:   columns = how many cells, so the row fits its table
    props: {
        columns: { type: Number, required: true },
    },
};
</script>

<template>
    <!-- aria-hidden: a screen reader skips the fake row. The table marks
        itself aria-busy="true" while loading instead. -->
    <tr class="placeholder-glow" aria-hidden="true">
        <td v-for="column in columns" :key="column">
            <span class="placeholder d-block" :class="column === 1 ? 'col-9' : 'col-6'"></span>
        </td>
    </tr>
</template>
