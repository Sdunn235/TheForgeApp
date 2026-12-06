import World from '@/models/World.js';

/**
 * One of the six attributes (Strength, Dexterity...). Not an Entry: it does
 * not come from a catalog the player picks from.
 *
 * A stat stores only its id and its value. Its label, description and
 * range are the same for every character, so they are read from the class
 * and never copied onto each one. The label is the open World's word for
 * it (World.current), so a Cyberpunk World's Strength reads Body.
 */
export default class Stat {
    /**
     * The six attributes, by id, in the order the forge shows them. label
     * is the app's own word; a World can rename each one (its terms use
     * the same ids).
     */
    static ATTRIBUTES = {
        strength: { label: 'Strength', description: 'Physical power, lifting, and close-combat force.' },
        dexterity: { label: 'Dexterity', description: 'Speed, coordination, balance, and precision.' },
        constitution: { label: 'Constitution', description: 'Endurance, toughness, and resistance to harm.' },
        intelligence: { label: 'Intelligence', description: 'Reasoning, memory, learning, and problem-solving.' },
        wisdom: { label: 'Wisdom', description: 'Awareness, perception, judgment, and intuition.' },
        charisma: { label: 'Charisma', description: 'Confidence, presence, influence, and leadership.' },
    };

    /**
     * The range every attribute is scored on.
     */
    static RANGE = { min: 1, max: 20 };

    /**
     * A new character's stats: every attribute at the bottom of the range.
     *
     * @returns {Stat[]}
     */
    static starting() {
        return Object.keys(Stat.ATTRIBUTES).map((id) => new Stat({ id: id }));
    }

    /**
     * @param {Object} source A saved stat, { id, value }. Without a value it
     *                        starts at the bottom of the range.
     */
    constructor(source) {
        this.id = source.id;
        this.value = source.value ?? Stat.RANGE.min;
    }

    /**
     * @returns {string} "Strength" (or the open World's word), for the card title.
     */
    get label() {
        return Stat.labelFor(this.id);
    }

    /**
     * The open World's word for an attribute, without making a Stat.
     *
     * @param {string} id A key of Stat.ATTRIBUTES.
     * @returns {string}
     */
    static labelFor(id) {
        return World.current.term(id);
    }

    /**
     * @returns {string} The card's line of help text.
     */
    get description() {
        return Stat.ATTRIBUTES[this.id].description;
    }

    /**
     * @returns {number}
     */
    get min() {
        return Stat.RANGE.min;
    }

    /**
     * @returns {number}
     */
    get max() {
        return Stat.RANGE.max;
    }

    /**
     * Stat points this attribute uses. Every point above the floor costs one,
     * so a stat sitting at its minimum is free.
     *
     * @returns {number}
     */
    get spent() {
        return this.value - this.min;
    }
    
    /**
     * @returns {{id: string, value: number}} What is saved: the id and the value.
     */
    toFirestore() {
        return { id: this.id, value: this.value };
    }
}