// "What you can forge" on the home page: one card per thing a World can
// shape. Every card goes to My Worlds with open (and kind) in the address,
// and My Worlds takes it the rest of the way: straight into the World if
// you have just one, or it asks which World first.
//
//   open: 'library'   New (kind) in a World you made, in the Entry
//                     Designer; the Library's tab in a World you play in
//   open: 'forge'     the World's Character Design
//   open: 'editWorld' Edit World, where the words are renamed (Creator only)
//
// The titles use the app's own words: the home page isn't inside a World.
export const forges = [
    {
        title: 'Characters',
        icon: 'bi bi-person-badge',
        description: 'Players and NPCs, built step by step.',
        open: 'forge',
    },
    {
        title: 'Words',
        icon: 'bi bi-fonts',
        description: 'Rename attributes, vitals, and every Library word.',
        open: 'editWorld',
    },
    {
        title: 'Spells',
        icon: 'bi bi-stars',
        description: 'Spells and the schools they belong to.',
        open: 'library',
        kind: 'spell',
    },
    {
        title: 'Skills',
        icon: 'bi bi-tools',
        description: 'Skills and the categories that hold them.',
        open: 'library',
        kind: 'skill',
    },
    {
        title: 'Abilities',
        icon: 'bi bi-unlock',
        description: 'What a skill unlocks once it grows.',
        open: 'library',
        kind: 'ability',
    },
    {
        title: 'Feats',
        icon: 'bi bi-award',
        description: 'Perks earned every few levels.',
        open: 'library',
        kind: 'feat',
    },
    {
        title: 'Items',
        icon: 'bi bi-backpack',
        description: 'Gear, and the slot each piece fits.',
        open: 'library',
        kind: 'item',
    },
    {
        title: 'Effects',
        icon: 'bi bi-magic',
        description: 'Buffs and debuffs, and how long they last.',
        open: 'library',
        kind: 'effect',
    },
];
