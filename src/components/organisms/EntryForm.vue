<script>
import AppCard from '@/components/molecules/AppCard.vue';
import ConfirmModal from '@/components/molecules/ConfirmModal.vue';
import SpellCard from '@/components/molecules/SpellCard.vue';
import LibraryEntry from '@/models/LibraryEntry.js';
import Spell from '@/models/Spell.js';

// The Entry Designer's form: one spell, item, feat, skill, or effect. Its
// extra fields come from the kind's fields in entryKinds, so one form
// makes all five kinds. Like WorldForm it edits its own copy (draft), so
// Cancel changes nothing, and hands the copy up on Save. The preview shows
// what Players will see: a spell uses the forge's own SpellCard.
export default {
    components: { AppCard, ConfirmModal, SpellCard },

    // props:   entry   = the LibraryEntry to edit, or a new one. Copied
    //                    once, when the form appears.
    //          noun    = this World's word for one of the kind ("Program")
    //          costTerm = this World's word for mana, for the Cost hint
    props: {
        entry: { type: Object, required: true },
        noun: { type: String, required: true },
        costTerm: { type: String, default: 'Mana (MP)' },
    },

    // emits:   save   - Save, with the edited copy
    //          cancel - Cancel
    //          delete - Delete, after the pop-up has finished closing
    emits: ['save', 'cancel', 'delete'],

    // data:    draft           = the copy being edited
    //          deleteConfirmed = the Creator said yes to Delete
    data: function () {
        return {
            draft: new LibraryEntry(this.entry),
            deleteConfirmed: false,
        };
    },

    computed: {
        isNew: function () {
            return this.entry.id === null;
        },

        canSave: function () {
            return this.draft.name.trim() !== '' && this.draft.badFields.length === 0;
        },

        // The forge's SpellCard needs a Spell, so the preview builds one
        // from the draft. It is rebuilt on every change, so it stays live.
        previewSpell: function () {
            return new Spell({
                id: 'preview',
                name: this.draft.name || 'Unnamed',
                description: this.draft.description,
                level: this.draft.details.level,
                cost: this.draft.details.cost,
            });
        },

        // Every other kind previews as a card with one badge per field
        previewBadges: function () {
            return this.draft.kindInfo.fields
                .map((field) => this.draft.detailText(field.id))
                .filter((text) => text !== '—');
        },
    },

    methods: {
        fieldId: function (field) {
            return 'entry-' + field.id;
        },

        isBad: function (field) {
            return this.draft.badFields.includes(field.id);
        },

        hint: function (field) {
            const range = field.min + ' to ' + field.max;

            return field.id === 'cost' ? range + ' ' + this.costTerm : range;
        },

        save: function () {
            this.draft.name = this.draft.name.trim();
            this.$emit('save', this.draft);
        },

        askDelete: function () {
            this.$refs.deleteModal.open();
        },

        // Only after the pop-up has finished closing is it safe for the
        // page to leave (the same as WorldForm)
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
    <div>
        <form @submit.prevent="save">
            <div class="row g-4">
                <div class="col-lg-7">
                    <div class="mb-3">
                        <label for="entryName" class="form-label">Name</label>
                        <input id="entryName" type="text" class="form-control" v-model="draft.name" required>
                    </div>

                    <!-- One box per field of this kind, built from entryKinds -->
                    <div v-for="field in draft.kindInfo.fields" :key="field.id" class="mb-3">
                        <label :for="fieldId(field)" class="form-label">{{ field.label }}</label>
                        <select v-if="field.type === 'select'" :id="fieldId(field)" class="form-select"
                            v-model="draft.details[field.id]">
                            <option v-for="option in field.options" :key="option.id" :value="option.id">{{ option.label }}</option>
                        </select>
                        <template v-else-if="field.type === 'number'">
                            <!-- .number turns what's typed into a number -->
                            <input :id="fieldId(field)" type="number" class="form-control" :class="{ 'is-invalid': isBad(field) }"
                                :min="field.min" :max="field.max" step="1" v-model.number="draft.details[field.id]"
                                :aria-describedby="fieldId(field) + '-hint'">
                            <div :id="fieldId(field) + '-hint'" class="form-text">{{ hint(field) }}</div>
                        </template>
                        <input v-else :id="fieldId(field)" type="text" class="form-control" v-model="draft.details[field.id]">
                    </div>

                    <div class="mb-3">
                        <label for="entryDescription" class="form-label">Description</label>
                        <textarea id="entryDescription" class="form-control" rows="3" v-model="draft.description"></textarea>
                    </div>

                    <div class="form-check">
                        <input id="entryHidden" type="checkbox" class="form-check-input" v-model="draft.hidden">
                        <label for="entryHidden" class="form-check-label">Hidden from Players until it's ready</label>
                    </div>
                </div>

                <div class="col-lg-5">
                    <h2 class="h5">Preview</h2>
                    <SpellCard v-if="draft.kind === 'spell'" :spell="previewSpell" />
                    <AppCard v-else :title="draft.name || 'Unnamed'" :description="draft.description">
                        <div class="d-flex flex-wrap gap-2">
                            <span v-for="badge in previewBadges" :key="badge" class="badge bg-primary">{{ badge }}</span>
                        </div>
                    </AppCard>
                    <span v-if="draft.hidden" class="badge text-bg-dark mt-2">Hidden from Players</span>
                    <p class="small text-body-secondary mt-2">This is how Players will see it.</p>
                </div>
            </div>

            <div class="d-flex flex-wrap gap-2 mt-4">
                <button v-if="!isNew" type="button" class="btn btn-danger" @click="askDelete">Delete {{ noun }}</button>
                <button type="button" class="btn btn-outline-primary ms-auto" @click="$emit('cancel')">Cancel</button>
                <button type="submit" class="btn btn-primary" :disabled="!canSave">Save {{ noun }}</button>
            </div>
        </form>

        <ConfirmModal ref="deleteModal" id="deleteEntryFormModal" :title="'Delete this ' + noun + '?'"
            :confirm-label="'Delete ' + noun" danger @confirm="deleteConfirmed = true" @closed="afterDeleteModal">
            <p class="mb-0">
                <strong>{{ entry.name }}</strong> will be gone from this World's Library. This can't be undone.
            </p>
        </ConfirmModal>
    </div>
</template>
