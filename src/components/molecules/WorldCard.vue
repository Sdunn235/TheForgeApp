<script>
import AppCard from '@/components/molecules/AppCard.vue';
import AppModal from '@/components/molecules/AppModal.vue';
import GenreBadge from '@/components/atoms/GenreBadge.vue';
import RoleBadge from '@/components/atoms/RoleBadge.vue';

// About how many characters fit in a card's three preview lines
const WORLD_CARD_PREVIEW_LENGTH = 90;

// One World on My Worlds, built on AppCard: name, description, genre,
// the viewer's role, and the member count. The page passes in what the
// World can't know about itself (the Creator's name, waiting requests),
// and decides what Open does.
// The action slot lets a page put its own button where Open World goes.
// A long description shows its first three lines, and Read more opens the
// whole thing in a pop-up, so every card in a row is about the same size
// (peer testing).
export default {
    components: { AppCard, AppModal, GenreBadge, RoleBadge },

    // props:   world        = a World
    //          role         = the viewer's role here (world.roleFor(uid))
    //          ownerName    = the Creator's display name, for "Run by"
    //          requestCount = join requests waiting (Creator only)
    //          openLabel    = the Open button's words ("Open Library" when
    //                         My Worlds is picking a World for a home card)
    props: {
        world: { type: Object, required: true },
        role: { type: String, default: null },
        ownerName: { type: String, default: '' },
        requestCount: { type: Number, default: 0 },
        openLabel: { type: String, default: 'Open World' },
    },

    // emits:   open - the Open World button, with the World's id
    emits: ['open'],

    computed: {
        membersText: function () {
            const count = this.world.memberCount;

            return count + (count === 1 ? ' member' : ' members');
        },

        requestsText: function () {
            return this.requestCount + (this.requestCount === 1 ? ' join request' : ' join requests');
        },

        // Long enough that three lines can't show all of it: more than
        // three lines' worth of characters, or more than one paragraph.
        // trim() first, so a stray Enter at the end doesn't count.
        isLong: function () {
            const description = this.world.description.trim();

            return description.length > WORLD_CARD_PREVIEW_LENGTH || description.includes('\n');
        },

        // Each card's pop-up needs its own id
        modalId: function () {
            return 'worldDescription-' + this.world.id;
        },
    },

    methods: {
        openDescription: function () {
            this.$refs.descriptionModal.open();
        },
    },
};
</script>

<template>
    <!-- No :description: the card shows its own short version below -->
    <AppCard :title="world.name">
        <!-- The first three lines (description-preview), then Read more.
            flex-grow-1 takes the card's spare height, so the badges below
            line up across a row whether or not Read more is there. -->
        <div class="flex-grow-1 mb-3">
            <p class="text-body-secondary mb-1 description-preview">{{ world.description }}</p>
            <button v-if="isLong" type="button" class="btn btn-link p-0" @click="openDescription">
                Read more <span class="visually-hidden">about {{ world.name }}</span>
            </button>
        </div>
        <div class="d-flex flex-wrap gap-2 mb-2">
            <GenreBadge :genre="world.genre" />
            <RoleBadge v-if="role" :role="role" />
        </div>
        <p class="small text-body-secondary mb-1">
            {{ membersText }}<span v-if="ownerName"> · Run by {{ ownerName }}</span>
        </p>
        <p v-if="requestCount > 0" class="small fw-bold text-danger mb-0">{{ requestsText }}</p>

        <!-- The whole description, line breaks and all -->
        <AppModal v-if="isLong" ref="descriptionModal" :id="modalId" :title="world.name">
            <p class="mb-0 description-full">{{ world.description }}</p>
        </AppModal>

        <template #footer>
            <!-- Without an #action from the page, Open World shows
                (fallback content, like BudgetBadge's number) -->
            <slot name="action">
                <button type="button" class="btn btn-outline-primary w-100" @click="$emit('open', world.id)">
                    {{ openLabel }}
                </button>
            </slot>
        </template>
    </AppCard>
</template>
<style scoped lang="scss">
// Three lines of the description, cut off with "…" (line-clamp). The box
// is always three lines tall, even for a short description or none, so the
// cards in a row come out the same size.
$preview-lines: 3;
$preview-line-height: 1.5;

.description-preview {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: $preview-lines;
    line-clamp: $preview-lines;
    overflow: hidden;
    line-height: $preview-line-height;
    min-height: calc($preview-lines * $preview-line-height * 1em);
}

// The pop-up keeps the Creator's paragraphs (a plain <p> joins every line
// into one)
.description-full {
    white-space: pre-line;
}
</style>
