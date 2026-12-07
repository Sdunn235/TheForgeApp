import Collection from '@/models/Collection.js';
import EntryGroup from '@/models/EntryGroup.js';
import Inventory from '@/models/Inventory.js';
import Stat from '@/models/Stat.js';
import Skill from '@/models/Skill.js';
import Spell from '@/models/Spell.js';
import Item from '@/models/Item.js';
import Effect from '@/models/Effect.js';
import Feat from '@/models/Feat.js';
import World from '@/models/World.js';
import { findById, removeFrom } from '@/helpers/lists.js';

/**
 * One character: everything about them, and every rule for changing them.
 * MVVM's Model: it knows the facts and the rules, and nothing about how a
 * page shows them (no Bootstrap classes in here).
 *
 * The forge holds ONE Character and asks it to change itself, always in
 * matching pairs (addFeat / removeFeat, addItem / removeItem...).
 *
 * Built by composition: a character HAS stats, collections of skills,
 * effects, feats and spells, and an Inventory. Each of those looks after
 * its own list.
 *
 * Never used on its own: a character is always a Player or an Npc (the
 * subclasses), which add the fields that differ between the two.
 */
export default class Character {
    /**
     * The type's id. Each subclass sets its own (Player.type = 'player');
     * this one is never used, because no plain Character is ever made.
     * static means it belongs to the class, not to each object.
     */
    static type = '';

    /**
     * The type's readable name. Set by each subclass, like type.
     */
    static label = '';

    /**
     * The lowest and highest level a character can be.
     */
    static LEVEL = { min: 1, max: 50 };

    /**
     * Stat points: what a level 1 character starts with, and what each
     * level after it adds.
     */
    static STAT_POINTS = { base: 60, perLevel: 1 };

    /**
     * Ability points: what every character starts with, and one more every
     * this many levels. Points feats add their amount on top.
     */
    static ABILITY_POINTS = { base: 2, perLevels: 5 };

    /**
     * HP, MP and SP, by id. termKey is the World term that names it
     * (health: "Health (HP)"). recipe is its maths, written as data so the
     * same recipe works out the ceiling (vitalMax) AND the formula in words
     * (the forge's hover text): each attribute times its number, plus the
     * level times its number.
     *   HP = Constitution × 3 + Level × 2
     *   MP = Wisdom × 2 + Level
     *   SP = Dexterity × 2 + Constitution + Level
     * fillClass is the forge's bar colour, badgeClass the roster's badge.
     */
    static VITALS = {
        hp: { termKey: 'health', recipe: { stats: { constitution: 3 }, level: 2 }, fillClass: 'range-health', badgeClass: 'text-bg-health' },
        mp: { termKey: 'mana', recipe: { stats: { wisdom: 2 }, level: 1 }, fillClass: 'range-mana', badgeClass: 'text-bg-mana' },
        sp: { termKey: 'stamina', recipe: { stats: { dexterity: 2, constitution: 1 }, level: 1 }, fillClass: 'range-stamina', badgeClass: 'text-bg-stamina' },
    };

    /**
     * A vital's formula in words, in the open World's words:
     * "HP = Constitution × 3 + Level × 2". A number 1 isn't written.
     *
     * @param {string} id hp, mp, or sp.
     * @returns {string}
     */
    static vitalFormula(id) {
        const vital = Character.VITALS[id];
        const times = (word, number) => (number === 1 ? word : word + ' × ' + number);
        const parts = Object.entries(vital.recipe.stats).map(([statId, number]) => times(Stat.labelFor(statId), number));

        parts.push(times('Level', vital.recipe.level));

        return World.current.termShort(vital.termKey) + ' = ' + parts.join(' + ');
    }

