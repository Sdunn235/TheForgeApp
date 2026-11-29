/**
 * The base class for everything a character takes from the World's Library:
 * a skill, a spell, an item, a feat or an effect.
 *
 * An entry stores only its id and what belongs to this character (a skill's
 * score, an item's count). Its name, description and the rest are read from
 * the Library by id, so when the Library changes, every character shows the
 * change. Each character still gets its OWN entry object, so raising Mining
 * on one character never raises it on another.
 */
export default class Entry {
    /**
     * Where this kind of entry is looked up. Each subclass sets its own list
     * from the starter data (Skill.library is every skill). When a World has
     * its own Library in Firebase, that list is what gets swapped in.
     */
    static library = [];

    /**
     * @param {Object} [source={}] A Library entry (the + menus) or a saved
     *                             one. Only its id is kept.
     */
    constructor(source = {}) {
        this.id = source.id || '';
    }

    /**
     * This entry's record in the Library, found by id. this.constructor is
     * the class the object was made from, so a Skill looks in Skill.library.
     *
     * @returns {Object|undefined} undefined if the Library no longer has it.
     */
    get libraryEntry() {
        return this.constructor.library.find((entry) => entry.id === this.id);
    }

    /**
     * One field of the Library record, or a fallback if the entry was removed
     * from the Library. Every Library getter below and in the subclasses goes
     * through here, so "removed" is handled in one place.
     *
     * @param {string} field    e.g. 'name', 'level'.
     * @param {*}      fallback What to show for a removed entry.
     * @returns {*}
     */
    fromLibrary(field, fallback) {
        const entry = this.libraryEntry;

        return entry === undefined ? fallback : entry[field];
    }

    /**
     * @returns {string}
     */
    get name() {
        return this.fromLibrary('name', 'Removed entry');
    }

    /**
     * @returns {string}
     */
    get description() {
        return this.fromLibrary('description', '');
    }

    /**
     * What is saved for this entry: just its id. Subclasses add their own
     * numbers (a skill's value, an item's qty).
     *
     * @returns {{id: string}}
     */
    toFirestore() {
        return { id: this.id };
    }
}
