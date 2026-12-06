import Entry from '@/models/Entry.js';
import World from '@/models/World.js';
import { fantasyPack } from '@/data/packs/fantasy.js';

/**
 * A spell the character carries. Its level and mana cost come from the
 * Library, and it knows how both read on screen.
 */
export default class Spell extends Entry {

    /**
     * The spell schools in the starter data (Abjuration, Evocation...).
     * A school on a character looks up its name here.
     */
    static groups = fantasyPack.spells;

    /**
     * Every spell in the starter data, from every school.
     */
    static library = fantasyPack.spells.flatMap((school) => school.spells);

    /**
     * @returns {number} 0 for a cantrip.
     */
    get level() {
        return this.fromLibrary('level', 0);
    }

    /**
     * @returns {number} Mana to cast it.
     */
    get cost() {
        return this.fromLibrary('cost', 0);
    }

    /**
     * Level 0 is a cantrip, which is not "Level 0" to anyone who plays.
     *
     * @returns {string} "Cantrip" or "Level 3".
     */
    get levelLabel() {
        return this.level === 0 ? 'Cantrip' : 'Level ' + this.level;
    }

    /**
     * @returns {string} "25 Mana", in the open World's word ("25 Bandwidth").
     */
    get costLabel() {
        return this.cost + ' ' + World.current.termLong('mana');
    }
}
