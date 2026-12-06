import Spell from '@/models/Spell.js';
import Skill from '@/models/Skill.js';
import Item from '@/models/Item.js';
import Feat from '@/models/Feat.js';
import Effect from '@/models/Effect.js';
import { spellCatalog } from '@/data/spells.js';
import { skillCatalog } from '@/data/skills.js';
import { starterEntries } from '@/data/starterLibrary.js';

/**
 * Which Library the character classes read from. A character keeps only
 * ids; its names, levels, and slots are looked up in Spell.library,
 * Item.library, and the rest (see Entry). Those lists start as the starter
 * catalogs. Inside a World, use() swaps in that World's own Library, so a
 * renamed spell shows renamed on every character, and the + menus offer
 * that World's entries.
 *
 * Spell schools and skill categories stay the app's own (they are the
 * options in entryKinds); only what is IN each one comes from the World.
 */
export default class CharacterLibrary {
    /**
     * The character classes read from these entries from now on.
     *
     * @param {LibraryEntry[]} entries A World's Library (a Player's has no
     *                                 hidden entries in it).
     */
    static use(entries) {
        const recordsOf = (kind) => entries
            .filter((entry) => entry.kind === kind)
            .map((entry) => entry.toCatalog());

        Spell.library = recordsOf('spell');
        Spell.groups = spellCatalog.map((school) => ({
            id: school.id,
            name: school.name,
            spells: Spell.library.filter((spell) => spell.school === school.id),
        }));

        Skill.library = recordsOf('skill');
        Skill.groups = skillCatalog.map((category) => ({
            id: category.id,
            name: category.name,
            skills: Skill.library.filter((skill) => skill.category === category.id),
        }));

        Item.library = recordsOf('item');
        Feat.library = recordsOf('feat');
        Effect.library = recordsOf('effect');
    }

    /**
     * Back to the starter catalogs: for pages that aren't inside a World.
     */
    static useStarter() {
        CharacterLibrary.use(starterEntries());
    }
}