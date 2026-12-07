// The Post-Apocalyptic starter pack: scavengers, raiders and radiation.
// Mutations take the place of spells, salvage takes the place of items,
// traits take the place of feats, and conditions take the place of
// effects. Mutagen (MG) is what a mutation costs, in place of mana.
export const postApocalypticPack = {
    // Every mutation, grouped by strain
    spells: [
        {
            id: 'psychic', name: 'Psychic', spells: [
                { id: 'mindSpike', name: 'Mind Spike', level: 1, cost: 10, description: 'A sharp thought that stabs into a target\'s head.' },
                { id: 'mindShield', name: 'Mind Shield', level: 1, cost: 10, description: 'Close your thoughts to anyone trying to get in.' },
                { id: 'sharedFear', name: 'Shared Fear', level: 2, cost: 20, description: 'Push your worst memory into a target\'s head.' },
                { id: 'pushThought', name: 'Push Thought', level: 2, cost: 20, description: 'Plant one simple idea that feels like their own.' },
                { id: 'psychicScream', name: 'Psychic Scream', level: 4, cost: 40, description: 'A silent shriek that drops everyone nearby to their knees.' },
            ]
        },
        {
            id: 'toxic', name: 'Toxic', spells: [
                { id: 'acidSpit', name: 'Acid Spit', level: 0, cost: 5, description: 'Spit a glob of acid that eats through cloth and skin.' },
                { id: 'venomGlands', name: 'Venom Glands', level: 1, cost: 10, description: 'Your bite or blade carries a slow poison.' },
                { id: 'sporeCloud', name: 'Spore Cloud', level: 2, cost: 20, description: 'Breathe out a cloud of choking spores.' },
                { id: 'toxicBlood', name: 'Toxic Blood', level: 3, cost: 30, description: 'Anything that bites or cuts you is poisoned.' },
                { id: 'blightBreath', name: 'Blight Breath', level: 4, cost: 40, description: 'A green fog that rots everything it touches.' },
            ]
        },
        {
            id: 'regenerative', name: 'Regenerative', spells: [
                { id: 'quickMend', name: 'Quick Mend', level: 1, cost: 10, description: 'Small cuts and bruises close in seconds.' },
                { id: 'sealWounds', name: 'Seal Wounds', level: 2, cost: 15, description: 'Stop all bleeding with a ridge of new skin.' },
                { id: 'shedSkin', name: 'Shed Skin', level: 2, cost: 20, description: 'Peel away burned or poisoned skin for fresh skin underneath.' },
                { id: 'purgeRads', name: 'Purge Rads', level: 3, cost: 25, description: 'Sweat out the radiation in your body.' },
                { id: 'regrowLimb', name: 'Regrow Limb', level: 4, cost: 45, description: 'A lost hand or foot grows back over a day.' },
            ]
        },
        {
            id: 'radiant', name: 'Radiant', spells: [
                { id: 'glowingSkin', name: 'Glowing Skin', level: 0, cost: 5, description: 'Your skin gives off a soft green light.' },
                { id: 'searingTouch', name: 'Searing Touch', level: 1, cost: 10, description: 'Your hand burns whatever it grabs.' },
                { id: 'flareBlind', name: 'Flare Blind', level: 2, cost: 15, description: 'A sudden flash that leaves everyone facing you blind.' },
                { id: 'radiantPulse', name: 'Radiant Pulse', level: 3, cost: 30, description: 'A wave of heat and radiation rolls out from you.' },
                { id: 'coreMeltdown', name: 'Core Meltdown', level: 5, cost: 55, description: 'Release everything you have stored in one burning blast.' },
            ]
        },
        {
            id: 'bestial', name: 'Bestial', spells: [
                { id: 'clawGrowth', name: 'Claw Growth', level: 1, cost: 10, description: 'Your nails harden into hooked claws.' },
                { id: 'feralLeap', name: 'Feral Leap', level: 1, cost: 10, description: 'Pounce across a gap no person could jump.' },
                { id: 'hideArmor', name: 'Hide Armor', level: 2, cost: 20, description: 'Thick, scaly hide spreads across your body.' },
                { id: 'packCall', name: 'Pack Call', level: 3, cost: 30, description: 'A howl that brings nearby wild dogs to your side.' },
                { id: 'apexShift', name: 'Apex Shift', level: 5, cost: 50, description: 'Become a hulking beast for a short time.' },
            ]
        },
        {
            id: 'hollow', name: 'Hollow', spells: [
                { id: 'drainWarmth', name: 'Drain Warmth', level: 1, cost: 10, description: 'Pull the heat out of a target with a touch.' },
                { id: 'fadeOut', name: 'Fade Out', level: 2, cost: 20, description: 'Go pale and see-through in the shadows.' },
                { id: 'hollowStep', name: 'Hollow Step', level: 2, cost: 15, description: 'Step into the dark and out of another dark spot nearby.' },
                { id: 'emptyGaze', name: 'Empty Gaze', level: 3, cost: 30, description: 'Anyone who meets your eyes forgets why they came.' },
                { id: 'voidSwallow', name: 'Void Swallow', level: 5, cost: 55, description: 'A patch of nothing opens and swallows what stands in it.' },
            ]
        },
        {
            id: 'kinetic', name: 'Kinetic', spells: [
                { id: 'magneticPull', name: 'Magnetic Pull', level: 1, cost: 5, description: 'Yank a piece of metal into your hand.' },
                { id: 'forcePush', name: 'Force Push', level: 1, cost: 10, description: 'Shove a target back without touching it.' },
                { id: 'impactShell', name: 'Impact Shell', level: 2, cost: 20, description: 'Bullets and blows slow down before they reach you.' },
                { id: 'scrapStorm', name: 'Scrap Storm', level: 3, cost: 30, description: 'Whip loose junk around you into a cutting storm.' },
                { id: 'gravityCrush', name: 'Gravity Crush', level: 4, cost: 45, description: 'Press a target flat against the ground.' },
            ]
        },
        {
            id: 'sensory', name: 'Sensory', spells: [
                { id: 'echoSense', name: 'Echo Sense', level: 0, cost: 5, description: 'Click your tongue and hear the shape of the room.' },
                { id: 'nightEyes', name: 'Night Eyes', level: 1, cost: 10, description: 'See in the dark as if it were dusk.' },
                { id: 'scentTrack', name: 'Scent Track', level: 1, cost: 10, description: 'Follow a person by smell alone.' },
                { id: 'dangerSense', name: 'Danger Sense', level: 2, cost: 20, description: 'Feel an ambush a moment before it springs.' },
                { id: 'distantEyes', name: 'Distant Eyes', level: 3, cost: 30, description: 'See through the eyes of an animal nearby.' },
            ]
        },
    ],
    // Every skill, grouped by category
    skills: [
        {
            id: 'scavenging',
            name: 'Scavenging',
            skills: [
                { id: 'salvaging', name: 'Salvaging', description: 'Pulling useful parts out of wrecks and junk.' },
                { id: 'ruinDiving', name: 'Ruin Diving', description: 'Searching collapsed buildings without getting crushed.' },
                { id: 'lockpicking', name: 'Lockpicking', description: 'Getting into lockers, safes and sealed doors.' },
                { id: 'bartering', name: 'Bartering', description: 'Getting a fair trade, or a better one.' },
            ],
        },
        {
            id: 'survival',
            name: 'Survival',
            skills: [
                { id: 'waterFinding', name: 'Water Finding', description: 'Finding water that will not kill you.' },
                { id: 'hunting', name: 'Hunting', description: 'Stalking and taking down game for meat.' },
                { id: 'trapping', name: 'Trapping', description: 'Snares and pits for food or for raiders.' },
                { id: 'tracking', name: 'Tracking', description: 'Reading footprints, tire marks and broken brush.' },
            ],
        },
        {
            id: 'improvisedWeapons',
            name: 'Improvised Weapons',
            skills: [
                { id: 'pipeCombat', name: 'Pipe', description: 'A length of pipe swung hard.' },
                { id: 'macheteCombat', name: 'Machete', description: 'Long chopping blades for brush and bone.' },
                { id: 'chainCombat', name: 'Chain', description: 'Heavy chain swung for reach and wrapping.' },
                { id: 'knifeCombat', name: 'Knife', description: 'Fast, close stabs with a sharpened scrap.' },
                { id: 'batCombat', name: 'Bat', description: 'A bat, often with nails driven through it.' },
            ],
        },
        {
            id: 'firearms',
            name: 'Firearms',
            skills: [
                { id: 'pistolCombat', name: 'Pistol', description: 'Small guns, quick to draw and fire.' },
                { id: 'rifleCombat', name: 'Rifle', description: 'Long guns for careful shots at distance.' },
                { id: 'shotgunCombat', name: 'Shotgun', description: 'A spray of shot at close range.' },
                { id: 'nailgunCombat', name: 'Nail Gun', description: 'A builder\'s tool turned into a weapon.' },
            ],
        },
        {
            id: 'scrapArmor',
            name: 'Scrap Armor',
            skills: [
                { id: 'tireRubber', name: 'Tire Rubber', description: 'Cut tire strips that soak up blunt hits.' },
                { id: 'sheetMetal', name: 'Sheet Metal', description: 'Hammered panels strapped over the body.' },
                { id: 'chainLink', name: 'Chain Link', description: 'Fence wire woven into a rough mail shirt.' },
                { id: 'hazmatSuit', name: 'Hazmat Suit', description: 'Sealed suits that keep out poison and fallout.' },
            ],
        },
        {
            id: 'vehicles',
            name: 'Vehicles',
            skills: [
                { id: 'driving', name: 'Driving', description: 'Keeping a car or truck moving on broken roads.' },
                { id: 'motorbiking', name: 'Motorbiking', description: 'Fast, nimble riding on two wheels.' },
                { id: 'boating', name: 'Boating', description: 'Rafts and boats on flooded streets and rivers.' },
                { id: 'convoyRunning', name: 'Convoy Running', description: 'Leading a line of vehicles through danger.' },
            ],
        },
        {
            id: 'tinkering',
            name: 'Tinkering',
            skills: [
                { id: 'repairing', name: 'Repairing', description: 'Keeping old gear working one more day.' },
                { id: 'weaponModding', name: 'Weapon Modding', description: 'Adding scopes, spikes and better grips.' },
                { id: 'electronics', name: 'Electronics', description: 'Wiring, radios and old circuit boards.' },
                { id: 'explosives', name: 'Explosives', description: 'Making bombs, and taking them apart.' },
                { id: 'chemistry', name: 'Chemistry', description: 'Fuel, cleaners and medicine from scraps.' },
            ],
        },
        {
            id: 'medicine',
            name: 'Medicine',
            skills: [
                { id: 'fieldMedicine', name: 'Field Medicine', description: 'Bandages, splints and stitches under pressure.' },
                { id: 'radTreatment', name: 'Rad Treatment', description: 'Treating radiation sickness before it spreads.' },
                { id: 'surgery', name: 'Surgery', description: 'Pulling out bullets and fixing what is inside.' },
                { id: 'herbRemedies', name: 'Herb Remedies', description: 'Teas and pastes from plants that still grow.' },
            ],
        },
        {
            id: 'mutation',
            name: 'Mutation',
            skills: [
                { id: 'psychicCasting', name: 'Psychic', description: 'Reaching into other minds.' },
                { id: 'toxicCasting', name: 'Toxic', description: 'Poison made inside your own body.' },
                { id: 'regenerativeCasting', name: 'Regenerative', description: 'Healing faster than any body should.' },
                { id: 'kineticCasting', name: 'Kinetic', description: 'Moving things with force alone.' },
                { id: 'sensoryCasting', name: 'Sensory', description: 'Senses sharper than any animal\'s.' },
            ],
        },
    ],
    // Every piece of salvage
    items: [
        { id: 'gasMask', name: 'Gas Mask', slot: 'head', description: '+3 defense. Filters out spores and toxic air.' },
        { id: 'weldingHelmet', name: 'Welding Helmet', slot: 'head', description: '+5 defense. Heavy, and hard to see out of.' },
        { id: 'tireArmor', name: 'Tire Armor', slot: 'body', description: '+5 defense. Rubber cut from old tires and bolted together.' },
        { id: 'patchedJacket', name: 'Patched Jacket', slot: 'body', description: '+3 defense. More patches than jacket, but it holds.' },
        { id: 'rebarClub', name: 'Rebar Club', slot: 'hand', description: '+5 crushing damage. Concrete still stuck to one end.' },
        { id: 'scrapMachete', name: 'Scrap Machete', slot: 'hand', description: '+4 slashing damage. Ground from a car\'s leaf spring.' },
        { id: 'zipPistol', name: 'Zip Pistol', slot: 'hand', description: '+6 piercing damage. One shot, then a slow reload.' },
        { id: 'hubcapShield', name: 'Hubcap Shield', slot: 'hand', description: '+3 defense. 20% chance to block an attack.' },
        { id: 'scrapGreaves', name: 'Scrap Greaves', slot: 'legs', description: '+4 defense. Metal plates wired over the shins.' },
        { id: 'rubberWaders', name: 'Rubber Waders', slot: 'legs', description: '+2 defense. Wade through toxic water safely.' },
        { id: 'geigerCounter', name: 'Geiger Counter', slot: 'accessory', description: 'Clicks faster as radiation gets closer.' },
        { id: 'leadPendant', name: 'Lead Pendant', slot: 'accessory', description: 'Reduces radiation damage taken by 10%.' },
        { id: 'rustyCompass', name: 'Rusty Compass', slot: 'accessory', description: 'A small push toward better finds.' },
        { id: 'medkit', name: 'Medkit', slot: 'consumable', description: 'Restores 50 health when used.' },
        { id: 'mutagenVial', name: 'Mutagen Vial', slot: 'consumable', description: 'Restores 40 mutagen when used.' },
        { id: 'antiRadPills', name: 'Anti-Rad Pills', slot: 'consumable', description: 'Cures radiation sickness.' },
        { id: 'cannedBeans', name: 'Canned Beans', slot: 'consumable', description: 'Restores a little health over time.' },
        { id: 'cleanWater', name: 'Clean Water', slot: 'consumable', description: 'One day of safe drinking water.' },
        { id: 'flare', name: 'Flare', slot: 'consumable', description: 'Ten minutes of bright red light.' },
    ],
    // Every trait
    feats: [
        { id: 'abilityPoints2', name: '+2 Ability Points', kind: 'points', summary: 'two extra ability points', description: 'Two extra ability points to spend.' },
        { id: 'ironGut', name: 'Iron Gut', kind: 'special', summary: 'eat spoiled food safely', description: 'Spoiled food and dirty water do you no harm.' },
        { id: 'radHardened', name: 'Rad Hardened', kind: 'special', summary: 'resist radiation', description: 'Radiation builds up in you half as fast.' },
        { id: 'lightSleeper', name: 'Light Sleeper', kind: 'special', summary: 'never caught sleeping', description: 'You wake at the first sound, so no one catches you asleep.' },
        { id: 'mutantBlood', name: 'Mutant Blood', kind: 'special', summary: '+15 max MG', description: '+15 max MG. Your body takes to mutagen easily.' },
        { id: 'packRat', name: 'Pack Rat', kind: 'special', summary: 'carry more salvage', description: 'Carry half again as much salvage without slowing down.' },
    ],
    // Every condition
    effects: [
        { id: 'wellFed', name: 'Well Fed', kind: 'buff', duration: '30m', description: '+5 max HP while active.' },
        { id: 'adrenalineRush', name: 'Adrenaline Rush', kind: 'buff', duration: '2m', description: '+10 movement and +2 damage while active.' },
        { id: 'steadyAim', name: 'Steady Aim', kind: 'buff', duration: '10m', description: '+2 to firearm accuracy.' },
        { id: 'radShielded', name: 'Rad Shielded', kind: 'buff', duration: '15m', description: 'Take no radiation damage while active.' },
        { id: 'irradiated', name: 'Irradiated', kind: 'debuff', duration: '30m', description: 'Lose 1 max HP every minute.' },
        { id: 'starving', name: 'Starving', kind: 'debuff', duration: '10m', description: '-2 to Strength checks.' },
        { id: 'dehydrated', name: 'Dehydrated', kind: 'debuff', duration: '5m', description: 'Movement halved.' },
        { id: 'bleeding', name: 'Bleeding', kind: 'debuff', duration: '2m', description: 'Lose 1 HP every 6 seconds.' },
    ],
    // What each skill unlocks
    abilities: [
        {
            skillId: 'salvaging',
            abilities: [
                { id: 'extraParts', name: 'Extra Parts', description: 'Pull 25% more parts from every wreck.', requires: { skill: 25 } },
                { id: 'cleanStrip', name: 'Clean Strip', description: 'Parts you salvage never come out broken.', requires: { skill: 50, stat: { id: 'intelligence', value: 8 } } },
            ],
        },
        {
            skillId: 'ruinDiving',
            abilities: [
                { id: 'trapSense', name: 'Trap Sense', description: 'Spot tripwires and weak floors before you step on them.', requires: { skill: 25, stat: { id: 'wisdom', value: 8 } } },
                { id: 'deepDelve', name: 'Deep Delve', description: 'Find one extra stash in every ruin.', requires: { skill: 50 } },
            ],
        },
        {
            skillId: 'waterFinding',
            abilities: [
                { id: 'dowsing', name: 'Dowsing', description: 'Find water twice as fast.', requires: { skill: 25 } },
                { id: 'cleanSource', name: 'Clean Source', description: 'Water you find is always safe to drink.', requires: { skill: 50, stat: { id: 'wisdom', value: 10 } } },
            ],
        },
        {
            skillId: 'pipeCombat',
            abilities: [
                { id: 'heavySwing', name: 'Heavy Swing', description: 'Pipe hits knock the target back a step.', requires: { skill: 25, stat: { id: 'strength', value: 10 } } },
                { id: 'armorDent', name: 'Armor Dent', description: 'Pipe hits lower the target\'s defense for the fight.', requires: { skill: 50, level: 5 } },
            ],
        },
        {
            skillId: 'macheteCombat',
            abilities: [
                { id: 'hackThrough', name: 'Hack Through', description: 'Cut through brush, rope and wire in one swing.', requires: { skill: 25, stat: { id: 'strength', value: 8 } } },
                { id: 'deepCut', name: 'Deep Cut', description: 'Machete hits cause bleeding.', requires: { skill: 50 } },
            ],
        },
        {
            skillId: 'knifeCombat',
            abilities: [
                { id: 'shiv', name: 'Shiv', description: 'Deal double damage to a target that has not seen you.', requires: { skill: 25, stat: { id: 'dexterity', value: 12 } } },
                { id: 'fastHands', name: 'Fast Hands', description: 'Attack 15% faster with knives.', requires: { skill: 50 } },
            ],
        },
        {
            skillId: 'pistolCombat',
            abilities: [
                { id: 'fanFire', name: 'Fan Fire', description: 'Fire two quick shots in one turn.', requires: { skill: 25, stat: { id: 'dexterity', value: 10 } } },
                { id: 'deadEye', name: 'Dead Eye', description: 'Critical hits with a pistol deal 20% extra damage.', requires: { skill: 50, level: 5 } },
            ],
        },
        {
            skillId: 'rifleCombat',
            abilities: [
                { id: 'longShot', name: 'Long Shot', description: 'Rifle range increases by half.', requires: { skill: 25 } },
                { id: 'steadyBreath', name: 'Steady Breath', description: 'Aimed shots ignore 25% of the target\'s armor.', requires: { skill: 50, stat: { id: 'wisdom', value: 10 } } },
            ],
        },
        {
            skillId: 'sheetMetal',
            abilities: [
                { id: 'rivetedPlates', name: 'Riveted Plates', description: 'Adds extra defense against blades.', requires: { skill: 25 } },
                { id: 'ricochet', name: 'Ricochet', description: 'Chance for bullets to glance off for half damage.', requires: { skill: 50, stat: { id: 'constitution', value: 10 } } },
            ],
        },
        {
            skillId: 'repairing',
            abilities: [
                { id: 'patchJob', name: 'Patch Job', description: 'Repair gear in half the time.', requires: { skill: 25 } },
                { id: 'juryRig', name: 'Jury Rig', description: 'Fix broken gear with no spare parts, once a day.', requires: { skill: 50, stat: { id: 'intelligence', value: 10 } } },
            ],
        },
    ],
    // The kinds of NPC a character can be, by id, in menu order
    npcTypes: {
        unknown: { label: 'Unknown' },
        raider: { label: 'Raider' },
        mutant: { label: 'Mutant' },
        scavenger: { label: 'Scavenger' },
        settler: { label: 'Settler' },
        trader: { label: 'Trader' },
        drifter: { label: 'Drifter' },
        hermit: { label: 'Hermit' },
        cultist: { label: 'Cultist' },
        warlord: { label: 'Warlord' },
        feral: { label: 'Feral Beast' },
        swarm: { label: 'Swarm' },
        machine: { label: 'Machine' },
        abomination: { label: 'Abomination' },
        sporeGrowth: { label: 'Spore Growth' },
    },
    // Sample characters, written as the little that makes each one different
    samples: [
        {
            name: 'Rook Calloway', type: 'player', level: 12,
            stats: { strength: 15, dexterity: 10, constitution: 14, intelligence: 9, wisdom: 9, charisma: 6 },
            skills: { scavenging: { salvaging: 64, ruinDiving: 38 }, improvisedWeapons: { pipeCombat: 70 }, scrapArmor: { sheetMetal: 52 } },
            abilities: ['extraParts', 'cleanStrip', 'heavySwing', 'rivetedPlates'], feats: ['packRat', 'ironGut'],
            spells: {}, learned: [],
            items: { weldingHelmet: 1, rebarClub: 1, scrapGreaves: 1, medkit: 3 },
            gear: { gearHead: 'weldingHelmet', gearRightHand: 'rebarClub', gearLegs: 'scrapGreaves' },
        },
        {
            name: 'Juniper Hale', type: 'player', level: 8,
            stats: { strength: 5, dexterity: 11, constitution: 8, intelligence: 14, wisdom: 11, charisma: 13 },
            skills: { mutation: { psychicCasting: 40 }, improvisedWeapons: { knifeCombat: 30 } },
            abilities: [], feats: ['mutantBlood'],
            spells: { psychic: ['mindSpike', 'mindShield'], sensory: ['echoSense'] },
            learned: ['mindSpike', 'mindShield', 'echoSense'],
            items: { gasMask: 1, zipPistol: 1, mutagenVial: 2 },
            gear: { gearHead: 'gasMask', gearLeftHand: 'zipPistol' },
        },
        {
            name: 'Cutter Vance', type: 'player', level: 15,
            stats: { strength: 9, dexterity: 16, constitution: 10, intelligence: 10, wisdom: 12, charisma: 6 },
            skills: { firearms: { rifleCombat: 78, pistolCombat: 45 }, survival: { tracking: 50, hunting: 41 } },
            abilities: ['longShot', 'steadyBreath', 'fanFire'], feats: ['lightSleeper'],
            spells: {}, learned: [],
            items: { zipPistol: 1, gasMask: 1, rubberWaders: 1, cannedBeans: 4, cleanWater: 3 },
            gear: { gearHead: 'gasMask', gearRightHand: 'zipPistol', gearLegs: 'rubberWaders' },
        },
        {
            name: 'Tamsin Vey', type: 'player', level: 6,
            stats: { strength: 7, dexterity: 10, constitution: 9, intelligence: 14, wisdom: 13, charisma: 9 },
            skills: { medicine: { fieldMedicine: 58, radTreatment: 34 }, survival: { waterFinding: 30 } },
            abilities: ['dowsing'], feats: ['radHardened'],
            spells: { regenerative: ['quickMend'] }, learned: ['quickMend'],
            items: { medkit: 5, antiRadPills: 4, cleanWater: 2, leadPendant: 1 },
            gear: { gearAccessory1: 'leadPendant' },
        },
        {
            name: 'Hask Brannigan', type: 'player', level: 20,
            stats: { strength: 14, dexterity: 9, constitution: 15, intelligence: 10, wisdom: 8, charisma: 7 },
            skills: { mutation: { kineticCasting: 72 }, scrapArmor: { tireRubber: 40 } },
            abilities: [], feats: ['mutantBlood', 'abilityPoints2'],
            spells: { kinetic: ['forcePush', 'magneticPull', 'scrapStorm', 'impactShell'] },
            learned: ['forcePush', 'magneticPull', 'scrapStorm'],
            items: { hubcapShield: 1, mutagenVial: 5, geigerCounter: 1 },
            gear: { gearLeftHand: 'hubcapShield', gearAccessory1: 'geigerCounter' },
        },
        {
            name: 'Wren Castellan', type: 'player', level: 9,
            stats: { strength: 8, dexterity: 13, constitution: 10, intelligence: 14, wisdom: 10, charisma: 9 },
            skills: { vehicles: { driving: 66, motorbiking: 48 }, tinkering: { repairing: 55, electronics: 32 } },
            abilities: ['patchJob', 'juryRig'], feats: ['packRat'],
            spells: {}, learned: [],
            items: { rustyCompass: 1, flare: 3, cleanWater: 2 },
            gear: { gearAccessory1: 'rustyCompass' },
        },
        {
            name: 'Sorrel Ashby', type: 'player', level: 4,
            stats: { strength: 7, dexterity: 14, constitution: 9, intelligence: 10, wisdom: 12, charisma: 10 },
            skills: { scavenging: { ruinDiving: 32, lockpicking: 41 }, improvisedWeapons: { macheteCombat: 26 }, mutation: {} },
            abilities: ['trapSense', 'hackThrough'], feats: [],
            spells: { sensory: ['nightEyes'] }, learned: ['nightEyes'],
            items: { scrapMachete: 1, flare: 2, cannedBeans: 2 },
            gear: { gearRightHand: 'scrapMachete' },
        },
        {
            npcType: 'raider', name: 'Gutter King Varlo', type: 'npc', level: 22,
            stats: { strength: 15, dexterity: 11, constitution: 14, intelligence: 8, wisdom: 7, charisma: 8 },
            skills: { improvisedWeapons: { chainCombat: 80, batCombat: 62 }, scrapArmor: { sheetMetal: 70, chainLink: 45 } },
            abilities: ['rivetedPlates', 'ricochet'], feats: ['ironGut', 'lightSleeper'],
            spells: {}, learned: [],
            items: { weldingHelmet: 1, scrapGreaves: 1, hubcapShield: 1, medkit: 4 },
            gear: { gearHead: 'weldingHelmet', gearLegs: 'scrapGreaves', gearLeftHand: 'hubcapShield' },
        },
        {
            npcType: 'trader', name: 'Auntie Velma Crane', type: 'npc', level: 10,
            stats: { strength: 6, dexterity: 8, constitution: 9, intelligence: 13, wisdom: 13, charisma: 14 },
            skills: { scavenging: { bartering: 82, salvaging: 40 } },
            abilities: ['extraParts'], feats: [],
            spells: {}, learned: [],
            items: { cleanWater: 6, cannedBeans: 8, antiRadPills: 3, rustyCompass: 1 },
            gear: { gearAccessory1: 'rustyCompass' },
        },
        {
            npcType: 'cultist', name: 'The Hollow Saint', type: 'npc', level: 18,
            stats: { strength: 6, dexterity: 9, constitution: 10, intelligence: 13, wisdom: 15, charisma: 12 },
            skills: { mutation: { psychicCasting: 60 } },
            abilities: [], feats: ['mutantBlood'],
            spells: { hollow: ['fadeOut', 'drainWarmth', 'emptyGaze'], psychic: ['sharedFear'] },
            learned: ['fadeOut', 'drainWarmth', 'emptyGaze', 'sharedFear'],
            items: { mutagenVial: 4, leadPendant: 1 },
            gear: { gearAccessory1: 'leadPendant' },
        },
        {
            npcType: 'feral', name: 'Ashback', type: 'npc', level: 7,
            stats: { strength: 14, dexterity: 14, constitution: 13, intelligence: 2, wisdom: 11, charisma: 3 },
            skills: { survival: { hunting: 70, tracking: 55 } },
            abilities: [], feats: [],
            spells: { bestial: ['clawGrowth', 'feralLeap'] }, learned: ['clawGrowth', 'feralLeap'],
            items: {},
            gear: {},
        },
        {
            npcType: 'machine', name: 'Sentry Unit Nine', type: 'npc', level: 14,
            stats: { strength: 16, dexterity: 8, constitution: 18, intelligence: 12, wisdom: 6, charisma: 1 },
            skills: { firearms: { rifleCombat: 65 } },
            abilities: ['longShot'], feats: [],
            spells: {}, learned: [],
            items: {},
            gear: {},
        },
        {
            npcType: 'settler', name: 'Old Pell Mercer', type: 'npc', level: 3,
            stats: { strength: 8, dexterity: 7, constitution: 9, intelligence: 11, wisdom: 13, charisma: 10 },
            skills: { survival: { waterFinding: 44, trapping: 28 }, medicine: { herbRemedies: 36 } },
            abilities: ['dowsing'], feats: [],
            spells: {}, learned: [],
            items: { cleanWater: 4, cannedBeans: 2 },
            gear: {},
        },
        {
            npcType: 'scavenger', name: 'Kit Sparrow', type: 'npc', level: 5,
            stats: { strength: 7, dexterity: 15, constitution: 9, intelligence: 12, wisdom: 11, charisma: 8 },
            skills: { scavenging: { salvaging: 47, lockpicking: 33 }, tinkering: {} },
            abilities: ['extraParts'], feats: ['packRat'],
            spells: { sensory: ['scentTrack'] }, learned: [],
            items: { gasMask: 1, flare: 2, geigerCounter: 1 },
            gear: { gearHead: 'gasMask', gearAccessory1: 'geigerCounter' },
        },
    ],
};
