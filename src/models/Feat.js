import Entry from '@/models/Entry.js';
import World from '@/models/World.js';
import { fantasyPack } from '@/data/packs/fantasy.js';

/**
 * A feat the character holds (Toughness, Iron Will...). Adds its kind and
 * where its slot came from to Entry, and knows how both are shown.
 */
export default class Feat extends Entry {
    /**
     * Every feat in the starter data.
     */
    static library = fantasyPack.feats;

    /**
     * The kinds of feat, by id. label is the words on the + menu heading
     * and on the row badge. A points feat gives ability points (its
     * amount); its label uses the open World's word for abilities.
     */
    static KINDS = {
        points: {
            get label() {
                return World.current.termOne('abilities') + ' Points';
            },
            badgeClass: 'bg-primary',
        },
        special: { label: 'Special', badgeClass: 'bg-primary' },
    };

    /**
     * Where a feat's slot came from, by id.
     */
    static SOURCES = {
        earned: { label: 'Earned', badgeClass: 'bg-success' },
        bonus: { label: 'Bonus', badgeClass: 'badge-value' },
    };

    /**
     * One feat slot every this many levels.
     */
    static PER_LEVEL = 4;

    /**
     * @param {Object} [source={}]  A catalog feat, or a saved one.
     * @param {string} [slotSource] A key of Feat.SOURCES. Left out: the
     *                              saved one, or 'earned'.
     */
    constructor(source = {}, slotSource = source.source ?? 'earned') {
        super(source);
        this.source = slotSource;
    }

    /**
     * @returns {string} Its kind, a key of Feat.KINDS.
     */
    get kind() {
        return this.fromLibrary('kind', '');
    }

    /**
     * @returns {number} The ability points it gives: its amount for a
     *                   points feat, 0 for any other.
     */
    get amount() {
        return this.kind === 'points' ? this.fromLibrary('amount', 0) : 0;
    }

    /**
     * How many feat slots a level pays for. floor(), because a partial
     * step toward the next slot earns nothing.
     *
     * @param {number} level
     * @returns {number}
     */
    static earnedFor(level) {
        return Math.floor(level / Feat.PER_LEVEL);
    }

    /**
     * @returns {boolean} true if the levels paid for this feat's slot.
     */
    get isEarned() {
        return this.source === 'earned';
    }

    /**
     * The row's badges: its kind (if the Library still has it), then where
     * its slot came from. Shaped the way EntryRow wants them: { tag, badgeClass }.
     *
     * @returns {{tag: string, badgeClass: string}[]}
     */
    get badges() {
        const badges = [];
        const kind = Feat.KINDS[this.kind];
        const source = Feat.SOURCES[this.source];

        if (kind !== undefined) {
            badges.push({ tag: kind.label, badgeClass: kind.badgeClass });
        }

        badges.push({ tag: source.label, badgeClass: source.badgeClass });

        return badges;
    }

    /**
     * @returns {{id: string, source: string}} What is saved: the id and its slot.
     */
    toFirestore() {
        return { id: this.id, source: this.source };
    }
}