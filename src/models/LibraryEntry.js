import { entryKinds } from '@/data/entryKinds.js';

/**
 * One entry in a World's Library: a spell, item, feat, skill, or effect the
 * Creator made (or kept from the starter library). Not the same as Entry:
 * an Entry is a character's own copy, and a LibraryEntry is what the World
 * offers. A character will copy from these once the Forge works inside a
 * World (B-63).
 *
 * The extra fields each kind has (a spell's school, level, and cost) live
 * in details, and entryKinds describes them, so one class serves all five
 * kinds. No Vue and no Firebase: LibraryApi saves toData() and builds
 * entries back with fromData().
 */
export default class LibraryEntry {
    /**
     * @param {Object} [source={}] A saved entry, or nothing for a new one.
     */
    constructor(source = {}) {
        this.id = source.id || null;
        this.kind = entryKinds[source.kind] ? source.kind : 'spell';
        this.name = source.name || '';
        this.description = source.description || '';
        // Hidden from Players until the Creator shares it
        this.hidden = source.hidden === true;
        // The kind's defaults first, then what was saved. A copy, so
        // editing one entry's details never changes another's.
        this.details = { ...LibraryEntry.defaultDetails(this.kind), ...(source.details || {}) };
    }

    /**
     * A fresh set of a kind's extra fields at their defaults.
     *
     * @param {string} kind spell, item, feat, skill, or effect.
     * @returns {Object} Field id → default value.
     */
    static defaultDetails(kind) {
        const details = {};

        for (const field of entryKinds[kind].fields) {
            details[field.id] = field.default;
        }

        return details;
    }

    /**
     * Make an entry from a saved document. The id comes in on its own.
     *
     * @param {string} id
     * @param {Object} data
     * @returns {LibraryEntry}
     */
    static fromData(id, data) {
        return new LibraryEntry({ ...data, id });
    }

    /**
     * @returns {Object} This kind's description from entryKinds: its term
     *                   and its extra fields.
     */
    get kindInfo() {
        return entryKinds[this.kind];
    }

    /**
     * One extra field as the page shows it: a select shows its option's
     * label (Evocation, not evocation), and an empty field shows a dash.
     *
     * @param {string} fieldId
     * @returns {string}
     */
    detailText(fieldId) {
        const field = this.kindInfo.fields.find((candidate) => candidate.id === fieldId);
        const value = this.details[fieldId];

        if (field !== undefined && field.type === 'select') {
            const option = field.options.find((candidate) => candidate.id === value);

            return option === undefined ? String(value) : option.label;
        }

        return value === '' || value === undefined || value === null ? '—' : String(value);
    }

    /**
     * Field ids whose number is out of range: the form uses it to block Save.
     *
     * @returns {string[]}
     */
    get badFields() {
        return this.kindInfo.fields
            .filter((field) => field.type === 'number')
            .filter((field) => {
                const value = this.details[field.id];

                return !Number.isInteger(value) || value < field.min || value > field.max;
            })
            .map((field) => field.id);
    }

    /**
     * A new, unsaved copy, for Duplicate.
     *
     * @returns {LibraryEntry}
     */
    copy() {
        return new LibraryEntry({ ...this.toData(), name: this.name + ' (copy)' });
    }

    /**
     * The entry as plain data for Firestore. The id is left out:
     * Firestore keeps it on the document.
     *
     * @returns {Object}
     */
    toData() {
        return {
            kind: this.kind,
            name: this.name,
            description: this.description,
            hidden: this.hidden,
            details: { ...this.details },
        };
    }
}
