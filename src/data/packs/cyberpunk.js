// The Cyberpunk starter pack: neon streets, implants and hackers.
// Same shape as the Fantasy pack, with programs instead of spells,
// gear instead of items, perks instead of feats, and bandwidth (BW)
// instead of mana.

// Every program the world offers, grouped by program type.
const spells = [
    {
        id: 'intrusion', name: 'Intrusion', spells: [
            { id: 'backdoor', name: 'Backdoor', level: 1, cost: 10, description: 'Slip into an unguarded system without tripping an alarm.' },
            { id: 'bruteForce', name: 'Brute Force', level: 2, cost: 20, description: 'Hammer a lock or password until it gives.' },
            { id: 'dataSiphon', name: 'Data Siphon', level: 1, cost: 10, description: 'Copy files off a nearby device.' },
            { id: 'logicBomb', name: 'Logic Bomb', level: 3, cost: 30, description: 'Leave code that crashes a system when it is triggered.' },
            { id: 'rootAccess', name: 'Root Access', level: 4, cost: 40, description: 'Take full control of a building system.' },
        ]
    },
    {
        id: 'countermeasures', name: 'Countermeasures', spells: [
            { id: 'firewall', name: 'Firewall', level: 1, cost: 10, description: 'A barrier that soaks up incoming program damage.' },
            { id: 'traceBlock', name: 'Trace Block', level: 1, cost: 5, description: 'Hide where your signal is coming from.' },
            { id: 'killSwitch', name: 'Kill Switch', level: 3, cost: 25, description: 'End a hostile program running on you or an ally.' },
            { id: 'counterHack', name: 'Counter Hack', level: 3, cost: 25, description: 'Cut off another hacker mid-upload.' },
            { id: 'quarantine', name: 'Quarantine', level: 4, cost: 40, description: 'Lock a program or drone out of the local network for a time.' },
        ]
    },
    {
        id: 'surveillance', name: 'Surveillance', spells: [
            { id: 'pingSweep', name: 'Ping Sweep', level: 1, cost: 5, description: 'Sense every networked device nearby.' },
            { id: 'camTap', name: 'Cam Tap', level: 2, cost: 15, description: 'See and hear through a nearby camera.' },
            { id: 'deepScan', name: 'Deep Scan', level: 1, cost: 10, description: 'Learn what a device is and what it runs.' },
            { id: 'signalTrack', name: 'Signal Track', level: 2, cost: 20, description: 'Follow a phone or implant across the city.' },
            { id: 'thermalOverlay', name: 'Thermal Overlay', level: 4, cost: 40, description: 'See through smoke, darkness and cloaking.' },
        ]
    },
    {
        id: 'combatDaemons', name: 'Combat Daemons', spells: [
            { id: 'zap', name: 'Zap', level: 0, cost: 5, description: 'A painful jolt through someone\'s implants.' },
            { id: 'shortCircuit', name: 'Short Circuit', level: 1, cost: 10, description: 'Knock one weapon\'s targeting link offline.' },
            { id: 'synapseBurn', name: 'Synapse Burn', level: 3, cost: 30, description: 'Overload a target\'s nerve wiring for heavy damage.' },
            { id: 'chainSpike', name: 'Chain Spike', level: 3, cost: 30, description: 'A spike that jumps from implant to implant.' },
            { id: 'meltdown', name: 'Meltdown', level: 5, cost: 50, description: 'Overheat every implant in an area.' },
        ]
    },
    {
        id: 'droneControl', name: 'Drone Control', spells: [
            { id: 'scoutDrone', name: 'Scout Drone', level: 1, cost: 10, description: 'Launch a palm-sized drone to scout ahead.' },
            { id: 'droneRelay', name: 'Drone Relay', level: 2, cost: 15, description: 'Bounce your signal through a drone to reach farther.' },
            { id: 'turretLink', name: 'Turret Link', level: 2, cost: 20, description: 'Aim a mounted turret from wherever you stand.' },
            { id: 'hijackDrone', name: 'Hijack Drone', level: 3, cost: 30, description: 'Take over an enemy drone for a short time.' },
            { id: 'swarm', name: 'Swarm', level: 4, cost: 40, description: 'A cloud of tiny drones that blinds and stings.' },
        ]
    },
    {
        id: 'medtech', name: 'Medtech', spells: [
            { id: 'painEditor', name: 'Pain Editor', level: 1, cost: 10, description: 'Switch off pain for a short while.' },
            { id: 'toxinFilter', name: 'Toxin Filter', level: 2, cost: 20, description: 'Flush poison and drugs out of the blood.' },
            { id: 'nanoMend', name: 'Nano Mend', level: 3, cost: 30, description: 'Tiny machines seal wounds from the inside.' },
            { id: 'adrenalBoost', name: 'Adrenal Boost', level: 3, cost: 30, description: 'Double a person\'s speed for a short time.' },
            { id: 'traumaReboot', name: 'Trauma Reboot', level: 4, cost: 45, description: 'Restart a heart that has stopped.' },
        ]
    },
    {
        id: 'socialEngineering', name: 'Social Engineering', spells: [
            { id: 'adSpam', name: 'Ad Spam', level: 0, cost: 5, description: 'Flood a target\'s eyes with pop-ups.' },
            { id: 'spoofId', name: 'Spoof ID', level: 1, cost: 10, description: 'Make a scanner read you as someone else.' },
            { id: 'deepfakeCall', name: 'Deepfake Call', level: 2, cost: 20, description: 'Call someone with another person\'s voice and face.' },
            { id: 'fakeOrder', name: 'Fake Order', level: 2, cost: 20, description: 'Send a guard an order that looks real.' },
            { id: 'rumorMill', name: 'Rumor Mill', level: 3, cost: 25, description: 'Spread a story that everyone nearby believes.' },
        ]
    },
    {
        id: 'ghost', name: 'Ghost', spells: [
            { id: 'ghostSignal', name: 'Ghost Signal', level: 0, cost: 5, description: 'Show a fake signal to fool trackers.' },
            { id: 'feedLoop', name: 'Feed Loop', level: 1, cost: 10, description: 'Loop a camera so it shows an empty hall.' },
            { id: 'opticCamo', name: 'Optic Camo', level: 2, cost: 20, description: 'Bend light around you until you attack.' },
            { id: 'holoDecoy', name: 'Holo Decoy', level: 2, cost: 20, description: 'Copies of you draw incoming fire.' },
            { id: 'wipeTrail', name: 'Wipe Trail', level: 3, cost: 25, description: 'Erase every log that shows you were there.' },
        ]
    },
];

