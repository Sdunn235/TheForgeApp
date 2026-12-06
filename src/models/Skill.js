import Entry from '@/models/Entry.js';
import { fantasyPack } from '@/data/packs/fantasy.js';
import { flatAbilities } from '@/data/starterPacks.js';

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
    static groups = fantasyPack.skills;

    /**
     * Every skill in the starter data, from every category.
     */
    static library = fantasyPack.skills.flatMap((category) => category.skills);

    /**
     * Every ability, one record each, from the starter data. Inside a
     * World, CharacterLibrary swaps in that World's Library abilities.
     * { id, name, description, skill, skillPoints, stat, statValue, level }
     */
    static abilityLibrary = flatAbilities(fantasyPack.abilities);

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
     * The abilities this skill offers: the ones in Skill.abilityLibrary
     * whose skill is this one, lowest unlock first.
     *
     * @returns {Object[]} Library abilities, or [] if the skill has none.
     */
    get abilities() {
        return Skill.abilityLibrary
            .filter((ability) => ability.skill === this.id)
            .sort((first, second) => first.skillPoints - second.skillPoints);
    }

    /**
     * @returns {{id: string, value: number}} What is saved: the id and the score.
     */
    toFirestore() {
        return { id: this.id, value: this.value };
    }
}
