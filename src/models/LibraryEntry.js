import { entryKinds } from '@/data/entryKinds.js';

/**
 * One entry in a World's Library: a spell, item, feat, skill, or effect the
 * Creator made (or kept from the starter library). Not the same as Entry:
 * an Entry is a character's own copy, and a LibraryEntry is what the World
 * offers. A character will copy from these once the Forge works inside a
 * World (B-71).
 *
 * The extra fields each kind has (a spell's school, level, and cost) live
 * in details, and entryKinds describes them, so one class serves all five
 * kinds. No Vue and no Firebase here: LibraryCollection saves
 * toFirestore() and reads entries back with fromFirestore().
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
     * Builds a LibraryEntry from a Firestore document. The id is the
     * document's id, not a field, so it comes from the snapshot.
     *
     * @param {DocumentSnapshot} snapshot The document Firestore read.
     * @param {Object}           options  Passed on to snapshot.data().
     * @returns {LibraryEntry}
     */
    static fromFirestore(snapshot, options) {
        return new LibraryEntry({ ...snapshot.data(options), id: snapshot.id });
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
     * The badges a preview shows, one per field that is filled in. A
     * number reads with its label ("Level 3") and gets the "value" color;
     * anything else names a thing ("Evocation") and gets the "name"
     * color, as the badge recipe in app.scss says.
     *
     * @returns {{text: string, badgeClass: string}[]}
     */
    get badges() {
        return this.kindInfo.fields
            .filter((field) => this.detailText(field.id) !== '—')
            .map((field) => {
                if (field.type === 'number') {
                    return { text: field.label + ' ' + this.detailText(field.id), badgeClass: 'badge-value' };
                }

                return { text: this.detailText(field.id), badgeClass: 'bg-primary' };
            });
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
        return new LibraryEntry({ ...this.toFirestore(), name: this.name + ' (copy)' });
    }

    /**
     * What is saved. The id is left out: it is the document's id, not a
     * field. hidden is always saved (true or false): a Player's query asks
     * for hidden == false, and Firestore skips documents missing the field.
     *
     * @returns {Object}
     */
    toFirestore() {
        return {
            kind: this.kind,
            name: this.name,
            description: this.description,
            hidden: this.hidden,
            details: { ...this.details },
        };
    }

    /**
     * This entry in the shape the starter catalogs have, which is the shape
     * the character classes read (Spell.library, Item.library...): the id,
     * name, and description, with each detail laid flat beside them.
     * { id: 'fireball', name: 'Fireball', school: 'evocation', level: 3, cost: 30 }
     *
     * The details' names already match what those classes read (see the
     * note at the top of entryKinds), so nothing needs renaming.
     *
     * @returns {Object}
     */
    toCatalog() {
        return { id: this.id, name: this.name, description: this.description, ...this.details };
    }
}