// Every skill the world offers, grouped by category.
const skills = [
    {
        id: 'streetSkills',
        name: 'Street Skills',
        skills: [
            { id: 'scavenging', name: 'Scavenging', description: 'Pulling useful parts out of wrecks and trash.' },
            { id: 'lockpicking', name: 'Lockpicking', description: 'Getting past locks, old and new.' },
            { id: 'pickpocketing', name: 'Pickpocketing', description: 'Lifting what you need from a passing pocket.' },
            { id: 'tailing', name: 'Tailing', description: 'Following someone through a crowd unseen.' },
            { id: 'haggling', name: 'Haggling', description: 'Talking a price down to what it should be.' },
        ],
    },
    {
        id: 'sidearms',
        name: 'Sidearms',
        skills: [
            { id: 'pistolCombat', name: 'Pistol', description: 'Quick, one-handed shots at close range.' },
            { id: 'revolverCombat', name: 'Revolver', description: 'Six heavy rounds and a slow reload.' },
            { id: 'smgCombat', name: 'SMG', description: 'A spray of bullets from a small frame.' },
            { id: 'needlerCombat', name: 'Needler', description: 'Silent darts loaded with whatever you choose.' },
        ],
    },
    {
        id: 'longGuns',
        name: 'Long Guns',
        skills: [
            { id: 'rifleCombat', name: 'Rifle', description: 'Steady fire at middle range.' },
            { id: 'shotgunCombat', name: 'Shotgun', description: 'A wall of pellets up close.' },
            { id: 'sniperCombat', name: 'Sniper Rifle', description: 'One shot from very far away.' },
            { id: 'launcherCombat', name: 'Launcher', description: 'Grenades and rockets for when subtle has failed.' },
        ],
    },
    {
        id: 'closeCombat',
        name: 'Close Combat',
        skills: [
            { id: 'bladeCombat', name: 'Blade', description: 'Knives and short swords for quick cuts.' },
            { id: 'batonCombat', name: 'Shock Baton', description: 'A charged stick that stuns on contact.' },
            { id: 'wireCombat', name: 'Wire Whip', description: 'A thin cutting wire swung from the wrist.' },
            { id: 'brawlingCombat', name: 'Brawling', description: 'Fists, elbows and whatever is close to hand.' },
        ],
    },
    {
        id: 'bodyArmor',
        name: 'Body Armor',
        skills: [
            { id: 'ballisticWeave', name: 'Ballistic Weave', description: 'Woven cloth that stops a bullet.' },
            { id: 'ceramicPlating', name: 'Ceramic Plating', description: 'Hard plates that shatter to spread an impact.' },
            { id: 'subdermalArmor', name: 'Subdermal Armor', description: 'Plates fitted under the skin.' },
            { id: 'exoFrame', name: 'Exo Frame', description: 'A powered frame that carries heavy armor for you.' },
        ],
    },
    {
        id: 'techSkills',
        name: 'Tech Skills',
        skills: [
            { id: 'electronics', name: 'Electronics', description: 'Wiring, circuits and security panels.' },
            { id: 'mechanics', name: 'Mechanics', description: 'Engines, drones and anything with moving parts.' },
            { id: 'gunsmithing', name: 'Gunsmithing', description: 'Building, fixing and tuning firearms.' },
            { id: 'chemistry', name: 'Chemistry', description: 'Mixing drugs, toxins and the cures for them.' },
            { id: 'cybersurgery', name: 'Cybersurgery', description: 'Fitting and repairing implants in living people.' },
        ],
    },
    {
        id: 'piloting',
        name: 'Piloting',
        skills: [
            { id: 'carDriving', name: 'Driving', description: 'Cars and vans through crowded streets.' },
            { id: 'bikeRiding', name: 'Motorbike', description: 'Two wheels, fast and narrow.' },
            { id: 'flyerPiloting', name: 'Flyer', description: 'Flying cars between the towers.' },
            { id: 'boatPiloting', name: 'Boat', description: 'Small craft through canals and harbors.' },
        ],
    },
    {
        id: 'socialSkills',
        name: 'Social Skills',
        skills: [
            { id: 'persuasion', name: 'Persuasion', description: 'Getting people to agree with you.' },
            { id: 'deception', name: 'Deception', description: 'Lying well and keeping your story straight.' },
            { id: 'intimidation', name: 'Intimidation', description: 'Making people afraid to say no.' },
            { id: 'bribery', name: 'Bribery', description: 'Knowing who to pay and how much.' },
            { id: 'etiquette', name: 'Etiquette', description: 'Fitting in at a corporate party.' },
        ],
    },
    {
        id: 'hacking',
        name: 'Hacking',
        skills: [
            { id: 'intrusionCoding', name: 'Intrusion', description: 'Breaking into systems that do not want you.' },
            { id: 'defenseCoding', name: 'Countermeasures', description: 'Keeping other hackers out.' },
            { id: 'daemonCoding', name: 'Combat Daemons', description: 'Programs built to hurt.' },
            { id: 'ghostCoding', name: 'Ghost', description: 'Leaving no trace on the network.' },
        ],
    },
];

