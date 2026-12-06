import Spell from '@/models/Spell.js';
import Skill from '@/models/Skill.js';
import Item from '@/models/Item.js';
import Feat from '@/models/Feat.js';
import Stat from '@/models/Stat.js';
import World from '@/models/World.js';

// The eight kinds of Library entry, and the extra fields each one has on
// top of a name, a description, and the hidden switch. The Entry Designer
// builds its form from these fields and the Library builds its table
// columns from them, so one form and one table serve every kind.
//
// termKey is the World term that names the kind (world.term('spells')),
// so a Cyberpunk World's tab says Programs.
//
// A field is { id, label, type, default } plus:
//   type 'select': options [{ id, label }]
//   type 'number': min, max
//   type 'text':   nothing more
//   showIf (any type, optional): a function given the entry's details;
//                  the field only counts when it says true (a feat's
//                  Points only matter for a points feat)
//
// A field's id is the name the character classes read it by (a spell's
// level, a feat's kind), so LibraryEntry.toCatalog() can lay the details
// flat and hand them straight to Spell, Feat, and the rest. A feat's kind
// (points or special) lives in entry.details.kind; entry.kind is which of
// the eight kinds the entry is (feat).
//
// holds says what a group is made of: a school holds the spells whose
// school is its id. The Library won't delete a school, category, or skill
// while something is still in it (LibraryEntry.usedBy).
//
// Labels and menus that name the World's own things are getters (get
// label(), get options()): they are worked out each time they are read,
// from the open World (World.current) and its groups, so a Cyberpunk
// World's Spell form asks for a Program Type, not a School.
export const entryKinds = {
    spell: {
        id: 'spell',
        termKey: 'spells',
        fields: [
            {
                id: 'school',
                get label() {
                    return World.current.termOne('schools');
                },
                type: 'select',
                get options() {
                    return Spell.groups.map((school) => ({ id: school.id, label: school.name }));
                },
                get default() {
                    return Spell.groups.length === 0 ? '' : Spell.groups[0].id;
                },
            },
            { id: 'level', label: 'Level', type: 'number', min: 0, max: 9, default: 1 },
            {
                id: 'cost',
                get label() {
                    return World.current.termShort('mana') + ' cost';
                },
                type: 'number',
                min: 0,
                max: 100,
                default: 5,
            },
        ],
    },
    school: {
        id: 'school',
        termKey: 'schools',
        holds: { kind: 'spell', field: 'school' },
        fields: [],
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
                id: 'kind',
                label: 'Kind',
                type: 'select',
                get options() {
                    return Object.entries(Feat.KINDS).map(([id, kind]) => ({ id, label: kind.label }));
                },
                default: 'special',
            },
            {
                id: 'amount',
                label: 'Points',
                type: 'number',
                min: 1,
                max: 10,
                default: 2,
                showIf: (details) => details.kind === 'points',
            },
            { id: 'summary', label: 'Short line', type: 'text', default: '' },
        ],
    },
    skill: {
        id: 'skill',
        termKey: 'skills',
        holds: { kind: 'ability', field: 'skill' },
        fields: [
            {
                id: 'category',
                get label() {
                    return World.current.termOne('categories');
                },
                type: 'select',
                get options() {
                    return Skill.groups.map((category) => ({ id: category.id, label: category.name }));
                },
                get default() {
                    return Skill.groups.length === 0 ? '' : Skill.groups[0].id;
                },
            },
        ],
    },
    category: {
        id: 'category',
        termKey: 'categories',
        holds: { kind: 'skill', field: 'category' },
        fields: [],
    },
    // An ability unlocks when its skill reaches skillPoints, and only if
    // the character also has the attribute (if one is picked) and the level.
    ability: {
        id: 'ability',
        termKey: 'abilities',
        fields: [
            {
                id: 'skill',
                get label() {
                    return World.current.termOne('skills');
                },
                type: 'select',
                get options() {
                    return Skill.library.map((skill) => ({ id: skill.id, label: skill.name }));
                },
                get default() {
                    return Skill.library.length === 0 ? '' : Skill.library[0].id;
                },
            },
            { id: 'skillPoints', label: 'Unlocks at', type: 'number', min: Skill.RANGE.min, max: Skill.RANGE.max, default: 25 },
            {
                id: 'stat',
                get label() {
                    return 'Needs ' + World.current.termOne('attributes').toLowerCase();
                },
                type: 'select',
                get options() {
                    const none = { id: '', label: 'None' };

                    return [none, ...Object.keys(Stat.ATTRIBUTES).map((id) => ({ id, label: World.current.term(id) }))];
                },
                default: '',
            },
            {
                id: 'statValue',
                label: 'At least',
                type: 'number',
                min: Stat.RANGE.min,
                max: Stat.RANGE.max,
                default: 10,
                showIf: (details) => details.stat !== '',
            },
            { id: 'level', label: 'Level', type: 'number', min: 1, max: 50, default: 1 },
        ],
    },
    effect: {
        id: 'effect',
        termKey: 'effects',
        fields: [
            {
                id: 'kind',
                label: 'Kind',
                type: 'select',
                get options() {
                    return [
                        { id: 'buff', label: World.current.termOne('buffs') },
                        { id: 'debuff', label: World.current.termOne('debuffs') },
                    ];
                },
                default: 'buff',
            },
            { id: 'duration', label: 'Duration', type: 'text', default: '10m' },
        ],
    },
};

// The Library's tabs, in order: each group sits after what it holds
export const entryKindOrder = ['spell', 'school', 'skill', 'category', 'ability', 'feat', 'item', 'effect'];
