import { fantasyPack } from '@/data/packs/fantasy.js';
import { cyberpunkPack } from '@/data/packs/cyberpunk.js';
import { postApocalypticPack } from '@/data/packs/postApocalyptic.js';
import { gothicHorrorPack } from '@/data/packs/gothicHorror.js';

// Every starter pack, by id. A pack is everything a new World of one
// genre starts with, in the same shape for every genre:
//
//   spells     the spell groups (schools), each holding its spells
//   skills     the skill categories, each holding its skills
//   items      everything there is to pick up
//   feats      the feats a character can take
//   effects    the buffs and debuffs
//   abilities  what each skill unlocks as it grows
//   npcTypes   the creature types an NPC can be ("unknown" first)
//   samples    sample characters, for the Roster's "Add the sample
//              characters" button (helpers/seed.js builds them)
//
// Everything but the creature types and samples becomes the World's own
// Library in Firestore (starterLibrary.js), groups and abilities included.
// The creature types stay here in code, and a World reads them by its
// pack id (World.pack).
export const starterPacks = {
    fantasy: fantasyPack,
    cyberpunk: cyberpunkPack,
    postApocalyptic: postApocalypticPack,
    gothicHorror: gothicHorrorPack,
};

/**
 * @param {string} packId A World's pack.
 * @returns {Object} That pack, or Fantasy's for an unknown id.
 */
export function starterPackFor(packId) {
    return starterPacks[packId] || starterPacks.fantasy;
}
