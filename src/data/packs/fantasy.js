import { spellCatalog } from '@/data/spells.js';
import { skillCatalog } from '@/data/skills.js';
import { itemCatalog } from '@/data/items.js';
import { featCatalog } from '@/data/feats.js';
import { effectCatalog } from '@/data/effects.js';
import { abilityCatalog } from '@/data/abilities.js';
import { sampleRoster } from '@/data/samples.js';

// The Fantasy starter pack: swords, spells and dragons. It was the app's
// first content, so its parts live in their own files (spells.js,
// skills.js...) and this file gathers them into the same shape every
// other pack has. See starterPacks.js for what each part is.
export const fantasyPack = {
    spells: spellCatalog,
    skills: skillCatalog,
    items: itemCatalog,
    feats: featCatalog,
    effects: effectCatalog,
    abilities: abilityCatalog,
    // The creature types an NPC can be, by id, in menu order (most are
    // D&D 5e placeholders)
    npcTypes: {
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
    },
    samples: sampleRoster,
};
