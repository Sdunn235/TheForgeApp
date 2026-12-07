// The Gothic Horror starter pack: fog, candlelight and things that hunt
// at night. It has the same parts as the Fantasy pack, renamed for the
// genre: rites instead of spells, gifts instead of feats, afflictions
// instead of effects, and resolve instead of mana.
export const gothicHorrorPack = {
    // Every rite the world offers, grouped by occult tradition
    spells: [
        {
            id: 'sanctity', name: 'Sanctity', spells: [
                { id: 'blessedCandle', name: 'Blessed Candle', level: 0, cost: 5, description: 'A candle whose light keeps lesser spirits at a distance.' },
                { id: 'litanyOfMercy', name: 'Litany of Mercy', level: 1, cost: 10, description: 'A whispered prayer that closes wounds and steadies the heart.' },
                { id: 'consecrateGround', name: 'Consecrate Ground', level: 2, cost: 20, description: 'Make a room holy ground the unclean cannot easily enter.' },
                { id: 'rebukeTheUnquiet', name: 'Rebuke the Unquiet', level: 3, cost: 30, description: 'Drive back the undead with a raised symbol and a firm word.' },
                { id: 'lastRites', name: 'Last Rites', level: 5, cost: 50, description: 'Lay a restless soul to rest for good.' },
            ]
        },
        {
            id: 'hemomancy', name: 'Hemomancy', spells: [
                { id: 'bloodScent', name: 'Blood Scent', level: 1, cost: 10, description: 'Follow the trail of anyone whose blood you have touched.' },
                { id: 'crimsonThread', name: 'Crimson Thread', level: 2, cost: 15, description: 'Bind two people so one feels what the other feels.' },
                { id: 'sanguineMend', name: 'Sanguine Mend', level: 2, cost: 20, description: "Spend your own strength to close another's wounds." },
                { id: 'veinlock', name: 'Veinlock', level: 3, cost: 30, description: 'Seize a creature by its blood and hold it still.' },
                { id: 'bloodPact', name: 'Blood Pact', level: 4, cost: 45, description: 'Seal a promise that the blood itself will keep.' },
            ]
        },
        {
            id: 'warding', name: 'Warding', spells: [
                { id: 'saltCircle', name: 'Salt Circle', level: 0, cost: 5, description: 'A ring of salt that nothing unnatural can cross.' },
                { id: 'ironThreshold', name: 'Iron Threshold', level: 1, cost: 10, description: 'Iron over a doorway bars shapeshifters from passing.' },
                { id: 'witchBottle', name: 'Witch Bottle', level: 2, cost: 20, description: 'A buried bottle catches curses meant for the house.' },
                { id: 'silverSeal', name: 'Silver Seal', level: 3, cost: 30, description: 'Seal a door or coffin so nothing inside can open it.' },
                { id: 'sanctumWard', name: 'Sanctum Ward', level: 5, cost: 50, description: 'Turn a whole house into a fortress against the night.' },
            ]
        },
        {
            id: 'spiritualism', name: 'Spiritualism', spells: [
                { id: 'tableRapping', name: 'Table Rapping', level: 0, cost: 5, description: 'Ask the dead simple questions, answered in knocks.' },
                { id: 'automaticWriting', name: 'Automatic Writing', level: 1, cost: 10, description: 'Let a spirit guide your pen to write what it knows.' },
                { id: 'spiritCabinet', name: 'Spirit Cabinet', level: 2, cost: 20, description: 'Call a ghost into a closed cabinet to be questioned.' },
                { id: 'ectoplasmicHand', name: 'Ectoplasmic Hand', level: 3, cost: 25, description: 'A pale hand of spirit-stuff grips or pushes at range.' },
                { id: 'seanceCircle', name: 'Seance Circle', level: 4, cost: 40, description: 'Join hands with others to call a named spirit to speak.' },
            ]
        },
        {
            id: 'hexcraft', name: 'Hexcraft', spells: [
                { id: 'evilEye', name: 'Evil Eye', level: 0, cost: 5, description: 'A hard look that spoils the next thing they try.' },
                { id: 'crossedPath', name: 'Crossed Path', level: 1, cost: 10, description: 'A mark chalked on the road turns travelers aside.' },
                { id: 'poppetCurse', name: 'Poppet Curse', level: 2, cost: 20, description: 'Trouble a person through a doll made with their hair.' },
                { id: 'withering', name: 'Withering', level: 3, cost: 30, description: 'Milk sours, crops fail and strength fades around the target.' },
                { id: 'hagRide', name: 'Hag Ride', level: 4, cost: 40, description: "Sit on a sleeper's chest and steal their rest." },
            ]
        },
        {
            id: 'alchemy', name: 'Alchemy', spells: [
                { id: 'phosphorLight', name: 'Phosphor Light', level: 0, cost: 5, description: 'A glowing powder that lights a room without flame.' },
                { id: 'elixirOfVigor', name: 'Elixir of Vigor', level: 2, cost: 15, description: 'A bitter tonic that keeps you awake and strong all night.' },
                { id: 'aquaFortis', name: 'Aqua Fortis', level: 2, cost: 20, description: 'A biting acid that eats through locks and chains.' },
                { id: 'silverTransmute', name: 'Silver Transmute', level: 3, cost: 30, description: 'Turn the edge of a weapon to silver for a time.' },
                { id: 'philosophersAsh', name: "Philosopher's Ash", level: 5, cost: 55, description: 'A grey ash that crumbles the undead it touches.' },
            ]
        },
        {
            id: 'oneiromancy', name: 'Oneiromancy', spells: [
                { id: 'lullaby', name: 'Lullaby', level: 0, cost: 5, description: 'A soft tune that soothes a frightened mind.' },
                { id: 'dreamOmen', name: 'Dream Omen', level: 1, cost: 10, description: 'Sleep on a question and wake with a clue.' },
                { id: 'nightmare', name: 'Nightmare', level: 2, cost: 20, description: 'Send a dream that leaves the target tired and shaken.' },
                { id: 'dreamWalk', name: 'Dream Walk', level: 3, cost: 30, description: "Step into a sleeper's dream and see what they fear." },
                { id: 'sleeplessWatch', name: 'Sleepless Watch', level: 4, cost: 40, description: 'Close a household to anything that enters through dreams.' },
            ]
        },
        {
            id: 'necrology', name: 'Necrology', spells: [
                { id: 'graveWhisper', name: 'Grave Whisper', level: 0, cost: 5, description: 'Hear the last words a body spoke.' },
                { id: 'corpseCandle', name: 'Corpse Candle', level: 1, cost: 10, description: 'A ghostly light that leads you to the nearest grave.' },
                { id: 'boneReading', name: 'Bone Reading', level: 2, cost: 15, description: 'Read old bones to learn how and when they died.' },
                { id: 'stillHeart', name: 'Still Heart', level: 3, cost: 30, description: 'Seem dead to anything that hunts by heartbeat.' },
                { id: 'raiseTheWatcher', name: 'Raise the Watcher', level: 5, cost: 50, description: 'Wake a body to stand guard and tell what it sees.' },
            ]
        },
    ],
    // Every skill the world offers, grouped by category
    skills: [
        {
            id: 'investigation',
            name: 'Investigation',
            skills: [
                { id: 'searching', name: 'Searching', description: 'Turning a room over for what was meant to stay hidden.' },
                { id: 'shadowing', name: 'Shadowing', description: 'Following someone through the fog without being seen.' },
                { id: 'interrogation', name: 'Interrogation', description: 'Getting the truth from someone who would rather lie.' },
                { id: 'forensics', name: 'Forensics', description: 'Reading a scene from stains, prints and ash.' },
                { id: 'archiveResearch', name: 'Archive Research', description: 'Finding the one useful page in a dusty library.' },
            ],
        },
        {
            id: 'occultLore',
            name: 'Occult Lore',
            skills: [
                { id: 'monsterLore', name: 'Monster Lore', description: 'What hunts at night, and what stops it.' },
                { id: 'folklore', name: 'Folklore', description: 'Village tales that turn out to be true.' },
                { id: 'deadLanguages', name: 'Dead Languages', description: 'Reading Latin, Greek and older tongues.' },
                { id: 'sigilReading', name: 'Sigil Reading', description: 'Knowing what a carved or painted symbol is for.' },
            ],
        },
        {
            id: 'firearms',
            name: 'Firearms',
            skills: [
                { id: 'revolverCombat', name: 'Revolver', description: 'Six shots, quick to draw, slow to reload.' },
                { id: 'rifleCombat', name: 'Rifle', description: 'Long shots from a steady rest.' },
                { id: 'shotgunCombat', name: 'Shotgun', description: 'A wide spread at close range.' },
                { id: 'flintlockCombat', name: 'Flintlock', description: "Grandfather's pistol, one shot and a cloud of smoke." },
            ],
        },
        {
            id: 'blades',
            name: 'Blades',
            skills: [
                { id: 'sabreCombat', name: 'Sabre', description: 'A curved cavalry blade for sweeping cuts.' },
                { id: 'swordCaneCombat', name: 'Sword Cane', description: 'A gentleman\'s blade, hidden until it is needed.' },
                { id: 'knifeCombat', name: 'Knife', description: 'Close, quick and quiet work.' },
                { id: 'stakeCombat', name: 'Stake', description: 'Driving sharpened wood where it counts.' },
            ],
        },
        {
            id: 'medicine',
            name: 'Medicine',
            skills: [
                { id: 'surgery', name: 'Surgery', description: 'Setting bones and stitching wounds by lamplight.' },
                { id: 'apothecary', name: 'Apothecary', description: 'Mixing tinctures, tonics and powders.' },
                { id: 'anatomy', name: 'Anatomy', description: 'Knowing how a body is built, and what is wrong with one.' },
                { id: 'nursing', name: 'Nursing', description: 'Keeping the sick alive through the long night.' },
                { id: 'alienism', name: 'Alienism', description: 'Treating troubled minds, as the asylum doctors do.' },
            ],
        },
        {
            id: 'highSociety',
            name: 'High Society',
            skills: [
                { id: 'etiquette', name: 'Etiquette', description: 'The right fork, the right bow, the right words.' },
                { id: 'cardPlay', name: 'Card Play', description: 'Winning at whist and reading the table.' },
                { id: 'ballroomDancing', name: 'Ballroom Dancing', description: 'A waltz is a fine place to ask a quiet question.' },
                { id: 'gossip', name: 'Gossip', description: 'Hearing who said what, and passing it along.' },
            ],
        },
        {
            id: 'streetcraft',
            name: 'Streetcraft',
            skills: [
                { id: 'lockpicking', name: 'Lockpicking', description: 'Opening what was meant to stay shut.' },
                { id: 'pickpocketing', name: 'Pickpocketing', description: 'Lifting a key or a letter unnoticed.' },
                { id: 'disguise', name: 'Disguise', description: 'Passing as a maid, a priest or a stranger.' },
                { id: 'rooftopRunning', name: 'Rooftop Running', description: 'Crossing the city over slate and chimney.' },
            ],
        },
        {
            id: 'fieldcraft',
            name: 'Fieldcraft',
            skills: [
                { id: 'tracking', name: 'Tracking', description: 'Reading prints in mud, moss and snow.' },
                { id: 'horsemanship', name: 'Horsemanship', description: 'Riding hard over the moors at night.' },
                { id: 'coachDriving', name: 'Coach Driving', description: 'Keeping a carriage on a bad road in the dark.' },
                { id: 'houndHandling', name: 'Hound Handling', description: 'Working dogs that can smell what you cannot see.' },
            ],
        },
        {
            id: 'rites',
            name: 'Rites',
            skills: [
                { id: 'sanctityCasting', name: 'Sanctity', description: 'Prayers and holy rites against the dark.' },
                { id: 'hemomancyCasting', name: 'Hemomancy', description: 'The old power that lives in the blood.' },
                { id: 'wardingCasting', name: 'Warding', description: 'Salt, iron and seals that keep things out.' },
                { id: 'spiritualismCasting', name: 'Spiritualism', description: 'Speaking with those who have passed.' },
                { id: 'hexcraftCasting', name: 'Hexcraft', description: 'Curses, charms and the evil eye.' },
            ],
        },
    ],
    // Everything that exists to pick up
    items: [
        { id: 'steelLinedHat', name: 'Steel-Lined Hat', slot: 'head', description: '+4 defense. A gentleman\'s hat with a hidden iron band.' },
        { id: 'mourningVeil', name: 'Mourning Veil', slot: 'head', description: '+2 defense. Ghosts are slow to notice a face they cannot see.' },
        { id: 'reinforcedGreatcoat', name: 'Reinforced Greatcoat', slot: 'body', description: '+5 defense. Heavy wool over a lining of steel strips.' },
        { id: 'waxedOilskin', name: 'Waxed Oilskin', slot: 'body', description: '+3 defense. Keeps out the rain and the worst of the claws.' },
        { id: 'serviceRevolver', name: 'Service Revolver', slot: 'hand', description: '+5 piercing damage. Six shots and a heavy trigger.' },
        { id: 'swordCane', name: 'Sword Cane', slot: 'hand', description: '+4 slashing damage. A walking stick with a narrow blade inside.' },
        { id: 'silverKnife', name: 'Silver Knife', slot: 'hand', description: '+3 piercing damage. Silvered steel bites what iron cannot.' },
        { id: 'bullseyeLantern', name: 'Bullseye Lantern', slot: 'hand', description: '+3 defense. A shuttered beam that drives the shadows back.' },
        { id: 'hunterBreeches', name: "Hunter's Breeches", slot: 'legs', description: '+4 defense. Leather-lined against teeth and claws.' },
        { id: 'tweedTrousers', name: 'Tweed Trousers', slot: 'legs', description: '+2 defense. Warm, quiet and fit for any parlor.' },
        { id: 'holySymbol', name: 'Holy Symbol', slot: 'accessory', description: 'Reduces damage from the undead by 10%.' },
        { id: 'mourningRing', name: 'Mourning Ring', slot: 'accessory', description: '+10 max resolve while worn.' },
        { id: 'grandfathersWatch', name: "Grandfather's Watch", slot: 'accessory', description: '+2 to notice danger. Its hands stop when something is near.' },
        { id: 'fieldDressing', name: 'Field Dressing', slot: 'consumable', description: 'Restores 50 health when used.' },
        { id: 'smellingSalts', name: 'Smelling Salts', slot: 'consumable', description: 'Restores 40 resolve when used.' },
        { id: 'holyWater', name: 'Holy Water', slot: 'consumable', description: '+8 damage to the undead when thrown.' },
        { id: 'wolfsbane', name: 'Wolfsbane', slot: 'consumable', description: 'Cures a werewolf bite if taken in time.' },
        { id: 'tallowCandle', name: 'Tallow Candle', slot: 'consumable', description: 'An hour of light against the dark.' },
        { id: 'silverBullets', name: 'Silver Bullets', slot: 'consumable', description: '+5 damage against werewolves, one shot each.' },
    ],
    // Every gift the world offers
    feats: [
        { id: 'abilityPoints2', name: '+2 Ability Points', kind: 'points', summary: 'two extra ability points', description: 'Two extra ability points to spend.' },
        { id: 'oldBlood', name: 'Old Blood', kind: 'special', summary: '+10 max HP', description: '+10 max HP. Your family has always been hard to kill.' },
        { id: 'steadyNerves', name: 'Steady Nerves', kind: 'special', summary: 'resist fear and dread', description: 'Resist fear and dread afflictions.' },
        { id: 'secondSight', name: 'Second Sight', kind: 'special', summary: 'see spirits and the hidden', description: 'See spirits and things that hide in plain sight.' },
        { id: 'lightSleeper', name: 'Light Sleeper', kind: 'special', summary: 'never caught asleep', description: 'You wake at the first sound and are never surprised in the night.' },
        { id: 'unshakenFaith', name: 'Unshaken Faith', kind: 'special', summary: '+15 max RS', description: '+15 max RS. Your faith holds when the candles go out.' },
    ],
    // Every affliction, good or bad, that can be put on a character
    effects: [
        { id: 'sanctified', name: 'Sanctified', kind: 'buff', duration: '10m', description: '+2 to all saving throws.' },
        { id: 'emboldened', name: 'Emboldened', kind: 'buff', duration: '15m', description: 'Immune to fear while active.' },
        { id: 'watchful', name: 'Watchful', kind: 'buff', duration: '10m', description: '+2 to notice hidden things.' },
        { id: 'fortified', name: 'Fortified', kind: 'buff', duration: '30m', description: '+5 max HP while active.' },
        { id: 'dread', name: 'Dread', kind: 'debuff', duration: '5m', description: '-2 to all checks while afraid.' },
        { id: 'bitten', name: 'Bitten', kind: 'debuff', duration: '30m', description: 'Lose 1 HP every minute until the bite is treated.' },
        { id: 'haunted', name: 'Haunted', kind: 'debuff', duration: '60m', description: 'Cannot rest; a spirit keeps you awake.' },
        { id: 'hexed', name: 'Hexed', kind: 'debuff', duration: '30m', description: 'All saving throws at -2.' },
    ],
    // What each skill unlocks, and what it takes to unlock it
    abilities: [
        {
            skillId: 'revolverCombat',
            abilities: [
                { id: 'fanTheHammer', name: 'Fan the Hammer', description: 'Fire two shots in the time it takes to fire one.', requires: { skill: 25, stat: { id: 'dexterity', value: 10 } } },
                { id: 'deadEye', name: 'Dead Eye', description: 'Shots at a target that is standing still never miss.', requires: { skill: 50, level: 5 } },
            ],
        },
        {
            skillId: 'sabreCombat',
            abilities: [
                { id: 'parryAndCut', name: 'Parry and Cut', description: 'After a successful parry, cut back at once.', requires: { skill: 25, stat: { id: 'dexterity', value: 8 } } },
                { id: 'cavalrySweep', name: 'Cavalry Sweep', description: 'Your swings also strike a second foe beside the first.', requires: { skill: 50, stat: { id: 'strength', value: 10 } } },
            ],
        },
        {
            skillId: 'stakeCombat',
            abilities: [
                { id: 'findTheHeart', name: 'Find the Heart', description: 'Stake strikes against the undead deal double damage.', requires: { skill: 25 } },
                { id: 'pinned', name: 'Pinned', description: 'A driven stake holds a vampire still until it is pulled out.', requires: { skill: 50, stat: { id: 'strength', value: 12 } } },
            ],
        },
        {
            skillId: 'searching',
            abilities: [
                { id: 'hiddenDrawer', name: 'Hidden Drawer', description: 'Find secret drawers and false walls more often.', requires: { skill: 25, stat: { id: 'intelligence', value: 8 } } },
                { id: 'telltaleSigns', name: 'Telltale Signs', description: 'Spot where something unnatural has passed.', requires: { skill: 50 } },
            ],
        },
        {
            skillId: 'monsterLore',
            abilities: [
                { id: 'knowTheWeakness', name: 'Know the Weakness', description: "Name a creature's weakness at first sight.", requires: { skill: 25, stat: { id: 'intelligence', value: 10 } } },
                { id: 'oldTales', name: 'Old Tales', description: 'Recall a ritual that can stop a creature for good.', requires: { skill: 50, level: 5 } },
            ],
        },
        {
            skillId: 'surgery',
            abilities: [
                { id: 'steadyHands', name: 'Steady Hands', description: 'Treating wounds restores 25% more health.', requires: { skill: 25 } },
                { id: 'drawTheVenom', name: 'Draw the Venom', description: 'Cure a bite before it can turn the victim.', requires: { skill: 50, stat: { id: 'wisdom', value: 10 } } },
            ],
        },
        {
            skillId: 'alienism',
            abilities: [
                { id: 'calmingWord', name: 'Calming Word', description: 'Talk a terrified ally out of dread.', requires: { skill: 25, stat: { id: 'charisma', value: 8 } } },
                { id: 'readTheMadness', name: 'Read the Madness', description: 'Learn what a troubled mind has seen.', requires: { skill: 50, level: 5 } },
            ],
        },
        {
            skillId: 'etiquette',
            abilities: [
                { id: 'openDoors', name: 'Open Doors', description: 'Be welcomed into any house of good standing.', requires: { skill: 25, stat: { id: 'charisma', value: 10 } } },
                { id: 'drawingRoomSpy', name: 'Drawing-Room Spy', description: 'Learn one secret at every party you attend.', requires: { skill: 50 } },
            ],
        },
        {
            skillId: 'lockpicking',
            abilities: [
                { id: 'quietPicks', name: 'Quiet Picks', description: 'Open locks without making a sound.', requires: { skill: 25, stat: { id: 'dexterity', value: 10 } } },
                { id: 'masterKey', name: 'Master Key', description: 'Open any lock in half the time.', requires: { skill: 50, level: 5 } },
            ],
        },
        {
            skillId: 'tracking',
            abilities: [
                { id: 'freshTrail', name: 'Fresh Trail', description: 'Tell how long ago a set of tracks was left.', requires: { skill: 25, stat: { id: 'wisdom', value: 8 } } },
                { id: 'moonlitTrail', name: 'Moonlit Trail', description: "Follow a werewolf's trail even across stone.", requires: { skill: 50 } },
            ],
        },
    ],
    // The kinds of NPC a character can be, by id, in menu order
    npcTypes: {
        unknown: { label: 'Unknown' },
        aristocrat: { label: 'Aristocrat' },
        automaton: { label: 'Automaton' },
        beast: { label: 'Beast' },
        clergy: { label: 'Clergy' },
        cultist: { label: 'Cultist' },
        demon: { label: 'Demon' },
        ghost: { label: 'Ghost' },
        ghoul: { label: 'Ghoul' },
        hunter: { label: 'Hunter' },
        revenant: { label: 'Revenant' },
        townsfolk: { label: 'Townsfolk' },
        vampire: { label: 'Vampire' },
        werewolf: { label: 'Werewolf' },
        witch: { label: 'Witch' },
    },
    // Sample characters, written as the little that makes each one different
    samples: [
        {
            name: 'Ezra Hallowell', type: 'player', level: 12,
            stats: { strength: 14, dexterity: 13, constitution: 12, intelligence: 8, wisdom: 10, charisma: 6 },
            skills: { firearms: { revolverCombat: 64, rifleCombat: 38 }, blades: { stakeCombat: 55 }, fieldcraft: { tracking: 40 } },
            abilities: ['fanTheHammer', 'deadEye', 'findTheHeart', 'freshTrail'], feats: ['oldBlood', 'steadyNerves'],
            spells: {}, learned: [],
            items: { steelLinedHat: 1, serviceRevolver: 1, hunterBreeches: 1, silverBullets: 12, fieldDressing: 3 },
            gear: { gearHead: 'steelLinedHat', gearRightHand: 'serviceRevolver', gearLegs: 'hunterBreeches' },
        },
        {
            name: 'Father Aldous Penhallow', type: 'player', level: 10,
            stats: { strength: 8, dexterity: 7, constitution: 10, intelligence: 12, wisdom: 16, charisma: 11 },
            skills: { rites: { sanctityCasting: 58, wardingCasting: 34 }, occultLore: { monsterLore: 41, deadLanguages: 50 } },
            abilities: ['knowTheWeakness'], feats: ['unshakenFaith'],
            spells: { sanctity: ['blessedCandle', 'litanyOfMercy', 'rebukeTheUnquiet'], warding: ['saltCircle'] },
            learned: ['blessedCandle', 'litanyOfMercy', 'rebukeTheUnquiet', 'saltCircle'],
            items: { holySymbol: 1, holyWater: 4, tallowCandle: 6 },
            gear: { gearAccessory1: 'holySymbol' },
        },
        {
            name: 'Dr. Cornelia Vane', type: 'player', level: 9,
            stats: { strength: 6, dexterity: 12, constitution: 9, intelligence: 16, wisdom: 13, charisma: 9 },
            skills: { medicine: { surgery: 66, anatomy: 52, apothecary: 30 }, blades: { knifeCombat: 22 } },
            abilities: ['steadyHands', 'drawTheVenom'], feats: ['lightSleeper'],
            spells: { alchemy: ['elixirOfVigor', 'aquaFortis'] }, learned: ['elixirOfVigor'],
            items: { silverKnife: 1, fieldDressing: 6, wolfsbane: 2 },
            gear: { gearLeftHand: 'silverKnife' },
        },
        {
            name: 'Madame Ondine Saltmarsh', type: 'player', level: 7,
            stats: { strength: 5, dexterity: 9, constitution: 8, intelligence: 11, wisdom: 15, charisma: 14 },
            skills: { rites: { spiritualismCasting: 47 }, highSociety: { gossip: 38, cardPlay: 25 } },
            abilities: [], feats: ['secondSight'],
            spells: { spiritualism: ['tableRapping', 'automaticWriting', 'spiritCabinet'] },
            learned: ['tableRapping', 'automaticWriting'],
            items: { mourningVeil: 1, smellingSalts: 3, tallowCandle: 4 },
            gear: { gearHead: 'mourningVeil' },
        },
        {
            name: 'Professor Silas Gaunt', type: 'player', level: 15,
            stats: { strength: 6, dexterity: 8, constitution: 9, intelligence: 19, wisdom: 14, charisma: 8 },
            skills: { occultLore: { monsterLore: 72, deadLanguages: 80, sigilReading: 55 }, investigation: { archiveResearch: 68 } },
            abilities: ['knowTheWeakness', 'oldTales'], feats: ['abilityPoints2'],
            spells: { necrology: ['graveWhisper', 'boneReading'], warding: ['saltCircle', 'witchBottle'] },
            learned: ['graveWhisper', 'boneReading', 'saltCircle', 'witchBottle'],
            items: { grandfathersWatch: 1, smellingSalts: 2 },
            gear: { gearAccessory1: 'grandfathersWatch' },
        },
        {
            name: 'Kit Larkspur', type: 'player', level: 6,
            stats: { strength: 7, dexterity: 17, constitution: 9, intelligence: 10, wisdom: 11, charisma: 10 },
            skills: { streetcraft: { lockpicking: 61, pickpocketing: 44, rooftopRunning: 35 }, blades: { knifeCombat: 39 } },
            abilities: ['quietPicks', 'masterKey'], feats: [],
            spells: {}, learned: [],
            items: { silverKnife: 1, tweedTrousers: 1, tallowCandle: 2 },
            gear: { gearLeftHand: 'silverKnife', gearLegs: 'tweedTrousers' },
        },
        {
            name: 'Captain Rowena Ashby', type: 'player', level: 18,
            stats: { strength: 15, dexterity: 13, constitution: 14, intelligence: 9, wisdom: 8, charisma: 6 },
            skills: { blades: { sabreCombat: 77 }, firearms: { rifleCombat: 52 }, fieldcraft: { horsemanship: 70 }, rites: {} },
            abilities: ['parryAndCut', 'cavalrySweep'], feats: ['oldBlood', 'steadyNerves'],
            spells: {}, learned: [],
            items: { swordCane: 1, bullseyeLantern: 1, hunterBreeches: 1, mourningRing: 1, holySymbol: 1, fieldDressing: 2 },
            gear: { gearRightHand: 'swordCane', gearLeftHand: 'bullseyeLantern', gearLegs: 'hunterBreeches', gearAccessory1: 'mourningRing', gearAccessory2: 'holySymbol' },
        },
        {
            npcType: 'vampire', name: 'Lady Seraphine Mordaunt', type: 'npc', level: 25,
            stats: { strength: 10, dexterity: 11, constitution: 9, intelligence: 12, wisdom: 7, charisma: 16 },
            skills: { highSociety: { etiquette: 90, ballroomDancing: 75 }, rites: { hemomancyCasting: 85 } },
            abilities: ['openDoors', 'drawingRoomSpy'], feats: ['oldBlood'],
            spells: { hemomancy: ['bloodScent', 'crimsonThread', 'veinlock', 'bloodPact'], oneiromancy: ['nightmare'] },
            learned: ['bloodScent', 'crimsonThread', 'veinlock', 'bloodPact', 'nightmare'],
            items: { mourningRing: 1 },
            gear: { gearAccessory1: 'mourningRing' },
        },
        {
            npcType: 'werewolf', name: 'Gideon Marlowe', type: 'npc', level: 14,
            stats: { strength: 17, dexterity: 13, constitution: 16, intelligence: 6, wisdom: 8, charisma: 5 },
            skills: { fieldcraft: { tracking: 82 }, blades: {} },
            abilities: ['freshTrail', 'moonlitTrail'], feats: ['oldBlood'],
            spells: {}, learned: [],
            items: { tweedTrousers: 1 },
            gear: { gearLegs: 'tweedTrousers' },
        },
        {
            npcType: 'ghost', name: 'The Weeping Bride', type: 'npc', level: 8,
            stats: { strength: 3, dexterity: 12, constitution: 5, intelligence: 10, wisdom: 14, charisma: 13 },
            skills: { rites: { spiritualismCasting: 60 } },
            abilities: [], feats: [],
            spells: { spiritualism: ['ectoplasmicHand'], oneiromancy: ['lullaby', 'dreamWalk'] },
            learned: ['ectoplasmicHand', 'lullaby', 'dreamWalk'],
            items: { mourningVeil: 1 },
            gear: { gearHead: 'mourningVeil' },
        },
        {
            npcType: 'cultist', name: 'Brother Malachi Crane', type: 'npc', level: 11,
            stats: { strength: 9, dexterity: 10, constitution: 10, intelligence: 13, wisdom: 9, charisma: 14 },
            skills: { rites: { hexcraftCasting: 54 }, occultLore: { sigilReading: 47 }, blades: { knifeCombat: 33 } },
            abilities: [], feats: [],
            spells: { hexcraft: ['evilEye', 'poppetCurse', 'withering'] },
            learned: ['evilEye', 'poppetCurse'],
            items: { silverKnife: 1, tallowCandle: 5 },
            gear: { gearRightHand: 'silverKnife' },
        },
        {
            npcType: 'witch', name: 'Granny Wren Hollis', type: 'npc', level: 16,
            stats: { strength: 5, dexterity: 8, constitution: 10, intelligence: 15, wisdom: 17, charisma: 9 },
            skills: { rites: { hexcraftCasting: 70, wardingCasting: 45 }, medicine: { apothecary: 62 } },
            abilities: [], feats: ['secondSight'],
            spells: { hexcraft: ['crossedPath', 'hagRide'], alchemy: ['phosphorLight', 'aquaFortis'], warding: ['witchBottle'] },
            learned: ['crossedPath', 'hagRide', 'phosphorLight', 'witchBottle'],
            items: { wolfsbane: 4, smellingSalts: 1 },
            gear: {},
        },
        {
            npcType: 'townsfolk', name: 'Superintendent Ambrose Fell', type: 'npc', level: 13,
            stats: { strength: 7, dexterity: 9, constitution: 9, intelligence: 17, wisdom: 12, charisma: 11 },
            skills: { medicine: { alienism: 74, surgery: 40 }, investigation: { interrogation: 50 } },
            abilities: ['calmingWord', 'readTheMadness', 'steadyHands'], feats: [],
            spells: { oneiromancy: ['dreamOmen', 'sleeplessWatch'] }, learned: ['dreamOmen'],
            items: { grandfathersWatch: 1, smellingSalts: 4 },
            gear: { gearAccessory1: 'grandfathersWatch' },
        },
        {
            npcType: 'revenant', name: 'Corporal Elias Dunmore', type: 'npc', level: 10,
            stats: { strength: 15, dexterity: 9, constitution: 17, intelligence: 6, wisdom: 8, charisma: 4 },
            skills: { firearms: { rifleCombat: 58 }, blades: { sabreCombat: 49 } },
            abilities: ['parryAndCut'], feats: ['steadyNerves'],
            spells: {}, learned: [],
            items: { serviceRevolver: 1 },
            gear: { gearRightHand: 'serviceRevolver' },
        },
    ],
};
