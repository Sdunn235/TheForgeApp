<script>
import ChoiceGroup from '@/components/molecules/ChoiceGroup.vue';
import ConfirmModal from '@/components/molecules/ConfirmModal.vue';
import TermEditor from '@/components/molecules/TermEditor.vue';
import World from '@/models/World.js';
import { genres, termSections } from '@/data/genres.js';

// Makes a new World or edits one: name, description, genre, and the
// renamed terms. It edits its own copy (draft), so Cancel leaves the real
// World untouched, and hands the copy back on Save. Saving and deleting
// are the page's job; the form only reports what was asked.
export default {
    components: { ChoiceGroup, ConfirmModal, TermEditor },

    // props:   world = the World to edit, or a new World for New World.
    //                  Copied once, when the form appears, so the page
    //                  shows the form only after the World has loaded.
    props: {
        world: { type: Object, required: true },
    },

    // emits:   save   - Save, with the edited copy
    //          cancel - Cancel
    //          delete - Delete World, after the Creator said yes
    //          dirty  - true when something changed since the form opened,
    //                   false when it's back the way it was. The page uses it
    //                   to ask before leaving.
    emits: ['save', 'cancel', 'delete', 'dirty'],

    // data:    draft        = the copy being edited. new World(...) copies,
    //                         the same way a character gets its own Entry.
    //          termLabels   = the app's own words, which label each box
    //          termSections = the terms in groups (Library, Vitals,
    //                         Attributes), each with a heading
    //          genreOptions = ChoiceGroup's buttons, built from genres.js
    //          deleteConfirmed = the Creator said yes to Delete World
    //          startState   = the World as it was when the form opened,
    //                         written out as text, to tell whether it changed
    //          descriptionMax = the longest description (World.DESCRIPTION_MAX)
    data: function () {
        return {
            draft: new World(this.world),
            termLabels: genres.fantasy.terms,
            termSections: termSections,
            genreOptions: Object.values(genres).map((genre) => ({ id: genre.id, label: genre.name })),
            deleteConfirmed: false,
            startState: JSON.stringify(new World(this.world).toFirestore()),
            descriptionMax: World.DESCRIPTION_MAX,
        };
    },

    computed: {
        // The starter pack's name ("Fantasy"). Pack ids are genre ids.
        packName: function () {
            return (genres[this.draft.pack] || genres.fantasy).name;
        },

        // A World with no id has never been saved
        isNew: function () {
            return this.world.id === null;
        },

        canSave: function () {
            return this.draft.name.trim() !== '';
        },
        // Has anything changed since the form opened? The same idea as
        // Character Design's isDirty: compare the World written out as text.
        isDirty: function () {
            return JSON.stringify(this.draft.toFirestore()) !== this.startState;
        },
        // The term cards, in two columns of about the same height: the
        // Library's 10 words on the left, Vitals and Attributes (3 + 7) on
        // the right.
        termColumns: function () {
            return [this.termSections.slice(0, 1), this.termSections.slice(1)];
        },
    },
    // watch:   Tell the page whenever isDirty flips, so it knows whether
    //          leaving would lose something.
    watch: {
        isDirty: function (dirty) {
            this.$emit('dirty', dirty);
        },
    },

    methods: {
        // Only the Save button calls this. Pressing Enter in a one-line box
        // (the name, or a term) used to submit the form and save the World
        // half-written, so the form's submit does nothing now (see the
        // template).
        save: function () {
            if (!this.canSave) {
                return;
            }

            this.draft.name = this.draft.name.trim();
            this.$emit('save', this.draft);
        },

        askDelete: function () {
            this.$refs.deleteModal.open();
        },

        // Runs when the delete pop-up has finished closing, either way.
        // Only then is it safe for the page to leave (the same reason the
        // forge's leave pop-up waits for closed).
        afterDeleteModal: function () {
            if (this.deleteConfirmed) {
                this.deleteConfirmed = false;
                this.$emit('delete');
            }
        },
    },
};
</script>