    /**
     * Builds a character from saved plain data, rebuilding every part as its
     * own model. Leave it out for a brand-new character: every list starts
     * empty and the vitals start full.
     *
     * @param {Object} [saved={}] A character as toFirestore() wrote it.
     */
    constructor(saved = {}) {
        // null = not saved yet. Firestore hands out the id on the first save.
        this.id = saved.id ?? null;
        this.name = saved.name || '';
        // The account that owns it (its Firebase uid). The rules check this:
        // a Player can read and change only their own characters.
        this.ownerId = saved.ownerId || '';
        // Hidden from the other Players. Shown unless someone hid it: the
        // owner can hide their own, the Creator can hide any.
        this.hidden = saved.hidden === true;
        this.stats = saved.stats === undefined ? Stat.starting() : saved.stats.map((stat) => new Stat(stat));
        this.skillCategories = new Collection(
            (saved.skillCategories || []).map((category) => new EntryGroup(category, Skill)),
        );
        this.learnedAbilities = (saved.learnedAbilities || []).slice();
        this.effects = new Collection((saved.effects || []).map((effect) => new Effect(effect)));
        this.feats = new Collection((saved.feats || []).map((feat) => new Feat(feat)));
        // Every school the World has always exists; a school only
        // differs in what it holds
        this.spellSchools = (saved.spellSchools || Spell.groups.map((school) => ({ id: school.id })))
            .map((school) => new EntryGroup(school, Spell));
        this.learnedSpells = (saved.learnedSpells || []).slice();
        this.inventory = new Inventory(saved.inventory || [], saved.gearSlots);
        this.savedAt = saved.savedAt || '';

        // The defaults first, then whatever was saved on top of them
        this.vitals = { level: 1, hp: 0, mp: 0, sp: 0, ...saved.vitals };

        if (saved.vitals === undefined) {
            this.fillVitals();
        }

        // "You may take more, never fewer": at least what the levels earn
        this.featAllowance = Math.max(saved.featAllowance || 0, this.featsEarned);
    }

    // --- Type ----------------------------------------------------------------

    /**
     * Read from the class, so it can't be changed on one object by mistake
     * (the teacher's Book pattern). this.constructor is the class the object
     * was made from: Player or Npc.
     *
     * @returns {string} 'player' or 'npc'.
     */
    get type() {
        return this.constructor.type;
    }

    /**
     * @returns {string} "Player" or "NPC".
     */
    get typeLabel() {
        return this.constructor.label;
    }

    /**
     * The grey badge on the roster. Each subclass says what goes there.
     *
     * @returns {string}
     */
    get tagLabel() {
        return '';
    }

    /**
     * Has the first step of the forge been filled in? Every character needs
     * a name; each subclass adds what else it needs.
     *
     * @returns {boolean}
     */
    get isComplete() {
        return this.name.trim() !== '';
    }

    // --- Stats and vitals ----------------------------------------------------

    /**
     * @returns {number}
     */
    get level() {
        return this.vitals.level;
    }

    /**
     * One attribute's value by id.
     *
     * @param {string} id 'strength', 'wisdom'...
     * @returns {number} The value, or 0 if there is no such stat.
     */
    statValue(id) {
        const stat = findById(this.stats, id);

        return stat === undefined ? 0 : stat.value;
    }

    /**
     * One vital's ceiling, worked out from its recipe (see VITALS).
     *
     * @param {string} id hp, mp, or sp.
     * @returns {number}
     */
    vitalMax(id) {
        const recipe = Character.VITALS[id].recipe;
        let max = this.level * recipe.level;

        for (const [statId, number] of Object.entries(recipe.stats)) {
            max += this.statValue(statId) * number;
        }

        return max;
    }

    /**
     * Each vital's ceiling, by id: { hp: 32, mp: 20, sp: 25 }.
     *
     * @returns {Object}
     */
    get vitalMaxes() {
        return { hp: this.vitalMax('hp'), mp: this.vitalMax('mp'), sp: this.vitalMax('sp') };
    }

    /**
     * HP / MP / SP, each with everything a page needs to show it: the
     * forge's sliders and the roster's badges both read this one list.
     * label is the open World's short name (HP, or VT in Gothic Horror).
     *
     * @returns {{id: string, label: string, formula: string, fillClass: string, badgeClass: string, value: number, max: number}[]}
     */
    get vitalBars() {
        return Object.entries(Character.VITALS).map(([id, vital]) => ({
            id: id,
            label: World.current.termShort(vital.termKey),
            formula: Character.vitalFormula(id),
            fillClass: vital.fillClass,
            badgeClass: vital.badgeClass,
            value: this.vitals[id],
            max: this.vitalMaxes[id],
        }));
    }

    /**
     * Set every vital to its ceiling. A new character starts at full health.
     */
    fillVitals() {
        for (const [id, max] of Object.entries(this.vitalMaxes)) {
            this.vitals[id] = max;
        }
    }

