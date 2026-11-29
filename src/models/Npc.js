import Character from '@/models/Character.js';

/**
 * A non-player character. Adds a creature type (Beast, Undead...) in place
 * of a player's User ID.
 */
export default class Npc extends Character {
    /**
     * The only place the string 'npc' is written. Everywhere else uses Npc.type.
     */
    static type = 'npc';

    static label = 'NPC';

    /**
     * The creature types an NPC can be, by id, in menu order (most are
     * D&D 5e placeholders). The forge's dropdown and the roster's filter
     * both read this.
     */
    static TYPES = {
        unknown: { label: 'Unknown' },
        aberration: { label: 'Aberration' },
        beast: { label: 'Beast' },
        celestial: { label: 'Celestial' },
        construct: { label: 'Construct' },
        dragon: { label: 'Dragon' },
        elemental: { label: 'Elemental' },
        fey: { label: 'Fey' },
        fiend: { label: 'Fiend' },
        giant: { label: 'Giant' },
        humanoid: { label: 'Humanoid' },
        monstrosity: { label: 'Monstrosity' },
        ooze: { label: 'Ooze' },
        plant: { label: 'Plant' },
        undead: { label: 'Undead' },
    };

    /**
     * @param {Object} [saved={}] Saved plain data (see Character's constructor).
     */
    constructor(saved = {}) {
        super(saved);
        // A new NPC starts as Unknown
        this.npcType = saved.npcType || 'unknown';
    }

    /**
     * The creature type by its readable label ("Beast", not "beast").
     *
     * @returns {string}
     */
    get tagLabel() {
        const kind = Npc.TYPES[this.npcType];

        return kind === undefined ? 'Unknown' : kind.label;
    }

    /**
     * An NPC also needs a creature type.
     *
     * @returns {boolean}
     */
    get isComplete() {
        return super.isComplete && this.npcType.trim() !== '';
    }

    /**
     * @returns {Object} Character's saved data plus the creature type.
     */
    toFirestore() {
        return { ...super.toFirestore(), npcType: this.npcType };
    }
}