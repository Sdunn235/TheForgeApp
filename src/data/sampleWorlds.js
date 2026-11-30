// Sample people, Worlds, and join requests, so the Worlds pages have
// something to show before Firebase is plugged in. Only WorldsApi reads
// this file. Nothing here is ever written to Firebase: these people have
// no logins and no users documents. After the merge, WorldsApi reads
// Firestore instead and this file can go.

// Shaped like the users collection in Firestore: the document id is the
// user id, and each holds displayName, email, and createdAt. The first is
// the real account (its email is left out because this repo is public).
// The rest are the seed roster's User IDs from data/samples.js, with ids
// that start with seed- so no one mistakes them for real accounts.
export const sampleUsers = {
    us38zlVRrCWPW2HvlFzuUXykIjh2: { displayName: 'Grimm Stark', email: '', createdAt: '2026-11-30T06:22:18Z' },
    'seed-number_one_stunner': { displayName: 'number_one_stunner', email: '', createdAt: '2026-11-01T00:00:00Z' },
    'seed-maddhatter1113': { displayName: 'maddhatter1113', email: '', createdAt: '2026-11-01T00:00:00Z' },
    'seed-xzoxzo': { displayName: 'xzoxzo', email: '', createdAt: '2026-11-01T00:00:00Z' },
    'seed-unborn': { displayName: 'unborn', email: '', createdAt: '2026-11-01T00:00:00Z' },
    'seed-hagrid': { displayName: 'hagrid', email: '', createdAt: '2026-11-01T00:00:00Z' },
};

// Plain data, the way Firestore hands it back. WorldsApi turns each one
// into a World. The Creator (ownerId) is never in memberIds.
export const sampleWorlds = [
    {
        id: 'ashen-realms',
        name: 'Ashen Realms',
        description: 'A land of old empires and ash storms. Magic is rare and costs health as well as mana.',
        genre: 'fantasy',
        ownerId: 'us38zlVRrCWPW2HvlFzuUXykIjh2',
        memberIds: ['seed-maddhatter1113', 'seed-number_one_stunner', 'seed-xzoxzo'],
    },
    {
        id: 'neon-sprawl',
        name: 'Neon Sprawl',
        description: 'A rain-soaked city where crews hack, hustle, and fight for the corporations or against them.',
        genre: 'cyberpunk',
        ownerId: 'us38zlVRrCWPW2HvlFzuUXykIjh2',
        memberIds: ['seed-unborn'],
    },
    {
        id: 'iron-coast',
        name: 'Iron Coast',
        description: 'Pirate kings, drowned temples, and a navy that wants them all hanged.',
        genre: 'fantasy',
        ownerId: 'seed-maddhatter1113',
        memberIds: ['us38zlVRrCWPW2HvlFzuUXykIjh2', 'seed-hagrid'],
    },
    {
        id: 'star-drift',
        name: 'Star Drift',
        description: 'A slow freighter between dead stars, and a crew with secrets.',
        genre: 'custom',
        terms: { spells: 'Psionics', items: 'Cargo', mana: 'Focus (FP)' },
        ownerId: 'seed-unborn',
        memberIds: ['us38zlVRrCWPW2HvlFzuUXykIjh2'],
    },
    {
        id: 'hollow-moon',
        name: 'Hollow Moon',
        description: 'A village under a moon that is slowly going out.',
        genre: 'fantasy',
        ownerId: 'seed-hagrid',
        memberIds: ['seed-xzoxzo'],
    },
];

// Join requests by World id. status is pending until the Creator answers.
// sentAt is an ISO date, so sorting the text sorts by time.
export const sampleRequests = {
    'ashen-realms': [
        { uid: 'seed-hagrid', status: 'pending', sentAt: '2026-11-28T18:00:00Z' },
        { uid: 'seed-unborn', status: 'pending', sentAt: '2026-11-29T20:30:00Z' },
    ],
    'hollow-moon': [
        { uid: 'us38zlVRrCWPW2HvlFzuUXykIjh2', status: 'pending', sentAt: '2026-11-29T21:15:00Z' },
    ],
};
