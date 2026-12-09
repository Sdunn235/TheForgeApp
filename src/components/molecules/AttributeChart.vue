<script>
import { Radar } from 'vue-chartjs';
import { Chart, RadialLinearScale, PointElement, LineElement, Filler, Tooltip } from 'chart.js';

// Chart.js only brings in the parts it is told about, so the app doesn't
// carry every chart type. A radar needs its round scale, the dots, the
// line between them, the fill inside, and the tooltip on hover.
Chart.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip);

// Chart.js takes its colours in JavaScript, not Sass, so the theme's
// purple ($primary in _tools.scss) is written here once.
const PRIMARY = '#8034fc';
const PRIMARY_FILL = 'rgba(128, 52, 252, 0.2)';
const GRID = 'rgba(128, 52, 252, 0.25)';
const TEXT = '#212529'; // Bootstrap's $dark, the page's text colour

// The same "less motion" setting the page transitions follow (B-113).
const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// A radar chart of a character's six attributes, in the World's own words.
// Chart.js draws it on a <canvas> it owns; this component only hands it the
// numbers. Used on the Roster's character sheet and on Character Design's
// attributes step, where it follows the sliders as they move.
export default {
    // components:  vue-chartjs's Radar, the Chart.js radar as a Vue component.
    components: {
        Radar,
    },

    // props:   Data passed in from the parent through attributes.
    //          Read them, never assign to them. They belong to the parent.
    //          stats = the character's Stats (each has a label, a value,
    //                  and the max of its range, like StatCard uses)
    props: {
        stats: { type: Array, required: true },
    },

    // computed:    What Chart.js needs, worked out from the props. Each is a
    //              new object when a value changes, and vue-chartjs redraws
    //              the chart when it gets a new one.
    //              scaleMax     = the top of the scale: the highest any
    //                             stat can go (20)
    //              chartData    = the labels and the one set of values
    //              chartOptions = the scale from 0 to scaleMax, and the colours
    //              summary      = the values in words, for a screen reader
    computed: {
        scaleMax: function () {
            return Math.max(...this.stats.map((stat) => stat.max));
        },

        chartData: function () {
            return {
                labels: this.stats.map((stat) => stat.label),
                datasets: [{
                    label: 'Score',
                    data: this.stats.map((stat) => stat.value),
                    backgroundColor: PRIMARY_FILL,
                    borderColor: PRIMARY,
                    pointBackgroundColor: PRIMARY,
                    borderWidth: 2,
                }],
            };
        },

        chartOptions: function () {
            return {
                responsive: true,
                animation: REDUCE_MOTION ? false : { duration: 300 },
                scales: {
                    r: {
                        min: 0,
                        max: this.scaleMax,
                        ticks: { stepSize: 5, backdropColor: 'transparent', color: TEXT },
                        grid: { color: GRID },
                        angleLines: { color: GRID },
                        pointLabels: { color: TEXT, font: { size: 14, weight: 'bold' } },
                    },
                },
            };
        },

        summary: function () {
            return this.stats.map((stat) => stat.label + ' ' + stat.value).join(', ');
        },
    },
};
</script>

<template>
    <!-- role="img" with a label: a screen reader can't read a canvas, so it
        reads the values in words instead -->
    <div class="attribute-chart" role="img" :aria-label="'Attribute chart: ' + summary">
        <Radar :data="chartData" :options="chartOptions" />
    </div>
</template>

<style scoped lang="scss">
// A radar is round, so it is as tall as it is wide. Kept small enough to
// sit beside the list of values without taking over the sheet. width: 100%
// matters inside a card: a card lays its insides out in a column (flex), and
// there auto margins alone would shrink the box to its contents, which is
// a canvas still waiting to learn how wide the box is.
.attribute-chart {
    width: 100%;
    max-width: 20rem;
    margin-inline: auto;
}
</style>
