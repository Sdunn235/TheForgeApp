import { spellCatalog } from '@/data/spells.js';
import { skillCatalog } from '@/data/skills.js';
import Item from '@/models/Item.js';
import Feat from '@/models/Feat.js';

// The five kinds of Library entry, and the extra fields each one has on
// top of a name, a description, and the hidden switch. The Entry Designer
// builds its form from these fields and the Library builds its table
// columns from them, so one form and one table serve all five kinds.
//
// termKey is the World term that names the kind (world.term('spells')),
// so a Cyberpunk World's tab says Programs.
//
// A field is { id, label, type, default } plus:
//   type 'select': options [{ id, label }]
//   type 'number': min, max
//   type 'text':   nothing more
export const entryKinds = {
    spell: {
        id: 'spell',
        termKey: 'spells',
        fields: [
            {
                id: 'school',
                label: 'School',
                type: 'select',
                options: spellCatalog.map((school) => ({ id: school.id, label: school.name })),
                default: spellCatalog[0].id,
            },
            { id: 'level', label: 'Level', type: 'number', min: 0, max: 9, default: 1 },
            { id: 'cost', label: 'Cost', type: 'number', min: 0, max: 100, default: 5 },
        ],
    },
    item: {
        id: 'item',
        termKey: 'items',
        fields: [
            {
                id: 'slot',
                label: 'Slot',
                type: 'select',
                options: Object.entries(Item.SLOTS).map(([id, slot]) => ({ id, label: slot.label })),
                default: 'hand',
            },
        ],
    },
    feat: {
        id: 'feat',
        termKey: 'feats',
        fields: [
            {
                id: 'featKind',
                label: 'Kind',
                type: 'select',
                options: Object.entries(Feat.KINDS).map(([id, kind]) => ({ id, label: kind.label })),
                default: 'special',
            },
            { id: 'summary', label: 'Short line', type: 'text', default: '' },
        ],
    },
    skill: {
        id: 'skill',
        termKey: 'skills',
        fields: [
            {
                id: 'category',
                label: 'Category',
                type: 'select',
                options: skillCatalog.map((category) => ({ id: category.id, label: category.name })),
                default: skillCatalog[0].id,
            },
        ],
    },
    effect: {
        id: 'effect',
        termKey: 'effects',
        fields: [
            {
                id: 'effectKind',
                label: 'Kind',
                type: 'select',
                options: [{ id: 'buff', label: 'Buff' }, { id: 'debuff', label: 'Debuff' }],
                default: 'buff',
            },
            { id: 'duration', label: 'Duration', type: 'text', default: '10m' },
        ],
    },
};

// The Library's tabs, in order
export const entryKindOrder = ['spell', 'item', 'feat', 'skill', 'effect'];
