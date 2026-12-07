// The Fantasy starter pack: swords, spells and dragons. It was the app's
// first content, written before there were packs, and it has the same
// shape every other pack has. See starterPacks.js for what each part is.

// Every spell the world offers, grouped by school.
const spells = [
    {
        id: 'abjuration', name: 'Abjuration', spells: [
            { id: 'arcaneWard', name: 'Arcane Ward', level: 1, cost: 10, description: 'Surround yourself with a shimmering barrier that absorbs damage.' },
            { id: 'dispelMagic', name: 'Dispel Magic', level: 3, cost: 25, description: 'End a magical effect on a creature or object.' },
            { id: 'shield', name: 'Shield', level: 1, cost: 5, description: 'A sudden barrier turns aside one incoming attack.' },
            { id: 'counterspell', name: 'Counterspell', level: 3, cost: 25, description: 'Interrupt another caster mid-incantation.' },
            { id: 'banishment', name: 'Banishment', level: 4, cost: 40, description: 'Send a creature to another plane for a time.' },
        ]
    },
    {
        id: 'conjuration', name: 'Conjuration', spells: [
            { id: 'summonFamiliar', name: 'Summon Familiar', level: 1, cost: 10, description: 'Call a small spirit animal to scout and assist you.' },
            { id: 'mistyStep', name: 'Misty Step', level: 2, cost: 15, description: 'Teleport a short distance in a puff of silver mist.' },
            { id: 'web', name: 'Web', level: 2, cost: 20, description: 'Fill an area with thick, clinging strands.' },
            { id: 'cloudkill', name: 'Cloudkill', level: 5, cost: 50, description: 'A rolling fog of poison that drifts forward.' },
            { id: 'teleport', name: 'Teleport', level: 5, cost: 55, description: 'Cross a great distance in a single step.' },
        ]
    },
    {
        id: 'divination', name: 'Divination', spells: [
            { id: 'detectMagic', name: 'Detect Magic', level: 1, cost: 5, description: 'Sense the presence of magic nearby.' },
            { id: 'clairvoyance', name: 'Clairvoyance', level: 3, cost: 30, description: 'See and hear a distant place you have visited before.' },
            { id: 'identify', name: 'Identify', level: 1, cost: 10, description: 'Learn what an object is and what it does.' },
            { id: 'locateObject', name: 'Locate Object', level: 2, cost: 20, description: 'Sense the direction of something you know well.' },
            { id: 'trueSeeing', name: 'True Seeing', level: 4, cost: 40, description: 'See through illusion, invisibility and disguise.' },
        ]
    },
    {
        id: 'enchantment', name: 'Enchantment', spells: [
            { id: 'charmPerson', name: 'Charm Person', level: 1, cost: 10, description: 'Make a humanoid treat you as a friendly acquaintance.' },
            { id: 'holdPerson', name: 'Hold Person', level: 2, cost: 20, description: 'Freeze a humanoid in place for a short time.' },
            { id: 'sleep', name: 'Sleep', level: 1, cost: 10, description: 'Send the weakest nearby creatures into slumber.' },
            { id: 'suggestion', name: 'Suggestion', level: 2, cost: 20, description: 'Plant a reasonable-sounding course of action.' },
            { id: 'confusion', name: 'Confusion', level: 4, cost: 40, description: 'Targets act at random for a short while.' },
        ]
    },
    {
        id: 'evocation', name: 'Evocation', spells: [
            { id: 'magicMissile', name: 'Magic Missile', level: 1, cost: 10, description: 'Three glowing darts that never miss their target.' },
            { id: 'fireball', name: 'Fireball', level: 3, cost: 30, description: 'A burst of flame that engulfs everything in the blast.' },
            { id: 'lightningBolt', name: 'Lightning Bolt', level: 3, cost: 30, description: 'A line of arcing lightning through everything in its path.' },
            { id: 'iceStorm', name: 'Ice Storm', level: 4, cost: 40, description: 'Hail and freezing rain batter an area.' },
            { id: 'coneOfCold', name: 'Cone of Cold', level: 5, cost: 50, description: 'A widening blast of killing cold.' },
        ]
    },
    {
        id: 'illusion', name: 'Illusion', spells: [
            { id: 'minorIllusion', name: 'Minor Illusion', level: 0, cost: 5, description: 'Create a small sound or image to fool onlookers.' },
            { id: 'invisibility', name: 'Invisibility', level: 2, cost: 20, description: 'Turn a creature invisible until it attacks.' },
            { id: 'disguiseSelf', name: 'Disguise Self', level: 1, cost: 10, description: 'Change how you appear to everyone watching.' },
            { id: 'mirrorImage', name: 'Mirror Image', level: 2, cost: 20, description: 'Duplicates of you confuse incoming attacks.' },
            { id: 'phantasmalForce', name: 'Phantasmal Force', level: 2, cost: 20, description: 'One creature believes an illusion completely.' },
        ]
    },
    {
        id: 'necromancy', name: 'Necromancy', spells: [
            { id: 'chillTouch', name: 'Chill Touch', level: 0, cost: 5, description: 'A ghostly hand that drains life and stops healing.' },
            { id: 'animateDead', name: 'Animate Dead', level: 3, cost: 35, description: 'Raise a skeleton or zombie to serve you.' },
            { id: 'falseLife', name: 'False Life', level: 1, cost: 10, description: 'Borrow vitality you do not have.' },
            { id: 'vampiricTouch', name: 'Vampiric Touch', level: 3, cost: 30, description: 'Damage dealt returns to you as health.' },
            { id: 'blight', name: 'Blight', level: 4, cost: 40, description: 'Draw the life out of a living thing.' },
        ]
    },
    {
        id: 'transmutation', name: 'Transmutation', spells: [
            { id: 'featherFall', name: 'Feather Fall', level: 1, cost: 5, description: 'Slow the fall of up to five creatures.' },
            { id: 'haste', name: 'Haste', level: 3, cost: 30, description: "Double a creature's speed and grant an extra action." },
            { id: 'enlargeReduce', name: 'Enlarge/Reduce', level: 2, cost: 20, description: 'Grow or shrink a creature or object.' },
            { id: 'stoneskin', name: 'Stoneskin', level: 4, cost: 40, description: 'Flesh hardens against blades and blunt force.' },
            { id: 'polymorph', name: 'Polymorph', level: 4, cost: 45, description: 'Change a creature into another shape entirely.' },
        ]
    },
];