    /**
     * Pull every vital back under its ceiling. Called when a ceiling drops
     * (drop a level and the HP ceiling drops with it).
     */
    clampVitals() {
        for (const [id, max] of Object.entries(this.vitalMaxes)) {
            this.vitals[id] = Math.min(this.vitals[id], max);
        }
    }

    /**
     * The stat point pool. It grows with level.
     *
     * @returns {number}
     */
    get statPointsBudget() {
        return Character.STAT_POINTS.base + (this.level - 1) * Character.STAT_POINTS.perLevel;
    }

    /**
     * @returns {number} Points used across all six stats.
     */
    get statPointsSpent() {
        let spent = 0;

        for (const stat of this.stats) {
            spent += stat.spent;
        }

        return spent;
    }

    /**
     * @returns {number} Points still to spend. Negative means over budget.
     */
    get statPointsLeft() {
        return this.statPointsBudget - this.statPointsSpent;
    }

    // --- Effects (buffs and debuffs) -----------------------------------------

    /**
     * @param {string} kind 'buff' or 'debuff'.
     * @returns {Effect[]} The effects of that kind on this character.
     */
    effectsOfKind(kind) {
        return this.effects.filter((effect) => effect.kind === kind);
    }

    /**
     * @param {string} kind 'buff' or 'debuff'.
     * @returns {Object[]} Library effects of that kind this character doesn't have.
     */
    availableEffects(kind) {
        return this.effects.missingFrom(Effect.library.filter((entry) => entry.kind === kind));
    }

    /**
     * @param {Object} libraryEffect An entry from Effect.library.
     */
    addEffect(libraryEffect) {
        this.effects.add(new Effect(libraryEffect));
    }

    /**
     * @param {Effect} effect One of this character's effects.
     */
    removeEffect(effect) {
        this.effects.remove(effect);
    }

    // --- Skills --------------------------------------------------------------

    /**
     * @returns {Object[]} Library categories this character doesn't have yet.
     */
    get availableCategories() {
        return this.skillCategories.missingFrom(Skill.groups);
    }

    /**
     * A category from the Library, empty until skills are added to it.
     *
     * @param {Object} libraryCategory An entry from Skill.groups.
     */
    addCategory(libraryCategory) {
        this.skillCategories.add(new EntryGroup(libraryCategory, Skill));
    }

    /**
     * Drops the category and every skill in it.
     *
     * @param {EntryGroup} category One of this character's categories.
     */
    removeCategory(category) {
        this.skillCategories.remove(category);
    }

    /**
     * The skills a category could still add.
     *
     * @param {EntryGroup} category One of this character's categories.
     * @returns {Object[]}
     */
    availableSkills(category) {
        const source = findById(Skill.groups, category.id);

        return source === undefined ? [] : category.missingFrom(source.skills);
    }

    /**
     * @param {EntryGroup} category
     * @param {Object}     librarySkill An entry from Skill.library.
     * @param {number}     [value]      The starting score. Left out: the
     *                                  bottom of the range (a new skill).
     */
    addSkill(category, librarySkill, value) {
        category.add(new Skill(librarySkill, value));
    }

    /**
     * @param {EntryGroup} category The category the skill is in.
     * @param {Skill}      skill
     */
    removeSkill(category, skill) {
        category.remove(skill);
    }

    // --- Abilities -----------------------------------------------------------

    /**
     * Every learned ability as its full catalog entry, so the roster shows
     * names rather than ids.
     *
     * @returns {Object[]}
     */
    get abilities() {
        return Skill.abilityLibrary.filter((ability) => this.learnedAbilities.includes(ability.id));
    }

    /**
     * Ability points the character has: the base, one more every
     * ABILITY_POINTS.perLevels levels, and each points feat's amount.
     *
     * @returns {number}
     */
    get abilityPointsBudget() {
        let fromFeats = 0;

        for (const feat of this.feats.items) {
            fromFeats += feat.amount;
        }

        return Character.ABILITY_POINTS.base + Math.floor(this.level / Character.ABILITY_POINTS.perLevels) + fromFeats;
    }

    /**
     * @returns {number} Points still free. Each learned ability uses one.
     *                   Negative means over budget (a level or a points
     *                   feat was taken away).
     */
    get abilityPointsLeft() {
        return this.abilityPointsBudget - this.abilities.length;
    }

    /**
     * @param {Object} ability
     * @returns {boolean}
     */
    isLearned(ability) {
        return this.learnedAbilities.includes(ability.id);
    }

