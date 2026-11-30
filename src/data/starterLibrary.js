import { spellCatalog } from '@/data/spells.js';
import { itemCatalog } from '@/data/items.js';
import { featCatalog } from '@/data/feats.js';
import { skillCatalog } from '@/data/skills.js';
import { effectCatalog } from '@/data/effects.js';

/**
 * The starter library: everything in the app's own catalogs, as Library
 * entries a World can begin with, so a new World doesn't start with bare
 * shelves. Built from the catalogs, so a spell added there shows up here
 * too. Plain data with no ids: the Library hands those out.
 *
 * @returns {Object[]} [{ kind, name, description, hidden, details }]
 */
export function starterEntries() {
    const spells = spellCatalog.flatMap((school) => school.spells.map((spell) => ({
        kind: 'spell',
        name: spell.name,
        description: spell.description,
        hidden: false,
        details: { school: school.id, level: spell.level, cost: spell.cost },
    })));

    const items = itemCatalog.map((item) => ({
        kind: 'item',
        name: item.name,
        description: item.description,
        hidden: false,
        details: { slot: item.slot },
    }));

    const feats = featCatalog.map((feat) => ({
        kind: 'feat',
        name: feat.name,
        description: feat.description,
        hidden: false,
        details: { featKind: feat.kind, summary: feat.summary },
    }));

    const skills = skillCatalog.flatMap((category) => category.skills.map((skill) => ({
        kind: 'skill',
        name: skill.name,
        description: skill.description,
        hidden: false,
        details: { category: category.id },
    })));

    const effects = effectCatalog.map((effect) => ({
        kind: 'effect',
        name: effect.name,
        description: effect.description,
        hidden: false,
        details: { effectKind: effect.kind, duration: effect.duration },
    }));

    return [...spells, ...items, ...feats, ...skills, ...effects];
}