// Every skill, grouped by category. A character's skill is one of these
// plus its own score.
const skills = [
    {
        id: 'gathering',
        name: 'Gathering Skills',
        skills: [
            { id: 'mining', name: 'Mining', description: 'The skill of extracting minerals from the earth.' },
            { id: 'foraging', name: 'Foraging', description: 'The skill of gathering food from the natural environment.' },
            { id: 'lumberjacking', name: 'Lumberjacking', description: 'The skill of cutting down trees and processing the wood.' },
            { id: 'fishing', name: 'Fishing', description: 'Working line and net for what swims below.' },
            { id: 'herbalism', name: 'Herbalism', description: 'Finding and preparing useful plants.' },
            { id: 'skinning', name: 'Skinning', description: 'Taking hide and sinew from a carcass cleanly.' },
        ],
    },
    {
        id: 'oneHandedWeapons',
        name: 'One-Handed Weapons',
        skills: [
            { id: 'swordCombat', name: 'Sword', description: 'Balanced blades for quick cuts and thrusts.' },
            { id: 'axeCombat', name: 'Axe', description: 'Heavy chopping blows that bite through shields.' },
            { id: 'maceCombat', name: 'Mace', description: 'Blunt strikes that crush through armor.' },
            { id: 'daggerCombat', name: 'Dagger', description: 'Fast, close-range stabs and precise strikes.' },
            { id: 'rapierCombat', name: 'Rapier', description: 'Point-first duelling at arm\'s length.' },
            { id: 'clubCombat', name: 'Club', description: 'Whatever is heavy and close to hand.' },
        ],
    },
    {
        id: 'mediumArmor',
        name: 'Medium Armor',
        skills: [
            { id: 'chainmail', name: 'Chainmail', description: 'Linked rings that turn aside slashing blows.' },
            { id: 'scaleMail', name: 'Scale Mail', description: 'Overlapping plates that spread out an impact.' },
            { id: 'brigandine', name: 'Brigandine', description: 'Riveted plates in cloth for quiet movement.' },
            { id: 'lamellar', name: 'Lamellar', description: 'Laced plates that flex with the body.' },
        ],
    },
    {
        id: 'twoHandedWeapons',
        name: 'Two-Handed Weapons',
        skills: [
            { id: 'greatswordCombat', name: 'Greatsword', description: 'Long reach and weight behind every swing.' },
            { id: 'battleaxeCombat', name: 'Battleaxe', description: 'Two hands behind a splitting edge.' },
            { id: 'warhammerCombat', name: 'Warhammer', description: 'Armor-breaking force at close range.' },
            { id: 'halberdCombat', name: 'Halberd', description: 'Reach, hook and point on one shaft.' },
        ],
    },
    {
        id: 'rangedWeapons',
        name: 'Ranged Weapons',
        skills: [
            { id: 'bowCombat', name: 'Bow', description: 'Drawn and loosed at distance.' },
            { id: 'crossbowCombat', name: 'Crossbow', description: 'Slow to load, hard to stop.' },
            { id: 'slingCombat', name: 'Sling', description: 'Stones at speed, ammunition anywhere.' },
            { id: 'throwingCombat', name: 'Throwing', description: 'Knives, axes and whatever else flies true.' },
        ],
    },
    {
        id: 'lightArmor',
        name: 'Light Armor',
        skills: [
            { id: 'padded', name: 'Padded', description: 'Quilted cloth that blunts a blow.' },
            { id: 'leather', name: 'Leather', description: 'Hardened hide, quiet and quick.' },
            { id: 'studdedLeather', name: 'Studded Leather', description: 'Rivets across leather for the edge that matters.' },
        ],
    },
    {
        id: 'heavyArmor',
        name: 'Heavy Armor',
        skills: [
            { id: 'bandedMail', name: 'Banded Mail', description: 'Horizontal bands over a mail backing.' },
            { id: 'halfPlate', name: 'Half Plate', description: 'Plate where it counts, mail elsewhere.' },
            { id: 'fullPlate', name: 'Full Plate', description: 'Fitted steel from head to foot.' },
        ],
    },
    {
        id: 'crafting',
        name: 'Crafting',
        skills: [
            { id: 'blacksmithing', name: 'Blacksmithing', description: 'Heat, hammer and anvil.' },
            { id: 'leatherworking', name: 'Leatherworking', description: 'Curing hide into something that lasts.' },
            { id: 'alchemy', name: 'Alchemy', description: 'Drawing effects out of reagents.' },
            { id: 'cooking', name: 'Cooking', description: 'Turning raw supplies into something worth eating.' },
        ],
    },
    {
        id: 'magic',
        name: 'Magic',
        skills: [
            { id: 'abjurationCasting', name: 'Abjuration', description: 'Wards, barriers and dispelling.' },
            { id: 'conjurationCasting', name: 'Conjuration', description: 'Calling things from elsewhere.' },
            { id: 'evocationCasting', name: 'Evocation', description: 'Raw energy shaped and thrown.' },
            { id: 'illusionCasting', name: 'Illusion', description: 'What the senses can be made to believe.' },
            { id: 'necromancyCasting', name: 'Necromancy', description: 'The line between living and not.' },
        ],
    },
];

