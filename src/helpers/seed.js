import { starterPackFor } from '@/data/starterPacks.js';
import Stat from '@/models/Stat.js';
import Skill from '@/models/Skill.js';
import Feat from '@/models/Feat.js';
import Item from '@/models/Item.js';
import { findById } from '@/helpers/lists.js';
import CharacterFactory from '@/models/CharacterFactory.js';

// The sample characters. Each spec in a starter pack's samples is written
// as the little that makes it different; buildSampleCharacter turns it
// into a full Player or Npc using the models' own methods (addCategory,
// addSpell, addItem...), the same ones the forge uses. So a sample can
// never be built differently from a character made by hand.
//
// Everything is looked up in the Library in use (Skill.groups,
// Feat.library...), so call CharacterLibrary.use() for the World first.
// Anything the World's Creator has deleted is skipped, never invented.
// The Roster's "Add the sample characters" button is what calls these.

/**
 * Every stat at the bottom of the range, unless the spec gives a value.
 *
 * @param {Object} wanted e.g. { strength: 16 }
 * @returns {Object[]} Saved-style stats, { id, value }, for the Character constructor.
 */
function buildStats(wanted) {
    return Object.keys(Stat.ATTRIBUTES).map((id) => ({
        id: id,
        value: wanted[id] ?? Stat.RANGE.min,
    }));
}

/**
 * One spec → one full character. Not yet in a roster: its id is null.
 *
 * @param {Object} spec One entry of a starter pack's samples.
 * @returns {Character} A Player or an Npc.
 */
export function buildSampleCharacter(spec) {
    // Type, name, the type's own field, level and stats; the factory picks
    // Player or Npc from type, and the constructor fills in the rest
    // (empty lists, full vitals, the feat allowance for that level)
    const character = CharacterFactory.create({
        type: spec.type,
        name: spec.name,
        npcType: spec.npcType,
        vitals: { level: spec.level },
        stats: buildStats(spec.stats || {}),
    });

    character.fillVitals();

    // { gathering: { mining: 62 } } → the Gathering category holding Mining at 62
    for (const categoryId of Object.keys(spec.skills || {})) {
        const source = findById(Skill.groups, categoryId);

        if (source === undefined) {
            continue;
        }

        character.addCategory(source);
        const category = character.skillCategories.find(categoryId);

        for (const skillId of Object.keys(spec.skills[categoryId])) {
            const found = findById(source.skills, skillId);

            if (found !== undefined) {
                character.addSkill(category, found, spec.skills[categoryId][skillId]);
            }
        }
    }

    character.learnedAbilities = (spec.abilities || []).slice();

    // Sample feats fill the earned slots first, the same as the forge
    for (const featId of spec.feats || []) {
        const found = findById(Feat.library, featId);

        if (found !== undefined) {
            character.addFeat(found);
        }
    }

    // Each school holds only the spells this character carries
    for (const school of character.spellSchools) {
        const ids = (spec.spells || {})[school.id] || [];

        for (const spell of character.availableSpells(school)) {
            if (ids.includes(spell.id)) {
                character.addSpell(school, spell);
            }
        }
    }

    character.learnedSpells = (spec.learned || []).slice();

    // { healthPotion: 3 } → three Health Potions in the bag
    for (const itemId of Object.keys(spec.items || {})) {
        const found = findById(Item.library, itemId);

        if (found !== undefined) {
            character.addItem(found, spec.items[itemId]);
        }
    }

    // Whatever the spec has equipped in each slot
    for (const slot of character.inventory.gearSlots) {
        slot.equipped = (spec.gear || {})[slot.id] || '';
    }

    return character;
}

/**
 * Every sample character in a starter pack, not saved anywhere (each id
 * is null).
 *
 * @param {string} packId The World's pack (World.pack).
 * @returns {Character[]}
 */
export function buildSampleCharacters(packId) {
    return starterPackFor(packId).samples.map((spec) => buildSampleCharacter(spec));
}