// Every piece of gear the world offers, and the slot it fits.
const items = [
    { id: 'smartGoggles', name: 'Smart Goggles', slot: 'head', description: '+2 defense. Tags targets and shows their range.' },
    { id: 'riotHelmet', name: 'Riot Helmet', slot: 'head', description: '+5 defense. A hard shell with a shatterproof visor.' },
    { id: 'ballisticVest', name: 'Ballistic Vest', slot: 'body', description: '+5 defense. Plates that stop most pistol rounds.' },
    { id: 'armoredJacket', name: 'Armored Jacket', slot: 'body', description: '+3 defense. Looks like street wear, hides a mesh lining.' },
    { id: 'heavyPistol', name: 'Heavy Pistol', slot: 'hand', description: '+4 damage. Loud, reliable and easy to find ammo for.' },
    { id: 'carbonKnife', name: 'Carbon Knife', slot: 'hand', description: '+3 damage. Fast, and slips past metal scanners.' },
    { id: 'pumpShotgun', name: 'Pump Shotgun', slot: 'hand', description: '+6 damage. Brutal up close, weak far away.' },
    { id: 'riotShield', name: 'Riot Shield', slot: 'hand', description: '+3 defense. 20% chance to block an attack.' },
    { id: 'armoredCargos', name: 'Armored Cargos', slot: 'legs', description: '+4 defense. Plated pockets on every side.' },
    { id: 'weaveLeggings', name: 'Weave Leggings', slot: 'legs', description: '+2 defense. Light, quiet and bullet-resistant.' },
    { id: 'wristDeck', name: 'Wrist Deck', slot: 'accessory', description: '+20 max bandwidth while worn.' },
    { id: 'signalJammer', name: 'Signal Jammer', slot: 'accessory', description: 'Reduces program damage taken by 10%.' },
    { id: 'reflexChip', name: 'Reflex Chip', slot: 'accessory', description: '+2 to act first. Wired straight into the spine.' },
    { id: 'medPatch', name: 'Med Patch', slot: 'consumable', description: 'Restores 50 health when used.' },
    { id: 'coolingGel', name: 'Cooling Gel', slot: 'consumable', description: 'Restores 40 bandwidth when used.' },
    { id: 'antitoxShot', name: 'Antitox Shot', slot: 'consumable', description: 'Cures poison and drugs.' },
    { id: 'glowStick', name: 'Glow Stick', slot: 'consumable', description: 'An hour of light against the dark.' },
    { id: 'grappleLine', name: 'Grapple Line', slot: 'consumable', description: 'Fifty feet of thin steel cable.' },
    { id: 'rationBar', name: 'Ration Bar', slot: 'consumable', description: 'Restores a little health over time.' },
];