// Everything there is to pick up, and the slot each one fits.
const items = [
    { id: 'ironHelm', name: 'Iron Helm', slot: 'head', description: '+5 defense. A sturdy helm of hammered iron.' },
    { id: 'leatherHood', name: 'Leather Hood', slot: 'head', description: '+2 defense. Quiet, and no weight to speak of.' },
    { id: 'chainShirt', name: 'Chain Shirt', slot: 'body', description: '+5 defense. Iron rings that turn a blade aside.' },
    { id: 'leatherJerkin', name: 'Leather Jerkin', slot: 'body', description: '+3 defense. Boiled leather, quiet when you move.' },
    { id: 'shortSword', name: 'Short Sword', slot: 'hand', description: '+4 slashing damage. Light and quick to swing.' },
    { id: 'handAxe', name: 'Hand Axe', slot: 'hand', description: '+5 chopping damage. Heavy through the swing.' },
    { id: 'dagger', name: 'Dagger', slot: 'hand', description: '+3 piercing damage. Fast, and easy to keep hidden.' },
    { id: 'woodenShield', name: 'Wooden Shield', slot: 'hand', description: '+3 defense. 20% chance to block an attack.' },
    { id: 'chainmailLeggings', name: 'Chainmail Leggings', slot: 'legs', description: '+4 defense. Extra protection against slashing attacks.' },
    { id: 'leatherPants', name: 'Leather Pants', slot: 'legs', description: '+2 defense. Little to carry and quiet to move in.' },
    { id: 'ringOfVigor', name: 'Ring of Vigor', slot: 'accessory', description: '+10 max health while worn.' },
    { id: 'amuletOfWarding', name: 'Amulet of Warding', slot: 'accessory', description: 'Reduces magic damage taken by 10%.' },
    { id: 'luckyCharm', name: 'Lucky Charm', slot: 'accessory', description: 'A small push toward rarer finds.' },
    { id: 'healthPotion', name: 'Health Potion', slot: 'consumable', description: 'Restores 50 health when used.' },
    { id: 'manaPotion', name: 'Mana Potion', slot: 'consumable', description: 'Restores 40 mana when used.' },
    { id: 'antidote', name: 'Antidote', slot: 'consumable', description: 'Cures poison.' },
    { id: 'torch', name: 'Torch', slot: 'consumable', description: 'An hour of light against the dark.' },
    { id: 'rope', name: 'Rope', slot: 'consumable', description: 'Fifty feet of sturdy hemp.' },
    { id: 'bread', name: 'Bread', slot: 'consumable', description: 'Restores a little health over time.' },
];