<template>
    <!-- One root <div>, so a class the page puts on <WorldForm> has one
        element to land on. The modal sits outside the <form>. -->
    <div>
        <!-- @submit.prevent with no method: pressing Enter in a one-line box
            would submit the form, and that must not save the World. Only the
            Save button saves (a plain button that calls save). -->
        <form @submit.prevent>
            <!-- The World itself: name, description, genre -->
            <div class="card p-3 bg-light border-primary-subtle shadow-sm mb-4">
                <div class="mb-3">
                    <label for="worldName" class="form-label">World name</label>
                    <input id="worldName" type="text" class="form-control" v-model="draft.name"
                        placeholder="Ashen Realms" required>
                </div>
                <div class="mb-3">
                    <label for="worldDescription" class="form-label">Description</label>
                    <!-- maxlength stops typing at the limit; the counter shows how close it is -->
                    <textarea id="worldDescription" class="form-control" rows="6" v-model="draft.description"
                        :maxlength="descriptionMax" aria-describedby="worldDescriptionCount"
                        placeholder="What is this World like?"></textarea>
                    <p id="worldDescriptionCount" class="small text-body-secondary text-end mt-1 mb-0">
                        {{ draft.description.length }} / {{ descriptionMax }}
                    </p>
                </div>
                <p class="form-label mb-2">Genre (fills in the terms)</p>
                <!-- Not v-model: a pick runs applyGenre, which keeps renamed terms -->
                <ChoiceGroup name="worldGenre" label="Genre" :options="genreOptions" :model-value="draft.genre"
                    @update:model-value="draft.applyGenre($event)" />
                <p class="small text-body-secondary mt-2 mb-0">
                    A genre fills in words to start. Words you renamed stay when you switch.
                    <template v-if="isNew">It also picks the starter content the Library begins with.</template>
                    <template v-else>The Library keeps the {{ packName }} starter content this World was made with.</template>
                </p>
            </div>

            <!-- fieldset + legend: a screen reader hears "Rename the terms"
                before each box in the group. One card per section, in two
                columns on a wide screen (termColumns). -->
            <fieldset>
                <legend class="h4 mb-1">Rename the terms</legend>
                <p class="small text-body-secondary">The whole World uses these words: the Library,
                    Character Design, and the Roster. Keep a short name in brackets for the vitals ("Mana (MP)"):
                    it is what the bars and badges show.</p>
                <div class="row g-3">
                    <div v-for="(column, index) in termColumns" :key="index" class="col-lg-6 d-flex flex-column gap-3">
                        <div v-for="section in column" :key="section.title"
                            class="card p-3 bg-light border-primary-subtle shadow-sm">
                            <h3 class="h5 fw-bold mb-3">{{ section.title }}</h3>
                            <TermEditor v-for="key in section.keys" :key="key" :id="'term-' + key"
                                :label="termLabels[key]" v-model="draft.terms[key]" />
                        </div>
                    </div>
                </div>
            </fieldset>

            <!-- On a phone this bar stays on screen above the bottom navbar,
                so Save is never a long scroll away (form-actions, below) -->
            <div class="d-flex flex-wrap gap-2 mt-4 form-actions">
                <button v-if="!isNew" type="button" class="btn btn-danger" @click="askDelete">Delete World</button>
                <button type="button" class="btn btn-outline-primary ms-auto" @click="$emit('cancel')">Cancel</button>
                <button type="button" class="btn btn-primary" :disabled="!canSave" @click="save">
                    {{ isNew ? 'Create World' : 'Save World' }}
                </button>
            </div>
        </form>

        <ConfirmModal ref="deleteModal" id="deleteWorldModal" title="Delete this World?" confirm-label="Delete World"
            danger @confirm="deleteConfirmed = true" @closed="afterDeleteModal">
            <p class="mb-2">
                You are about to delete <strong>{{ world.name }}</strong>, with its Library and every character in it.
            </p>
            <p class="mb-0">This can't be undone.</p>
        </ConfirmModal>
    </div>
</template>
<style scoped lang="scss">
@use "@/sass/tools" as *;

// Peer testing: on a phone, Cancel and Save were at the very bottom of a
// long form. Below lg the bar sticks to the bottom of the screen, just
// above the bottom navbar ($mobile-nav-height), with the page colour
// behind it so the form scrolls underneath. On a desktop it sits in place.
$form-actions-padding-y: .75rem;

.form-actions {
    @include media-breakpoint-down(lg) {
        position: sticky;
        bottom: $mobile-nav-height;
        z-index: $zindex-sticky;
        padding: $form-actions-padding-y 0;
        background-color: $body-bg;
        border-top: 1px solid $primary-border-subtle;
    }
}
</style>