// Every perk the world offers. summary is the short line the add
// menu shows; description is the full text on the row's tooltip.
const feats = [
    { id: 'abilityPoints2', name: '+2 Ability Points', kind: 'points', summary: 'two extra ability points', description: 'Two extra ability points to spend.' },
    { id: 'hardCase', name: 'Hard Case', kind: 'special', summary: '+10 max HP', description: '+10 max HP. Hard to put down.' },
    { id: 'coldBlooded', name: 'Cold Blooded', kind: 'special', summary: 'resist fear and mind hacks', description: 'Resist fear and programs that bend your mind.' },
    { id: 'fastHands', name: 'Fast Hands', kind: 'special', summary: 'act first in a fight', description: 'Act before anyone else when a fight begins.' },
    { id: 'widePipe', name: 'Wide Pipe', kind: 'special', summary: '+15 max BW', description: '+15 max BW. Your implants carry more data.' },
    { id: 'freeRunner', name: 'Free Runner', kind: 'special', summary: 'ignore rough terrain', description: 'Rubble, rails and rooftops cost you no extra movement.' },
];

// Every status effect the world offers.
const effects = [
    { id: 'overclocked', name: 'Overclocked', kind: 'buff', duration: '15m', description: '+2 to program accuracy.' },
    { id: 'encrypted', name: 'Encrypted', kind: 'buff', duration: '10m', description: '+2 to resist hostile programs.' },
    { id: 'patchedUp', name: 'Patched Up', kind: 'buff', duration: '30m', description: '+5 max HP while active.' },
    { id: 'stimmed', name: 'Stimmed', kind: 'buff', duration: '10m', description: '+10 movement while active.' },
    { id: 'dosed', name: 'Dosed', kind: 'debuff', duration: '2m', description: 'Lose 1 HP every 6 seconds.' },
    { id: 'shorted', name: 'Shorted', kind: 'debuff', duration: '1m', description: 'Movement halved while implants reboot.' },
    { id: 'glitching', name: 'Glitching', kind: 'debuff', duration: '5m', description: '-2 to Intelligence checks.' },
    { id: 'traced', name: 'Traced', kind: 'debuff', duration: '30m', description: 'All saves against programs at -2.' },
];

