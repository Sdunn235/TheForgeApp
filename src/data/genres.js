// The genre presets a World can start from. Picking a genre fills in the
// World's terms; the Creator can still rename every one of them after
// (TermEditor). Custom starts with the fantasy words so nothing is blank.
//
// pack is the starter pack (data/starterPacks.js) a new World of this
// genre gets its Library from. Custom uses Fantasy's.

// The app's own word for each term, by key. The keys are what the code
// uses (world.term('spells')); the words are what the page shows. A World
// made before a key existed gets it from its genre (see World's constructor).
//
// health, mana and stamina keep their short name in brackets ("Mana (MP)"):
// world.termShort('mana') pulls out the MP for badges and bars.
//
// The six attribute keys are the attributes' ids (Stat.ATTRIBUTES), so a
// World can call Strength "Body" without the characters changing at all.
const fantasyTerms = {
    spells: 'Spells',
    schools: 'Schools',
    items: 'Items',
    feats: 'Feats',
    skills: 'Skills',
    categories: 'Categories',
    abilities: 'Abilities',
    effects: 'Effects',
    buffs: 'Buffs',
    debuffs: 'Debuffs',
    attributes: 'Attributes',
    health: 'Health (HP)',
    mana: 'Mana (MP)',
    stamina: 'Stamina (SP)',
    strength: 'Strength',
    dexterity: 'Dexterity',
    constitution: 'Constitution',
    intelligence: 'Intelligence',
    wisdom: 'Wisdom',
    charisma: 'Charisma',
};

// The terms grouped the way the World form shows them, with a heading each
export const termSections = [
    { title: 'Library', keys: ['spells', 'schools', 'items', 'feats', 'skills', 'categories', 'abilities', 'effects', 'buffs', 'debuffs'] },
    { title: 'Vitals', keys: ['health', 'mana', 'stamina'] },
    { title: 'Attributes', keys: ['attributes', 'strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'] },
];

export const genres = {
    fantasy: { id: 'fantasy', name: 'Fantasy', pack: 'fantasy', terms: fantasyTerms },
    cyberpunk: {
        id: 'cyberpunk',
        name: 'Cyberpunk',
        pack: 'cyberpunk',
        terms: {
            spells: 'Programs',
            schools: 'Program Types',
            items: 'Gear',
            feats: 'Perks',
            skills: 'Skills',
            categories: 'Skill Sets',
            abilities: 'Techniques',
            effects: 'Status effects',
            buffs: 'Boosts',
            debuffs: 'Glitches',
            attributes: 'Attributes',
            health: 'Health (HP)',
            mana: 'Bandwidth (BW)',
            stamina: 'Stamina (SP)',
            strength: 'Body',
            dexterity: 'Reflexes',
            constitution: 'Endurance',
            intelligence: 'Tech',
            wisdom: 'Intuition',
            charisma: 'Cool',
        },
    },
    postApocalyptic: {
        id: 'postApocalyptic',
        name: 'Post-Apocalyptic',
        pack: 'postApocalyptic',
        terms: {
            spells: 'Mutations',
            schools: 'Strains',
            items: 'Salvage',
            feats: 'Traits',
            skills: 'Skills',
            categories: 'Categories',
            abilities: 'Knacks',
            effects: 'Conditions',
            buffs: 'Boons',
            debuffs: 'Ailments',
            attributes: 'Attributes',
            health: 'Health (HP)',
            mana: 'Mutagen (MG)',
            stamina: 'Grit (GR)',
            strength: 'Might',
            dexterity: 'Agility',
            constitution: 'Toughness',
            intelligence: 'Smarts',
            wisdom: 'Instinct',
            charisma: 'Nerve',
        },
    },
    gothicHorror: {
        id: 'gothicHorror',
        name: 'Gothic Horror',
        pack: 'gothicHorror',
        terms: {
            spells: 'Rites',
            schools: 'Traditions',
            items: 'Equipment',
            feats: 'Gifts',
            skills: 'Skills',
            categories: 'Categories',
            abilities: 'Disciplines',
            effects: 'Afflictions',
            buffs: 'Blessings',
            debuffs: 'Curses',
            attributes: 'Attributes',
            health: 'Vitality (VT)',
            mana: 'Resolve (RS)',
            stamina: 'Stamina (SP)',
            strength: 'Strength',
            dexterity: 'Agility',
            constitution: 'Fortitude',
            intelligence: 'Intellect',
            wisdom: 'Insight',
            charisma: 'Presence',
        },
    },
    custom: { id: 'custom', name: 'Custom', pack: 'fantasy', terms: fantasyTerms },
};
