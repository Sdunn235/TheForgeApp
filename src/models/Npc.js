import Character from '@/models/Character.js';
import { fantasyPack } from '@/data/packs/fantasy.js';

/**
 * A non-player character. Adds a creature type (Beast, Undead...).
 */
export default class Npc extends Character {
    /**
     * The only place the string 'npc' is written. Everywhere else uses Npc.type.
     */
    static type = 'npc';

    static label = 'NPC';

    /**
     * The creature types an NPC can be, by id, in menu order. The forge's
     * dropdown and the roster's filter both read this. It starts as the
     * Fantasy pack's; inside a World, CharacterLibrary swaps in that
     * World's pack's types.
     */
    static TYPES = fantasyPack.npcTypes;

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