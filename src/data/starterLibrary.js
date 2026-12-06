import LibraryEntry from '@/models/LibraryEntry.js';
import { starterPackFor } from '@/data/starterPacks.js';
import { flatAbilities } from '@/data/abilities.js';

/**
 * The starter library: everything in one starter pack, as Library entries
 * a new World gets its own copy of. The packs are the template and stay in
 * code; each World's copy lives in Firestore, where its Creator can change
 * it.
 *
 * Each entry keeps its pack id (arcaneWard), and that becomes its document
 * id, so a character that saved arcaneWard finds it again in the World's
 * Library. Ids must be different across every kind in a pack, the schools,
 * categories and abilities too.
 *
 * Feats: a points feat's amount is how many ability points it gives.
 *
 * @param {string} [packId='fantasy'] Which starter pack (World.pack).
 * @returns {LibraryEntry[]}
 */
export function starterEntries(packId = 'fantasy') {
    const pack = starterPackFor(packId);

    const spells = pack.spells.flatMap((school) => school.spells.map((spell) => new LibraryEntry({
        id: spell.id,
        kind: 'spell',
        name: spell.name,
        description: spell.description,
        details: { school: school.id, level: spell.level, cost: spell.cost },
    })));

    const items = pack.items.map((item) => new LibraryEntry({
        id: item.id,
        kind: 'item',
        name: item.name,
        description: item.description,
        details: { slot: item.slot },
    }));

    const feats = pack.feats.map((feat) => new LibraryEntry({
        id: feat.id,
        kind: 'feat',
        name: feat.name,
        description: feat.description,
        details: { kind: feat.kind, amount: feat.amount ?? 2, summary: feat.summary },
    }));

    const skills = pack.skills.flatMap((category) => category.skills.map((skill) => new LibraryEntry({
        id: skill.id,
        kind: 'skill',
        name: skill.name,
        description: skill.description,
        details: { category: category.id },
    })));

    const effects = pack.effects.map((effect) => new LibraryEntry({
        id: effect.id,
        kind: 'effect',
        name: effect.name,
        description: effect.description,
        details: { kind: effect.kind, duration: effect.duration },
    }));

    const schools = pack.spells.map((school) => new LibraryEntry({
        id: school.id,
        kind: 'school',
        name: school.name,
        description: school.description || '',
    }));

    const categories = pack.skills.map((category) => new LibraryEntry({
        id: category.id,
        kind: 'category',
        name: category.name,
        description: category.description || '',
    }));

    const abilities = flatAbilities(pack.abilities).map(({ id, name, description, ...details }) => new LibraryEntry({
        id,
        kind: 'ability',
        name,
        description,
        details,
    }));

    return [...schools, ...spells, ...categories, ...skills, ...abilities, ...items, ...feats, ...effects];
}