    /**
     * Which requirements are not met yet, in words. An empty list means the
     * ability can be learned. The skill's points always count; the
     * attribute only if the ability names one (stat is not '').
     *
     * @param {Skill}  skill   The skill the ability belongs to.
     * @param {Object} ability A Library ability.
     * @returns {string[]} e.g. ["Mining 25", "Level 5"].
     */
    abilityBlockers(skill, ability) {
        const blockers = [];

        if (skill.value < ability.skillPoints) {
            blockers.push(skill.name + ' ' + ability.skillPoints);
        }

        if (ability.stat && this.statValue(ability.stat) < ability.statValue) {
            const stat = findById(this.stats, ability.stat);

            blockers.push((stat === undefined ? ability.stat : stat.label) + ' ' + ability.statValue);
        }

        if (this.level < ability.level) {
            blockers.push('Level ' + ability.level);
        }

        if (!this.isLearned(ability) && this.abilityPointsLeft <= 0) {
            blockers.push('a free ' + World.current.termOne('abilities').toLowerCase() + ' point');
        }

        return blockers;
    }

    /**
     * @param {Skill}  skill
     * @param {Object} ability
     * @returns {boolean}
     */
    canLearn(skill, ability) {
        return this.abilityBlockers(skill, ability).length === 0;
    }

    /**
     * Learn or unlearn. Unlearning is always allowed; only learning is
     * gated, so requirements drifting out of reach never trap an ability on.
     *
     * @param {Skill}  skill
     * @param {Object} ability
     */
    toggleAbility(skill, ability) {
        if (this.isLearned(ability)) {
            removeFrom(this.learnedAbilities, ability.id);
        } else if (this.canLearn(skill, ability)) {
            this.learnedAbilities.push(ability.id);
        }
    }

    // --- Feats ---------------------------------------------------------------

    /**
     * @returns {number} Slots the levels have paid for.
     */
    get featsEarned() {
        return Feat.earnedFor(this.level);
    }

    /**
     * @returns {number} Slots allowed above what the levels earned.
     */
    get featsBonus() {
        return this.featAllowance - this.featsEarned;
    }

    /**
     * @returns {number} Slots still open. Negative means too many feats.
     */
    get featsLeft() {
        return this.featAllowance - this.feats.count;
    }

    /**
     * Levelling up can raise the floor past the allowance, so push the
     * allowance up with it. The vitals clamp in reverse.
     */
    keepFeatAllowance() {
        this.featAllowance = Math.max(this.featAllowance, this.featsEarned);
    }

    /**
     * @param {string} kind 'points' or 'special'.
     * @returns {Object[]} Library feats of that kind this character doesn't have.
     */
    availableFeats(kind) {
        return this.feats.missingFrom(Feat.library.filter((entry) => entry.kind === kind));
    }

    /**
     * @returns {number} How many feats sit in a slot the levels paid for.
     */
    get featsInEarnedSlots() {
        return this.feats.filter((feat) => feat.isEarned).length;
    }

    /**
     * Add a feat from the Library. It takes an earned slot while the levels
     * still pay for one, and a bonus slot after that.
     *
     * @param {Object} libraryFeat An entry from Feat.library.
     */
    addFeat(libraryFeat) {
        const slot = this.featsInEarnedSlots < this.featsEarned ? 'earned' : 'bonus';

        this.feats.add(new Feat(libraryFeat, slot));
    }

    /**
     * @param {Feat} feat One of this character's feats.
     */
    removeFeat(feat) {
        this.feats.remove(feat);
    }

    // --- Spells --------------------------------------------------------------

    /**
     * How many spells the spellbook holds: Intelligence + Level.
     *
     * @returns {number}
     */
    get spellsKnown() {
        return this.statValue('intelligence') + this.level;
    }

    /**
     * @returns {number} Room left in the spellbook.
     */
    get spellsLeft() {
        return this.spellsKnown - this.learnedSpells.length;
    }

    /**
     * Every learned spell, found in the character's own schools, so a spell
     * keeps whatever level and cost it was saved with.
     *
     * @returns {Spell[]}
     */
    get spellbook() {
        return this.spellSchools
            .flatMap((school) => school.items)
            .filter((spell) => this.learnedSpells.includes(spell.id));
    }

