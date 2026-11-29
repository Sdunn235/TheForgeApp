import Entry from '@/models/Entry.js';
import { abilityCatalog } from '@/data/abilities.js';
import { skillCatalog } from '@/data/skills.js';

/**
 * A skill the character has trained (Mining, Axe...), scored on one range
 * every skill shares. Adds a score to Entry, and knows which abilities it
 * unlocks.
 */
export default class Skill extends Entry {

    /**
     * The skill categories in the starter data (Gathering, Weapons...).
     * A category on a character looks up its name here.
     */
    static groups = skillCatalog;

    /**
     * Every skill in the starter data, from every category.
     */
    static library = skillCatalog.flatMap((category) => category.skills);

    /**
     * The range every skill is scored on.
     */
    static RANGE = { min: 1, max: 100 };

    /**
     * @param {Object} [source={}] A catalog skill, or a saved one.
     * @param {number} [value]     The score. Left out: the saved score, or
     *                             the bottom of the range for a new skill.
     */
    constructor(source = {}, value = source.value ?? Skill.RANGE.min) {
        super(source);
        this.value = value;
    }

    /**
     * @returns {number} The lowest score. Read from the class, so it is
     *                   never copied onto each skill.
     */
    get min() {
        return Skill.RANGE.min;
    }

    /**
     * @returns {number} The highest score.
     */
    get max() {
        return Skill.RANGE.max;
    }

    /**
     * The abilities this skill offers, from the catalog.
     *
     * @returns {Object[]} Catalog abilities, or [] if the skill has none.
     */
    get abilities() {
        const entry = abilityCatalog.find((item) => item.skillId === this.id);

        return entry === undefined ? [] : entry.abilities;
    }

    /**
     * @returns {{id: string, value: number}} What is saved: the id and the score.
     */
    toFirestore() {
        return { id: this.id, value: this.value };
    }
}
