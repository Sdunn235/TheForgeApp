<script>
// A grey stand-in the same shape as a WorldCard, shown while Firebase
// loads, so the page doesn't jump when the real cards arrive. Built from
// Bootstrap's placeholder classes; placeholder-glow makes the bars pulse.
export default {
    // props:   lines = how many lines of fake text to draw
    props: {
        lines: { type: Number, default: 2 },
    },
};
</script>

<template>
    <!-- aria-hidden: a screen reader skips the fake card. The page marks
        its list aria-busy="true" while loading instead. -->
    <div class="card h-100 p-3 bg-light border-primary-subtle shadow-sm" aria-hidden="true">
        <div class="card-body placeholder-glow">
            <span class="placeholder placeholder-lg col-7 d-block mb-3"></span>
            <span class="placeholder col-3 me-2"></span>
            <span class="placeholder col-3"></span>
            <!-- v-for over a number counts 1, 2, ... lines -->
            <span v-for="line in lines" :key="line" class="placeholder placeholder-sm col-12 d-block mt-2"></span>
        </div>
        <div class="card-body flex-grow-0 placeholder-glow">
            <span class="placeholder btn btn-primary disabled col-12"></span>
        </div>
    </div>
</template>