// Every feat the world offers. summary is the short line the add
// menu shows; description is the full text on the row's tooltip.
const feats = [
    { id: 'abilityPoints2', name: '+2 Ability Points', kind: 'points', summary: 'two extra ability points', description: 'Two extra ability points to spend.' },
    { id: 'toughness', name: 'Toughness', kind: 'special', summary: '+10 max HP', description: '+10 max HP. Hardy against everything.' },
    { id: 'ironWill', name: 'Iron Will', kind: 'special', summary: 'resist fear and charm', description: 'Resist fear and charm effects.' },
    { id: 'quickDraw', name: 'Quick Draw', kind: 'special', summary: 'act first in a fight', description: 'Act before anyone else when a fight begins.' },
    { id: 'arcaneGift', name: 'Arcane Gift', kind: 'special', summary: '+15 max MP', description: '+15 max MP. A knack for the arcane.' },
    { id: 'sureFooted', name: 'Sure-Footed', kind: 'special', summary: 'ignore rough terrain', description: 'Rough terrain costs you no extra movement.' },
];

// The buffs and debuffs, and how long each one lasts.
const effects = [
    { id: 'blessed', name: 'Blessed', kind: 'buff', duration: '10m', description: '+2 to all saving throws.' },
    { id: 'hearty', name: 'Hearty', kind: 'buff', duration: '30m', description: '+5 max HP while active.' },
    { id: 'swift', name: 'Swift', kind: 'buff', duration: '10m', description: '+10 movement while active.' },
    { id: 'focused', name: 'Focused', kind: 'buff', duration: '15m', description: '+2 to spell accuracy.' },
    { id: 'poisoned', name: 'Poisoned', kind: 'debuff', duration: '2m', description: 'Lose 1 HP every 6 seconds.' },
    { id: 'slowed', name: 'Slowed', kind: 'debuff', duration: '1m', description: 'Movement halved.' },
    { id: 'weakened', name: 'Weakened', kind: 'debuff', duration: '5m', description: '-2 to Strength checks.' },
    { id: 'cursed', name: 'Cursed', kind: 'debuff', duration: '30m', description: 'All saving throws at -2.' },
];

