<script>
import { genres } from '@/data/genres.js';

// A World's genre as a coloured pill (Fantasy, Cyberpunk...). The
// name comes from genres.js, so a genre is only named in one place.
export default {
    // props:   genre = a key of genres.js. Anything else shows
    //                  as Custom, the same fallback World.termsFor uses.
    props: {
        genre: { type: String, required: true },
    },

    computed: {
        preset: function () {
            return genres[this.genre] || genres.custom;
        },
    },
};
</script>

<template>
    <span class="badge" :class="'genre-' + preset.id">{{ preset.name }}</span>
</template>

<style scoped lang="scss">
// One colour per genre. Kept here, not in _tools.scss, because nothing
// else uses them. @each writes one .genre-... rule per entry.
$genre-colors: (
    "fantasy": #2f6fd0,
    "cyberpunk": #0f7b7b,
    "postApocalyptic": #8a5a2b,
    "gothicHorror": #7a1f2b,
    "custom": #c9a227,
);

@each $genre, $color in $genre-colors {
    .genre-#{$genre} {
        background-color: $color;
    }
}

// Gold is too light for white text
.genre-custom {
    color: #212529;
}
</style>