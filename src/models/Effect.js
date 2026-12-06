import Entry from '@/models/Entry.js';
import World from '@/models/World.js';
import { fantasyPack } from '@/data/packs/fantasy.js';

/**
 * A buff or debuff on the character. Its kind and how long it lasts come
 * from the Library.
 */
export default class Effect extends Entry {
    /**
     * Every buff and debuff in the starter data.
     */
    static library = fantasyPack.effects;

    /**
     * The kinds of effect, by id: the row badge's words (the open World's
     * word for one buff or debuff) and colour.
     */
    static KINDS = {
        buff: {
            get label() {
                return World.current.termOne('buffs');
            },
            badgeClass: 'bg-buff',
        },
        debuff: {
            get label() {
                return World.current.termOne('debuffs');
            },
            badgeClass: 'bg-debuff',
        },
    };

    /**
     * @returns {string} 'buff' or 'debuff'.
     */
    get kind() {
        return this.fromLibrary('kind', '');
    }

    /**
     * @returns {string} e.g. '10m'.
     */
    get duration() {
        return this.fromLibrary('duration', '');
    }

    /**
     * @returns {boolean} true for a buff, false for a debuff.
     */
    get isBuff() {
        return this.kind === 'buff';
    }

    /**
     * The row's badges: its kind, then how long it lasts. Shaped the way
     * EntryRow wants them: { tag, badgeClass }.
     *
     * @returns {{tag: string, badgeClass: string}[]}
     */
    get badges() {
        const badges = [];
        const kind = Effect.KINDS[this.kind];

        if (kind !== undefined) {
            badges.push({ tag: kind.label, badgeClass: kind.badgeClass });
        }

        badges.push({ tag: this.duration, badgeClass: 'badge-value rounded-pill' });

        return badges;
    }
}