// What each skill unlocks, written under its skill. requires gates
// learning it: any of skill / stat / level, all optional
// (flatAbilities in starterPacks.js lays them flat for the Library).
const abilities = [
    {
        skillId: 'mining',
        abilities: [
            { id: 'richVeins', name: 'Rich Veins', description: 'Pull 25% more ore from every mining node.', requires: { skill: 25 } },
            { id: 'steadyPick', name: 'Steady Pick', description: 'Your pickaxe loses durability half as fast.', requires: { skill: 50, stat: { id: 'constitution', value: 8 } } },
        ],
    },
    {
        skillId: 'foraging',
        abilities: [
            { id: 'keenEye', name: 'Keen Eye', description: 'Spot rare herbs and mushrooms more often.', requires: { skill: 25, stat: { id: 'wisdom', value: 8 } } },
            { id: 'bountifulHarvest', name: 'Bountiful Harvest', description: 'Every harvest yields one extra item.', requires: { skill: 50 } },
        ],
    },
    {
        skillId: 'lumberjacking',
        abilities: [
            { id: 'cleanCut', name: 'Clean Cut', description: 'Trees produce larger, higher quality logs.', requires: { skill: 25 } },
            { id: 'timber', name: 'Timber!', description: 'Fell trees 30% faster.', requires: { skill: 50, stat: { id: 'strength', value: 10 } } },
        ],
    },
    {
        skillId: 'swordCombat',
        abilities: [
            { id: 'riposte', name: 'Riposte', description: 'After a successful block, strike back instantly.', requires: { skill: 25, stat: { id: 'dexterity', value: 8 } } },
            { id: 'keenEdge', name: 'Keen Edge', description: 'Critical hits with a sword deal 20% extra damage.', requires: { skill: 50, level: 5 } },
        ],
    },
    {
        skillId: 'axeCombat',
        abilities: [
            { id: 'cleave', name: 'Cleave', description: 'Your swings also hit one enemy standing next to your target.', requires: { skill: 25, stat: { id: 'strength', value: 10 } } },
            { id: 'rend', name: 'Rend', description: 'Axe hits cause bleeding damage over time.', requires: { skill: 50 } },
        ],
    },
    {
        skillId: 'maceCombat',
        abilities: [
            { id: 'crushingBlow', name: 'Crushing Blow', description: "Mace attacks ignore 25% of the target's armor.", requires: { skill: 25, stat: { id: 'strength', value: 12 } } },
            { id: 'stagger', name: 'Stagger', description: 'Heavy hits have a chance to stun the target.', requires: { skill: 50, level: 5 } },
        ],
    },
    {
        skillId: 'daggerCombat',
        abilities: [
            { id: 'backstab', name: 'Backstab', description: 'Deal double damage when attacking from behind.', requires: { skill: 25, stat: { id: 'dexterity', value: 12 } } },
            { id: 'quickStrikes', name: 'Quick Strikes', description: 'Attack 15% faster with daggers.', requires: { skill: 50 } },
        ],
    },
    {
        skillId: 'chainmail',
        abilities: [
            { id: 'linkedRings', name: 'Linked Rings', description: 'Adds extra defense against slashing attacks.', requires: { skill: 25 } },
            { id: 'deflect', name: 'Deflect', description: 'Chance for incoming blows to glance off for half damage.', requires: { skill: 50, stat: { id: 'constitution', value: 10 } } },
        ],
    },
    {
        skillId: 'scaleMail',
        abilities: [
            { id: 'overlappingPlates', name: 'Overlapping Plates', description: 'Adds extra defense against arrows and piercing attacks.', requires: { skill: 25 } },
            { id: 'hardenedScales', name: 'Hardened Scales', description: 'Gain bonus defense while below half health.', requires: { skill: 50, level: 5 } },
        ],
    },
    {
        skillId: 'brigandine',
        abilities: [
            { id: 'rivetedGuard', name: 'Riveted Guard', description: 'Increases overall defense by 10%.', requires: { skill: 25 } },
            { id: 'lightStep', name: 'Light Step', description: 'Armor drains less stamina while running.', requires: { skill: 50, stat: { id: 'dexterity', value: 10 } } },
        ],
    },
];

// The creature types an NPC can be, by id, in menu order (most are
// D&D 5e placeholders)
const npcTypes = {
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
};