// What each skill unlocks. requires gates the toggle: any of
// skill / stat / level, all optional.
const abilities = [
    {
        skillId: 'scavenging',
        abilities: [
            { id: 'goodSalvage', name: 'Good Salvage', description: 'Pull 25% more parts from every wreck.', requires: { skill: 25 } },
            { id: 'eyeForValue', name: 'Eye for Value', description: 'Spot rare chips and parts more often.', requires: { skill: 50, stat: { id: 'wisdom', value: 10 } } },
        ],
    },
    {
        skillId: 'pistolCombat',
        abilities: [
            { id: 'doubleTap', name: 'Double Tap', description: 'Fire two shots for the price of one.', requires: { skill: 25, stat: { id: 'dexterity', value: 8 } } },
            { id: 'steadyAim', name: 'Steady Aim', description: 'Critical hits with a pistol deal 20% extra damage.', requires: { skill: 50, level: 5 } },
        ],
    },
    {
        skillId: 'rifleCombat',
        abilities: [
            { id: 'suppressingFire', name: 'Suppressing Fire', description: 'Pin down every enemy in a line.', requires: { skill: 25 } },
            { id: 'longShot', name: 'Long Shot', description: 'No penalty for shooting at long range.', requires: { skill: 50, level: 10 } },
        ],
    },
    {
        skillId: 'bladeCombat',
        abilities: [
            { id: 'counterCut', name: 'Counter Cut', description: 'After dodging an attack, strike back instantly.', requires: { skill: 25, stat: { id: 'dexterity', value: 8 } } },
            { id: 'bleeder', name: 'Bleeder', description: 'Blade hits cause bleeding damage over time.', requires: { skill: 50 } },
        ],
    },
    {
        skillId: 'ballisticWeave',
        abilities: [
            { id: 'layeredWeave', name: 'Layered Weave', description: 'Adds extra defense against bullets.', requires: { skill: 25 } },
            { id: 'spreadTheHit', name: 'Spread the Hit', description: 'Chance for a hit to spread out for half damage.', requires: { skill: 50, stat: { id: 'constitution', value: 10 } } },
        ],
    },
    {
        skillId: 'subdermalArmor',
        abilities: [
            { id: 'hardenedSkin', name: 'Hardened Skin', description: 'Adds extra defense against blades.', requires: { skill: 25 } },
            { id: 'lastStand', name: 'Last Stand', description: 'Gain bonus defense while below half health.', requires: { skill: 50, level: 5 } },
        ],
    },
    {
        skillId: 'electronics',
        abilities: [
            { id: 'quickRewire', name: 'Quick Rewire', description: 'Bypass a locked door in half the time.', requires: { skill: 25, stat: { id: 'intelligence', value: 10 } } },
            { id: 'juryRig', name: 'Jury Rig', description: 'Repair broken gear in the field.', requires: { skill: 50 } },
        ],
    },
    {
        skillId: 'cybersurgery',
        abilities: [
            { id: 'cleanInstall', name: 'Clean Install', description: 'Implants you fit need no recovery time.', requires: { skill: 25, stat: { id: 'intelligence', value: 12 } } },
            { id: 'fieldSurgeon', name: 'Field Surgeon', description: 'Med patches heal 50% more in your hands.', requires: { skill: 50, level: 8 } },
        ],
    },
    {
        skillId: 'persuasion',
        abilities: [
            { id: 'silverTongue', name: 'Silver Tongue', description: 'Prices drop 10% when you do the talking.', requires: { skill: 25, stat: { id: 'charisma', value: 10 } } },
            { id: 'callingCard', name: 'Calling Card', description: 'Contacts always take your call first.', requires: { skill: 50 } },
        ],
    },
    {
        skillId: 'intrusionCoding',
        abilities: [
            { id: 'cleanEntry', name: 'Clean Entry', description: 'Intrusion programs cost 5 less bandwidth.', requires: { skill: 25, stat: { id: 'intelligence', value: 10 } } },
            { id: 'deepDive', name: 'Deep Dive', description: 'Stay jacked in twice as long.', requires: { skill: 50, level: 10 } },
        ],
    },
];