    /**
     * The spells a school could still add.
     *
     * @param {EntryGroup} school
     * @returns {Object[]}
     */
    availableSpells(school) {
        const source = findById(Spell.groups, school.id);

        return source === undefined ? [] : school.missingFrom(source.spells);
    }

    /**
     * @param {EntryGroup} school
     * @param {Object}     librarySpell An entry from Spell.library.
     */
    addSpell(school, librarySpell) {
        school.add(new Spell(librarySpell));
    }

    /**
     * Losing a spell also takes it out of the spellbook.
     *
     * @param {EntryGroup} school
     * @param {Spell}      spell
     */
    removeSpell(school, spell) {
        school.remove(spell);
        removeFrom(this.learnedSpells, spell.id);
    }

    /**
     * @param {Spell} spell
     * @returns {boolean}
     */
    isSpellLearned(spell) {
        return this.learnedSpells.includes(spell.id);
    }

    /**
     * Learn or forget. Forgetting is always allowed; learning stops when the
     * spellbook is full, so an Intelligence drop never traps a spell.
     *
     * @param {Spell} spell
     */
    toggleSpell(spell) {
        if (this.isSpellLearned(spell)) {
            removeFrom(this.learnedSpells, spell.id);
        } else if (this.spellsLeft > 0) {
            this.learnedSpells.push(spell.id);
        }
    }

    // --- Items ---------------------------------------------------------------

    /**
     * @returns {Object[]} Library items not already in the bag.
     */
    get availableItems() {
        return this.inventory.missingFrom(Item.library);
    }

    /**
     * @param {Object} libraryItem An entry from Item.library.
     * @param {number} [qty]       How many. Left out: the smallest stack.
     */
    addItem(libraryItem, qty) {
        this.inventory.add(new Item(libraryItem, qty));
    }

    /**
     * Drop an item. It comes off any gear slot first (Inventory.remove).
     *
     * @param {Item} item One of this character's items.
     */
    removeItem(item) {
        this.inventory.remove(item);
    }

    /**
     * Put an item in a gear slot, or '' to empty it.
     *
     * @param {Object} slot   One of this.inventory.gearSlots.
     * @param {string} itemId
     */
    equip(slot, itemId) {
        this.inventory.equip(slot, itemId);
    }

    /**
     * @returns {Object[]} The gear slots with item names, for the roster.
     */
    get gear() {
        return this.inventory.gear;
    }

    // --- Saving and copying --------------------------------------------------

    /**
     * The plain data that is saved, downloaded, and copied: the teacher's
     * toFirestore pattern. Each part saves itself (stat.toFirestore(),
     * feat.toFirestore()...), so this only puts them together. Lists are
     * copied, so the saved data never shares a list with the character.
     *
     * The id is not in here: Firestore keeps a document's id outside its
     * data. Subclasses add their own fields on top (see Player).
     *
     * hidden is always saved (true or false): a Player's query asks for
     * hidden == false, and Firestore skips documents missing the field.
     *
     * @returns {Object}
     */
    toFirestore() {
        return {
            type: this.type,
            name: this.name,
            ownerId: this.ownerId,
            hidden: this.hidden,
            vitals: { ...this.vitals },
            stats: this.stats.map((stat) => stat.toFirestore()),
            skillCategories: this.skillCategories.items.map((category) => category.toFirestore()),
            learnedAbilities: this.learnedAbilities.slice(),
            feats: this.feats.items.map((feat) => feat.toFirestore()),
            featAllowance: this.featAllowance,
            spellSchools: this.spellSchools.map((school) => school.toFirestore()),
            learnedSpells: this.learnedSpells.slice(),
            inventory: this.inventory.items.map((item) => item.toFirestore()),
            gearSlots: this.inventory.gearSlots.map((slot) => ({ id: slot.id, equipped: slot.equipped })),
            effects: this.effects.items.map((effect) => effect.toFirestore()),
            savedAt: this.savedAt,
        };
    }

    /**
     * The same character as another type (the forge's Player / NPC radio).
     * A new character is built from this one's saved data, so every list
     * and entry is its own. Fields only the old type had (an NPC's creature type)
     * are left behind. The id comes across, so an edit still saves in place.
     *
     * @param {Function} CharacterClass Player or Npc.
     * @returns {Character}
     */
    convertTo(CharacterClass) {
        const copy = new CharacterClass(this.toFirestore());

        copy.id = this.id;

        return copy;
    }
}