// Sample characters, written as the little that makes each one
// different. buildSampleCharacter (helpers/seed.js) turns a spec into a
// full Player or Npc using the same model methods the forge does, so a
// sample cannot describe a skill or item that does not exist.
const samples = [
    {
        name: 'Thorin Ironfist', type: 'player', level: 12,
        stats: { strength: 16, dexterity: 9, constitution: 14, intelligence: 7, wisdom: 8, charisma: 6 },
        skills: { gathering: { mining: 62, lumberjacking: 40 }, oneHandedWeapons: { axeCombat: 71 }, mediumArmor: { chainmail: 55 } },
        abilities: ['richVeins', 'cleave'], feats: ['toughness', 'ironWill'],
        spells: {}, learned: [],
        items: { ironHelm: 1, handAxe: 1, chainmailLeggings: 1, healthPotion: 3 },
        gear: { gearHead: 'ironHelm', gearRightHand: 'handAxe', gearLegs: 'chainmailLeggings' },
    },
    {
        name: 'Lyra Dawnsong', type: 'player', level: 8,
        stats: { strength: 6, dexterity: 12, constitution: 8, intelligence: 14, wisdom: 11, charisma: 17 },
        skills: { magic: {}, oneHandedWeapons: { daggerCombat: 33 } },
        abilities: [], feats: ['arcaneGift'],
        spells: { illusion: ['minorIllusion', 'disguiseSelf'], enchantment: ['charmPerson'] },
        learned: ['minorIllusion', 'disguiseSelf', 'charmPerson'],
        items: { dagger: 1, leatherHood: 1, manaPotion: 2 },
        gear: { gearHead: 'leatherHood', gearLeftHand: 'dagger' },
    },
    {
        name: 'Bran Oakenshield', type: 'player', level: 15,
        stats: { strength: 15, dexterity: 8, constitution: 18, intelligence: 6, wisdom: 10, charisma: 9 },
        skills: { mediumArmor: { chainmail: 80, brigandine: 45 }, oneHandedWeapons: { maceCombat: 58 } },
        abilities: ['linkedRings', 'deflect'], feats: ['toughness'],
        spells: {}, learned: [],
        items: { woodenShield: 1, chainmailLeggings: 1, healthPotion: 5 },
        gear: { gearLeftHand: 'woodenShield', gearLegs: 'chainmailLeggings' },
    },
    {
        name: 'Mira Quickfoot', type: 'player', level: 6,
        stats: { strength: 7, dexterity: 17, constitution: 9, intelligence: 11, wisdom: 12, charisma: 10 },
        skills: { oneHandedWeapons: { daggerCombat: 64 }, lightArmor: {}, gathering: { foraging: 28 } },
        abilities: ['backstab'], feats: [],
        spells: {}, learned: [],
        items: { dagger: 1, leatherHood: 1, rope: 1, bread: 4 },
        gear: { gearLeftHand: 'dagger', gearHead: 'leatherHood' },
    },
    {
        name: 'Sable Vex', type: 'player', level: 20,
        stats: { strength: 5, dexterity: 10, constitution: 11, intelligence: 19, wisdom: 15, charisma: 13 },
        skills: { magic: {} },
        abilities: [], feats: ['arcaneGift', 'abilityPoints2'],
        spells: { necromancy: ['chillTouch', 'animateDead', 'vampiricTouch'], abjuration: ['dispelMagic'] },
        learned: ['chillTouch', 'animateDead', 'vampiricTouch', 'dispelMagic'],
        items: { manaPotion: 6, amuletOfWarding: 1 },
        gear: { gearAccessory1: 'amuletOfWarding' },
    },
    {
        npcType: 'humanoid', name: 'Grenda the Grey', type: 'npc', level: 5,
        stats: { strength: 6, dexterity: 8, constitution: 9, intelligence: 12, wisdom: 16, charisma: 11 },
        skills: { gathering: { foraging: 74, mining: 12 } },
        abilities: ['keenEye'], feats: [],
        spells: { divination: ['detectMagic'] }, learned: ['detectMagic'],
        items: { bread: 2, antidote: 1 },
        gear: {},
    },
    {
        npcType: 'humanoid', name: 'Harrow Blackwood', type: 'npc', level: 18,
        stats: { strength: 8, dexterity: 11, constitution: 12, intelligence: 18, wisdom: 14, charisma: 15 },
        skills: { magic: {}, oneHandedWeapons: { rapierCombat: 41 } },
        abilities: [], feats: ['arcaneGift'],
        spells: { evocation: ['magicMissile', 'fireball', 'lightningBolt'] },
        learned: ['magicMissile', 'fireball', 'lightningBolt'],
        items: { manaPotion: 4, ringOfVigor: 1 },
        gear: { gearAccessory1: 'ringOfVigor' },
    },
    {
        npcType: 'humanoid', name: 'Tessa Mudlark', type: 'npc', level: 3,
        stats: { strength: 5, dexterity: 9, constitution: 7, intelligence: 8, wisdom: 10, charisma: 12 },
        skills: { gathering: { foraging: 21, fishing: 35 } },
        abilities: [], feats: [],
        spells: {}, learned: [],
        items: { bread: 3, rope: 1 },
        gear: {},
    },
    {
        npcType: 'humanoid', name: 'Korrin Stonejaw', type: 'npc', level: 25,
        stats: { strength: 20, dexterity: 12, constitution: 19, intelligence: 7, wisdom: 9, charisma: 8 },
        skills: { twoHandedWeapons: {}, heavyArmor: {}, oneHandedWeapons: { axeCombat: 88, maceCombat: 70 } },
        abilities: ['cleave', 'rend', 'crushingBlow'], feats: ['toughness', 'ironWill', 'quickDraw'],
        spells: {}, learned: [],
        items: { handAxe: 1, ironHelm: 1, healthPotion: 8 },
        gear: { gearHead: 'ironHelm', gearRightHand: 'handAxe' },
    },
    {
        npcType: 'fey', name: 'Wisp', type: 'npc', level: 1,
        stats: {}, skills: {}, abilities: [], feats: [],
        spells: {}, learned: [], items: {}, gear: {},
    },
    // Same User ID as Thorin on purpose — one player, several
    // characters. Only the names have to differ.
    {
        name: 'Dain Emberhand', type: 'player', level: 9,
        stats: { strength: 13, dexterity: 10, constitution: 12, intelligence: 9, wisdom: 8, charisma: 7 },
        skills: { gathering: { mining: 48, lumberjacking: 31 }, oneHandedWeapons: { maceCombat: 44 } },
        abilities: ['richVeins'], feats: ['toughness'],
        spells: {}, learned: [],
        items: { ironHelm: 1, healthPotion: 2 },
        gear: { gearHead: 'ironHelm' },
    },
    {
        name: 'Nessa Dawnsong', type: 'player', level: 7,
        stats: { strength: 6, dexterity: 13, constitution: 8, intelligence: 13, wisdom: 12, charisma: 15 },
        skills: { oneHandedWeapons: { daggerCombat: 29 }, magic: {} },
        abilities: [], feats: [],
        spells: { enchantment: ['sleep', 'charmPerson'] },
        learned: ['sleep', 'charmPerson'],
        items: { dagger: 1, manaPotion: 3 },
        gear: { gearLeftHand: 'dagger' },
    },
    {
        npcType: 'beast', name: 'Old Crow', type: 'npc', level: 14,
        stats: { strength: 7, dexterity: 10, constitution: 10, intelligence: 16, wisdom: 17, charisma: 9 },
        skills: { gathering: { herbalism: 66 }, magic: {} },
        abilities: [], feats: ['arcaneGift'],
        spells: { divination: ['detectMagic', 'trueSeeing'], necromancy: ['falseLife'] },
        learned: ['detectMagic', 'trueSeeing', 'falseLife'],
        items: { antidote: 2, torch: 1, bread: 1 },
        gear: {},
    },
    {
        npcType: 'humanoid', name: 'Ser Gallant', type: 'npc', level: 22,
        stats: { strength: 18, dexterity: 11, constitution: 17, intelligence: 9, wisdom: 11, charisma: 14 },
        skills: { heavyArmor: {}, oneHandedWeapons: { swordCombat: 79 }, mediumArmor: { brigandine: 52 } },
        abilities: ['riposte', 'rivetedGuard'], feats: ['ironWill', 'quickDraw'],
        spells: {}, learned: [],
        items: { woodenShield: 1, healthPotion: 4, ringOfVigor: 1 },
        gear: { gearLeftHand: 'woodenShield', gearAccessory1: 'ringOfVigor' },
    },
];

export const fantasyPack = { spells, skills, items, feats, effects, abilities, npcTypes, samples };