// The kinds of NPC, by id, in menu order.
const npcTypes = {
    unknown: { label: 'Unknown' },
    ai: { label: 'AI' },
    android: { label: 'Android' },
    civilian: { label: 'Civilian' },
    corporate: { label: 'Corporate' },
    cyborg: { label: 'Cyborg' },
    drone: { label: 'Drone' },
    fixer: { label: 'Fixer' },
    gang: { label: 'Gang Member' },
    hacker: { label: 'Hacker' },
    mercenary: { label: 'Mercenary' },
    mutant: { label: 'Mutant' },
    nomad: { label: 'Nomad' },
    police: { label: 'Police' },
    streetDoc: { label: 'Street Doc' },
};

// Sample characters, written as the little that makes each one different.
const samples = [
    {
        name: 'Vesper Kade', type: 'player', level: 14,
        stats: { strength: 5, dexterity: 11, constitution: 8, intelligence: 18, wisdom: 12, charisma: 9 },
        skills: { hacking: { intrusionCoding: 66, defenseCoding: 38 }, techSkills: { electronics: 52 } },
        abilities: ['cleanEntry', 'deepDive', 'quickRewire'], feats: ['widePipe'],
        spells: { intrusion: ['backdoor', 'bruteForce', 'dataSiphon'], countermeasures: ['firewall', 'traceBlock'] },
        learned: ['backdoor', 'bruteForce', 'firewall'],
        items: { wristDeck: 1, smartGoggles: 1, coolingGel: 3 },
        gear: { gearHead: 'smartGoggles', gearAccessory1: 'wristDeck' },
    },
    {
        name: 'Rook Halloran', type: 'player', level: 16,
        stats: { strength: 15, dexterity: 16, constitution: 13, intelligence: 7, wisdom: 8, charisma: 6 },
        skills: { closeCombat: { bladeCombat: 74, brawlingCombat: 40 }, bodyArmor: { subdermalArmor: 55 } },
        abilities: ['counterCut', 'bleeder', 'hardenedSkin', 'lastStand'], feats: ['fastHands', 'hardCase'],
        spells: {}, learned: [],
        items: { carbonKnife: 1, armoredCargos: 1, reflexChip: 1, medPatch: 3 },
        gear: { gearRightHand: 'carbonKnife', gearLegs: 'armoredCargos', gearAccessory1: 'reflexChip' },
    },
    {
        name: 'Juno Patch', type: 'player', level: 9,
        stats: { strength: 6, dexterity: 12, constitution: 10, intelligence: 15, wisdom: 12, charisma: 10 },
        skills: { techSkills: { cybersurgery: 58, chemistry: 30 }, sidearms: { pistolCombat: 27 } },
        abilities: ['cleanInstall', 'fieldSurgeon', 'doubleTap'], feats: [],
        spells: { medtech: ['painEditor', 'toxinFilter', 'nanoMend'] },
        learned: ['painEditor', 'toxinFilter'],
        items: { heavyPistol: 1, medPatch: 6, antitoxShot: 3 },
        gear: { gearLeftHand: 'heavyPistol' },
    },
    {
        name: 'Silas Crowe', type: 'player', level: 18,
        stats: { strength: 6, dexterity: 9, constitution: 8, intelligence: 13, wisdom: 12, charisma: 17 },
        skills: { socialSkills: { persuasion: 72, bribery: 60, etiquette: 45 }, streetSkills: { haggling: 66 } },
        abilities: ['silverTongue', 'callingCard'], feats: ['abilityPoints2'],
        spells: { socialEngineering: ['spoofId', 'deepfakeCall'] },
        learned: ['spoofId'],
        items: { heavyPistol: 1, signalJammer: 1, rationBar: 2 },
        gear: { gearRightHand: 'heavyPistol', gearAccessory1: 'signalJammer' },
    },
    {
        name: 'Nova Reyes', type: 'player', level: 11,
        stats: { strength: 6, dexterity: 13, constitution: 9, intelligence: 15, wisdom: 11, charisma: 8 },
        skills: { piloting: { carDriving: 44, flyerPiloting: 36 }, techSkills: { mechanics: 50, electronics: 31 } },
        abilities: ['quickRewire'], feats: ['widePipe'],
        spells: { droneControl: ['scoutDrone', 'turretLink', 'droneRelay'] },
        learned: ['scoutDrone', 'droneRelay'],
        items: { smartGoggles: 1, weaveLeggings: 1, wristDeck: 1, grappleLine: 1 },
        gear: { gearHead: 'smartGoggles', gearLegs: 'weaveLeggings', gearAccessory1: 'wristDeck' },
    },
    {
        name: 'Brick Mallory', type: 'player', level: 20,
        stats: { strength: 18, dexterity: 9, constitution: 17, intelligence: 6, wisdom: 8, charisma: 7 },
        skills: { longGuns: { shotgunCombat: 70, rifleCombat: 52 }, bodyArmor: { ballisticWeave: 68, ceramicPlating: 40 } },
        abilities: ['suppressingFire', 'longShot', 'layeredWeave', 'spreadTheHit'], feats: ['hardCase'],
        spells: {}, learned: [],
        items: { pumpShotgun: 1, riotHelmet: 1, armoredCargos: 1, medPatch: 4 },
        gear: { gearRightHand: 'pumpShotgun', gearHead: 'riotHelmet', gearLegs: 'armoredCargos' },
    },
    {
        name: 'Wren Kestrel', type: 'player', level: 7,
        stats: { strength: 6, dexterity: 16, constitution: 8, intelligence: 12, wisdom: 11, charisma: 9 },
        skills: { streetSkills: { lockpicking: 48, pickpocketing: 35, scavenging: 30 }, hacking: { ghostCoding: 33 } },
        abilities: ['goodSalvage'], feats: ['freeRunner'],
        spells: { ghost: ['ghostSignal', 'feedLoop', 'opticCamo'] },
        learned: ['ghostSignal', 'feedLoop', 'opticCamo'],
        items: { carbonKnife: 1, weaveLeggings: 1, grappleLine: 2, glowStick: 3 },
        gear: { gearLeftHand: 'carbonKnife', gearLegs: 'weaveLeggings' },
    },
    {
        npcType: 'corporate', name: 'Adele Voss', type: 'npc', level: 19,
        stats: { strength: 5, dexterity: 8, constitution: 9, intelligence: 15, wisdom: 12, charisma: 16 },
        skills: { socialSkills: { deception: 75, etiquette: 82 }, techSkills: {} },
        abilities: [], feats: ['coldBlooded'],
        spells: { socialEngineering: ['fakeOrder', 'rumorMill'] },
        learned: ['fakeOrder', 'rumorMill'],
        items: { signalJammer: 1, medPatch: 2 },
        gear: { gearAccessory1: 'signalJammer' },
    },
    {
        npcType: 'gang', name: 'Spanner', type: 'npc', level: 6,
        stats: { strength: 14, dexterity: 11, constitution: 12, intelligence: 6, wisdom: 7, charisma: 8 },
        skills: { closeCombat: { batonCombat: 45, brawlingCombat: 52 }, socialSkills: { intimidation: 40 } },
        abilities: [], feats: [],
        spells: {}, learned: [],
        items: { heavyPistol: 1, rationBar: 2 },
        gear: { gearRightHand: 'heavyPistol' },
    },
    {
        npcType: 'android', name: 'Unit Seven', type: 'npc', level: 12,
        stats: { strength: 15, dexterity: 14, constitution: 15, intelligence: 10, wisdom: 6, charisma: 5 },
        skills: { closeCombat: { brawlingCombat: 64 }, bodyArmor: { subdermalArmor: 70 } },
        abilities: ['hardenedSkin', 'lastStand'], feats: ['hardCase'],
        spells: {}, learned: [],
        items: {},
        gear: {},
    },
    {
        npcType: 'ai', name: 'Halcyon', type: 'npc', level: 25,
        stats: { strength: 3, dexterity: 10, constitution: 5, intelligence: 20, wisdom: 16, charisma: 11 },
        skills: { hacking: { intrusionCoding: 95, daemonCoding: 90, defenseCoding: 88 } },
        abilities: ['cleanEntry', 'deepDive'], feats: ['widePipe', 'coldBlooded'],
        spells: { combatDaemons: ['zap', 'synapseBurn', 'meltdown'], intrusion: ['rootAccess', 'logicBomb'] },
        learned: ['zap', 'synapseBurn', 'meltdown', 'rootAccess', 'logicBomb'],
        items: {},
        gear: {},
    },
    {
        npcType: 'streetDoc', name: 'Doc Okafor', type: 'npc', level: 15,
        stats: { strength: 6, dexterity: 12, constitution: 8, intelligence: 17, wisdom: 14, charisma: 8 },
        skills: { techSkills: { cybersurgery: 80, chemistry: 55 } },
        abilities: ['cleanInstall', 'fieldSurgeon'], feats: [],
        spells: { medtech: ['painEditor', 'nanoMend', 'traumaReboot'] },
        learned: ['painEditor', 'nanoMend', 'traumaReboot'],
        items: { medPatch: 10, antitoxShot: 5 },
        gear: {},
    },
    {
        npcType: 'drone', name: 'Hornet-9', type: 'npc', level: 4,
        stats: { strength: 5, dexterity: 18, constitution: 8, intelligence: 10, wisdom: 14, charisma: 1 },
        skills: { sidearms: { smgCombat: 50 } },
        abilities: [], feats: ['fastHands'],
        spells: {}, learned: [],
        items: {},
        gear: {},
    },
    {
        npcType: 'police', name: 'Sergeant Mara Calder', type: 'npc', level: 17,
        stats: { strength: 14, dexterity: 12, constitution: 14, intelligence: 9, wisdom: 10, charisma: 6 },
        skills: { sidearms: { pistolCombat: 68 }, bodyArmor: { ballisticWeave: 60 }, longGuns: {} },
        abilities: ['doubleTap', 'steadyAim', 'layeredWeave'], feats: ['coldBlooded'],
        spells: {}, learned: [],
        items: { heavyPistol: 1, riotShield: 1, riotHelmet: 1, medPatch: 2 },
        gear: { gearRightHand: 'heavyPistol', gearLeftHand: 'riotShield', gearHead: 'riotHelmet' },
    },
];

export const cyberpunkPack = { spells, skills, items, feats, effects, abilities, npcTypes, samples };
