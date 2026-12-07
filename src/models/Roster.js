import Collection from '@/models/Collection.js';

/**
 * A World's characters. A Collection, plus the roster's own job: searching
 * and sorting.
 */
export default class Roster extends Collection {
    /**
     * The roster's sort orders, by the id the Sort By buttons use. Each is a
     * compare function for sort(): negative puts first before second.
     * static: one set for every roster, not a copy per roster.
     */
    static sorts = {
        name: (first, second) => first.name.localeCompare(second.name),
        level: (first, second) => second.level - first.level,
        // savedAt is an ISO date ("2026-12-05T21:14:00Z"), which sorts correctly as text
        newest: (first, second) => second.savedAt.localeCompare(first.savedAt),
    };

    /**
     * The characters that pass the search box and the filters, sorted.
     * Every filter is optional; leave one out and it lets everything through.
     *
     * @param {Object}   [filters={}]
     * @param {string}   [filters.type='all']     'all', or Player.type / Npc.type.
     * @param {string}   [filters.creature='all'] 'all', or a key of Npc.TYPES
     * @param {string}   [filters.owner='']       One owner's id, or '' for everyone's.
     * @param {string}   [filters.field='name']   Where to look: 'name' or 'owner'.
     * @param {string}   [filters.term='']        What to look for. Case doesn't matter.
     * @param {Object}   [filters.names={}]       Owner id → display name, for 'owner'.
     * @param {string[]} [filters.exclude=[]]     Ids to leave out (the locked cards).
     * @param {string}   [filters.sort='name']    A key of Roster.sorts.
     * @returns {Character[]} A new array; the roster itself is not reordered.
     */
    search({ type = 'all', creature = 'all', owner = '', field = 'name', term = '', names = {}, exclude = [], sort = 'name' } = {}) {
        const wanted = term.trim().toLowerCase();

        const matches = this.filter((character) => {
            if (exclude.includes(character.id)) {
                return false;
            }

            if (owner !== '' && character.ownerId !== owner) {
                return false;
            }

            if (type !== 'all' && character.type !== type) {
                return false;
            }

            if (creature !== 'all' && character.npcType !== creature) {
                return false;
            }

            // The owner is an id on the character, so their name is looked up
            const haystack = field === 'owner' ? names[character.ownerId] || '' : character.name;

            return haystack.toLowerCase().includes(wanted);
        });

        // filter() made a new array, so sorting it leaves the roster alone
        return matches.sort(Roster.sorts[sort] || Roster.sorts.name);
    }
}
