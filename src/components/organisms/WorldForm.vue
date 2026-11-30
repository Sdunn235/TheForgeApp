<script>
import ChoiceGroup from '@/components/molecules/ChoiceGroup.vue';
import ConfirmModal from '@/components/molecules/ConfirmModal.vue';
import TermEditor from '@/components/molecules/TermEditor.vue';
import World from '@/models/World.js';
import { genres } from '@/data/genres.js';

// Makes a new World or edits one: name, description, genre, and the
// renamed terms. It edits its own copy (draft), so Cancel leaves the real
// World untouched, and hands the copy back on Save. Saving and deleting
// are the page's job (WorldsApi); the form only reports what was asked.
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
    emits: ['save', 'cancel', 'delete'],

    // data:    draft        = the copy being edited. new World(...) copies,
    //                         the same way a character gets its own Entry.
    //          termLabels   = the app's own words, which label each box
    //          genreOptions = ChoiceGroup's buttons, built from genres.js
    //          deleteConfirmed = the Creator said yes to Delete World
    data: function () {
        return {
            draft: new World(this.world),
            termLabels: genres.fantasy.terms,
            genreOptions: Object.values(genres).map((genre) => ({ id: genre.id, label: genre.name })),
            deleteConfirmed: false,
        };
    },

    computed: {
        // A World with no id has never been saved
        isNew: function () {
            return this.world.id === null;
        },

        canSave: function () {
            return this.draft.name.trim() !== '';
        },
    },

    methods: {
        save: function () {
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
        <form @submit.prevent="save">
            <div class="row g-4">
                <div class="col-lg-7">
                    <div class="mb-3">
                        <label for="worldName" class="form-label">World name</label>
                        <input id="worldName" type="text" class="form-control" v-model="draft.name"
                            placeholder="Ashen Realms" required>
                    </div>
                    <div class="mb-3">
                        <label for="worldDescription" class="form-label">Description</label>
                        <textarea id="worldDescription" class="form-control" rows="3" v-model="draft.description"
                            placeholder="What is this World like?"></textarea>
                    </div>
                    <p class="form-label mb-2">Genre (fills in the terms)</p>
                    <!-- Not v-model: a pick runs applyGenre, which keeps renamed terms -->
                    <ChoiceGroup name="worldGenre" label="Genre" :options="genreOptions" :model-value="draft.genre"
                        @update:model-value="draft.applyGenre($event)" />
                    <p class="small text-body-secondary mt-2 mb-0">
                        A genre fills in words to start. Words you renamed stay when you switch.
                    </p>
                </div>
                <div class="col-lg-5">
                    <!-- fieldset + legend: a screen reader hears "Rename the
                        terms" before each box in the group -->
                    <fieldset class="card p-3 bg-light border-primary-subtle shadow-sm">
                        <legend class="h5 mb-1">Rename the terms</legend>
                        <p class="small text-body-secondary">The whole World uses these words.</p>
                        <TermEditor v-for="(label, key) in termLabels" :key="key" :id="'term-' + key" :label="label"
                            v-model="draft.terms[key]" />
                    </fieldset>
                </div>
            </div>

            <div class="d-flex flex-wrap gap-2 mt-4">
                <button v-if="!isNew" type="button" class="btn btn-danger" @click="askDelete">Delete World</button>
                <button type="button" class="btn btn-outline-primary ms-auto" @click="$emit('cancel')">Cancel</button>
                <button type="submit" class="btn btn-primary" :disabled="!canSave">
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