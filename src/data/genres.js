// The genre presets a World can start from. Picking a genre fills in the
// World's terms; the Creator can still rename every one of them after
// (TermEditor). Custom starts with the fantasy words so nothing is blank.

// The app's own word for each term, by key. The keys are what the code
// uses (world.term('spells')); the words are what the page shows.
const fantasyTerms = {
    spells: 'Spells',
    items: 'Items',
    feats: 'Feats',
    skills: 'Skills',
    effects: 'Effects',
    mana: 'Mana (MP)',
};

export const genres = {
    fantasy: { id: 'fantasy', name: 'Fantasy', terms: fantasyTerms },
    cyberpunk: {
        id: 'cyberpunk',
        name: 'Cyberpunk',
        terms: {
            spells: 'Programs',
            items: 'Gear',
            feats: 'Perks',
            skills: 'Skills',
            effects: 'Status effects',
            mana: 'Bandwidth (BW)',
        },
    },
    custom: { id: 'custom', name: 'Custom', terms: fantasyTerms },
};