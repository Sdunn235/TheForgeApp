import Collection from '@/models/Collection.js';
import Entry from '@/models/Entry.js';

/**
 * A named group of entries: a skill category holding its skills, or a
 * spell school holding its spells. The two have the same shape (an id and
 * a list) and the same jobs, so they are one class.
 *
 * Like an entry, a group stores only its id and its entries. Its name
 * comes from the Library (EntryClass.groups).
 */
export default class EntryGroup extends Collection {
    /**
     * @param {Object}   [source={}]        A Library category or school (starts
     *                                      empty), or a saved group with its entries.
     * @param {Function} [EntryClass=Entry] What its entries are: Skill for a
     *                                      category, Spell for a school.
     */
    constructor(source = {}, EntryClass = Entry) {
        // super() must run before "this" can be used
        super((source.entries || []).map((entry) => new EntryClass(entry)));
        this.id = source.id || '';
        this.EntryClass = EntryClass;
    }

    /**
     * @returns {string} "Gathering Skills", from the Library.
     */
    get name() {
        const group = this.EntryClass.groups.find((entry) => entry.id === this.id);

        return group === undefined ? 'Removed group' : group.name;
    }

    /**
     * @returns {{id: string, entries: Object[]}} What is saved: the id and
     *          each entry's own saved data.
     */
    toFirestore() {
        return { id: this.id, entries: this.items.map((entry) => entry.toFirestore()) };
    }
}