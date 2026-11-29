import Entry from '@/models/Entry.js';

/**
 * A feat the character holds (Toughness, Iron Will...). Adds its kind and
 * where its slot came from to Entry, and knows how both are shown.
 */
export default class Feat extends Entry {
    /**
     * The kinds of feat, by id. label is the words on the + menu heading
     * and on the row badge.
     */
    static KINDS = {
        points: { label: 'Ability Points', badgeClass: 'bg-primary' },
        special: { label: 'Special', badgeClass: 'bg-primary' },
    };

    /**
     * Where a feat's slot came from, by id.
     */
    static SOURCES = {
        earned: { label: 'Earned', badgeClass: 'bg-success' },
        bonus: { label: 'Bonus', badgeClass: 'bg-secondary text-dark' },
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
        this.kind = source.kind || '';
        this.source = slotSource;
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
     * The row's two badges: its kind, then where its slot came from.
     * Shaped the way EntryRow wants them: { tag, badgeClass }.
     *
     * @returns {{tag: string, badgeClass: string}[]}
     */
    get badges() {
        const kind = Feat.KINDS[this.kind];
        const source = Feat.SOURCES[this.source];

        return [
            { tag: kind.label, badgeClass: kind.badgeClass },
            { tag: source.label, badgeClass: source.badgeClass },
        ];
    }
}