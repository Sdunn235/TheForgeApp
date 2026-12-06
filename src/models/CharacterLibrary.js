import Spell from '@/models/Spell.js';
import Skill from '@/models/Skill.js';
import Item from '@/models/Item.js';
import Feat from '@/models/Feat.js';
import Effect from '@/models/Effect.js';
import Npc from '@/models/Npc.js';
import World from '@/models/World.js';
import { starterPackFor } from '@/data/starterPacks.js';
import { starterEntries } from '@/data/starterLibrary.js';
import { flatAbilities } from '@/data/abilities.js';

/**
 * Which Library and which words the character classes read from. A
 * character keeps only ids; its names, levels, and slots are looked up in
 * Spell.library, Item.library, and the rest (see Entry), and its labels
 * (Strength, HP, Mana) in World.current. Those start as the Fantasy
 * starter pack and a plain Fantasy World. Inside a World, use() swaps in
 * that World's own Library and words, so a renamed spell shows renamed on
 * every character, the + menus offer that World's entries, and a Cyberpunk
 * World's Strength reads Body.
 */
export default class CharacterLibrary {
    /**
     * The character classes read from these entries and this World's
     * words from now on.
     *
     * The spell schools, skill categories and abilities are Library entries
     * too. A World made before they were (it has none) reads its starter
     * pack's instead, so its characters still work. Creature types always
     * come from the pack.
     *
     * @param {LibraryEntry[]} entries A World's Library (a Player's has no
     *                                 hidden entries in it).
     * @param {World}          world   The open World.
     */
    static use(entries, world) {
        const recordsOf = (kind) => entries
            .filter((entry) => entry.kind === kind)
            .map((entry) => entry.toCatalog());
        const pack = starterPackFor(world.pack);
        const schools = recordsOf('school');
        const categories = recordsOf('category');
        const abilities = recordsOf('ability');

        World.current = world;

        Spell.library = recordsOf('spell');
        Skill.library = recordsOf('skill');
        Item.library = recordsOf('item');
        Feat.library = recordsOf('feat');
        Effect.library = recordsOf('effect');

        // Each group holds the entries whose school (or category) is its id
        Spell.groups = (schools.length > 0 ? schools : pack.spells).map((school) => ({
            id: school.id,
            name: school.name,
            spells: Spell.library.filter((spell) => spell.school === school.id),
        }));

        Skill.groups = (categories.length > 0 ? categories : pack.skills).map((category) => ({
            id: category.id,
            name: category.name,
            skills: Skill.library.filter((skill) => skill.category === category.id),
        }));

        Skill.abilityLibrary = abilities.length > 0 ? abilities : flatAbilities(pack.abilities);
        Npc.TYPES = pack.npcTypes;
    }

    /**
     * Back to the Fantasy starter pack and words: for pages that aren't
     * inside a World.
     */
    static useStarter() {
        CharacterLibrary.use(starterEntries('fantasy'), new World());
    }
}
