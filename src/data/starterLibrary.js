import LibraryEntry from '@/models/LibraryEntry.js';
import { spellCatalog } from '@/data/spells.js';
import { itemCatalog } from '@/data/items.js';
import { featCatalog } from '@/data/feats.js';
import { skillCatalog } from '@/data/skills.js';
import { effectCatalog } from '@/data/effects.js';

/**
 * The starter library: everything in the app's own catalogs, as Library
 * entries a new World gets its own copy of. The catalogs are the template
 * and stay in code; each World's copy lives in Firestore, where its Creator
 * can change it.
 *
 * Each entry keeps its catalog id (arcaneWard), and that becomes its
 * document id, so a character that saved arcaneWard finds it again in the
 * World's Library. Ids must be different across all five catalogs.
 *
 * @returns {LibraryEntry[]}
 */
export function starterEntries() {
    const spells = spellCatalog.flatMap((school) => school.spells.map((spell) => new LibraryEntry({
        id: spell.id,
        kind: 'spell',
        name: spell.name,
        description: spell.description,
        details: { school: school.id, level: spell.level, cost: spell.cost },
    })));

    const items = itemCatalog.map((item) => new LibraryEntry({
        id: item.id,
        kind: 'item',
        name: item.name,
        description: item.description,
        details: { slot: item.slot },
    }));

    const feats = featCatalog.map((feat) => new LibraryEntry({
        id: feat.id,
        kind: 'feat',
        name: feat.name,
        description: feat.description,
        details: { featKind: feat.kind, summary: feat.summary },
    }));

    const skills = skillCatalog.flatMap((category) => category.skills.map((skill) => new LibraryEntry({
        id: skill.id,
        kind: 'skill',
        name: skill.name,
        description: skill.description,
        details: { category: category.id },
    })));

    const effects = effectCatalog.map((effect) => new LibraryEntry({
        id: effect.id,
        kind: 'effect',
        name: effect.name,
        description: effect.description,
        details: { effectKind: effect.kind, duration: effect.duration },
    }));

    return [...spells, ...items, ...feats, ...skills, ...effects];
}