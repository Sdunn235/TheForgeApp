<script>
import AccordionPanel from '@/components/molecules/AccordionPanel.vue';
import ActionMenu from '@/components/molecules/ActionMenu.vue';
import AttributeChart from '@/components/molecules/AttributeChart.vue';
import BudgetBadge from '@/components/atoms/BudgetBadge.vue';
import ConfirmModal from '@/components/molecules/ConfirmModal.vue';
import EntryPanel from '@/components/organisms/EntryPanel.vue';
import RangeSlider from '@/components/molecules/RangeSlider.vue';
import SkillCard from '@/components/molecules/SkillCard.vue';
import SpellCard from '@/components/molecules/SpellCard.vue';
import StatCard from '@/components/molecules/StatCard.vue';
import StepNav from '@/components/molecules/StepNav.vue';
import ToggleButton from '@/components/atoms/ToggleButton.vue';
import vTooltip from '@/directives/tooltip.js';
import Player from '@/models/Player.js';
import Npc from '@/models/Npc.js';
import CharacterFactory from '@/models/CharacterFactory.js';
import Character from '@/models/Character.js';
import Feat from '@/models/Feat.js';
import Item from '@/models/Item.js';
import Effect from '@/models/Effect.js';
import { addMenu } from '@/helpers/menus.js';
import SkeletonCard from '@/components/atoms/SkeletonCard.vue';
import CharacterLibrary from '@/models/CharacterLibrary.js';
import WorldCollection from '@/firebase/WorldCollection.js';
import LibraryCollection from '@/firebase/LibraryCollection.js';
import CharacterCollection from '@/firebase/CharacterCollection.js';

// The forge: building or editing one character over six steps.
//
// The character being built is ONE object, a Player or an Npc
// (src/models). It knows its own rules: its ceilings, its budgets, what
// it may learn, how equipping works. The template asks it directly
// (character.statPointsLeft) and tells it what the player did
// (character.addFeat(...)).
//
// What is left on this page is the form itself: which step is showing,
// the menus and badges (how things look), saving, and leaving.
export default {
    components: {
        AccordionPanel,
        ActionMenu,
        AttributeChart,
        BudgetBadge,
        ConfirmModal,
        EntryPanel,
        RangeSlider,
        SkeletonCard,
        SkillCard,
        SpellCard,
        StatCard,
        StepNav,
        ToggleButton,
    },
    directives: {
        tooltip: vTooltip,
    },

    // props:   worldId = from the address (/worlds/:worldId/forge).
    props: {
        worldId: { type: String, required: true },
    },

    // inject:  From App.vue's provide. authUser = who is logged in.
    inject: ['authUser'],

    // data:    The character being built, and this page's own wording.
    data: function () {
        return {
            // loading = true until the World, its Library and the character are in
            loading: true,
            error: '',
            world: null,

            // The six steps of the form, in order. The tracker dots and the
            // step panels both read this, so adding a step is one entry here.
            // termKey = the World term that names the step (stepLabel)
            steps: [
                { id: 'character', label: 'Character' },
                { id: 'stats', label: 'Stats', termKey: 'attributes' },
                { id: 'skills', label: 'Skills', termKey: 'skills' },
                { id: 'abilities', label: 'Abilities', termKey: 'abilities' },
                { id: 'spells', label: 'Spells', termKey: 'spells' },
                { id: 'items', label: 'Items', termKey: 'items' },
            ],

            // Which step is showing. 0 is the first one.
            currentStep: 0,

            // The character being built or edited. A new one starts as a
            // Player; the radio on step 1 can turn it into an Npc. Its id is
            // null until Firestore saves it.
            character: new Player(),

            // The type ids, from the classes, so 'player' is never typed here
            types: {
                player: Player.type,
                npc: Npc.type,
            },

            // The alert under the form. Empty text means it stays hidden.
            message: {
                text: '',
                kind: 'alert-success',
            },

            // Hover text for the Level label. HP/MP/SP keep theirs on Character.VITALS.
            levelTooltip: 'Overall experience. Every ceiling below is worked out from this and your attributes.',

            // The Finish button's "are you sure". Keys match ConfirmModal's
            // props, so the page hands the whole object over at once.
            saveConfirm: {
                id: 'confirmSaveModal',
                title: 'Finish This Character?',
                message: 'This will save the character and take you back to the World\'s page.',
                confirmLabel: 'Save Character',
                cancelLabel: 'Keep Editing',
            },

            // The character as it was last saved (or loaded, or started),
            // written out as text (see snapshot). isDirty compares the
            // character now against it.
            savedState: '',

            // Leaving the forge, by any route. guardLeave remembers where the
            // player was going (leaveTo); a yes sets leaveApproved, and the
            // move happens once the pop-up has finished closing.
            leaveConfirm: {
                id: 'leavePageModal',
                title: 'Leave Character Design?',
                message: 'You will lose the changes since your last save. Are you sure you want to leave?',
                confirmLabel: 'Leave',
                cancelLabel: 'Keep Editing',
            },
            leaveTo: '',
            leaveApproved: false,

            // The Finish pop-up said yes. The save waits until the pop-up
            // has finished closing (afterSaveModal), because it leaves the page.
            finishConfirmed: false,

            // The creature types. Set again in load(), once the World's
            // pack is in use (a Cyberpunk World has corporates, not fey).
            npcTypes: Npc.TYPES,

            // Rules and lists the template reads. Never changed, so no copies.
            levelRange: Character.LEVEL,
            featsPerLevel: Feat.PER_LEVEL,
            abilityPoints: Character.ABILITY_POINTS,
            itemQtyRange: Item.QTY,
        };
    },

    computed: {
        // --- Who is here ----------------------------------------------------

        uid: function () {
            return this.authUser.id;
        },

        isMember: function () {
            return this.world !== null && this.world.isMember(this.uid);
        },

        // Only the Creator makes NPCs (the rules check it too)
        isCreator: function () {
            return this.world !== null && this.world.isCreator(this.uid);
        },

        // Anything changed since the last save? Only then does leaving ask
        // first, and only then does a step's Save write to Firestore.
        isDirty: function () {
            return this.snapshot() !== this.savedState;
        },

        // --- Character ----------------------------------------------------

        // The Player / NPC radio. A Player and an Npc are different classes,
        // so changing the type means swapping the object for one of the
        // other class, carrying everything they share across (convertTo).
        // get/set lets v-model work on it like an ordinary field.
        characterType: {
            get: function () {
                return this.character.type;
            },
            set: function (type) {
                this.character = this.character.convertTo(CharacterFactory.classFor(type));
            },
        },

        // --- The step tracker ---------------------------------------------

        // How full the tracker bar is, as a CSS width ("40%")
        progressPercent: function () {
            return this.dotLeft(this.currentStep);
        },

        // The same journey as a number from 0 to 100, for screen readers
        progressValue: function () {
            return this.currentStep / (this.steps.length - 1) * 100;
        },

        // The two effect columns, described rather than written out twice.
        // Each carries its own wording and colour, so the markup is one loop.
        effectGroups: function () {
            return [
                {
                    kind: 'buff',
                    title: this.t('buffs'),
                    badgeClass: Effect.KINDS.buff.badgeClass,
                    addLabel: 'Add ' + this.one('buffs').toLowerCase(),
                    emptyLabel: 'No ' + this.t('buffs').toLowerCase() + ' active.',
                    addItems: addMenu('Add ' + this.one('buffs').toLowerCase(), this.character.availableEffects('buff')),
                    effects: this.character.effectsOfKind('buff'),
                },
                {
                    kind: 'debuff',
                    title: this.t('debuffs'),
                    badgeClass: Effect.KINDS.debuff.badgeClass,
                    addLabel: 'Add ' + this.one('debuffs').toLowerCase(),
                    emptyLabel: 'No ' + this.t('debuffs').toLowerCase() + ' active.',
                    addItems: addMenu('Add ' + this.one('debuffs').toLowerCase(), this.character.availableEffects('debuff')),
                    effects: this.character.effectsOfKind('debuff'),
                },
            ];
        },

        // --- Skills -------------------------------------------------------

        // The + beside "Skills": the categories the character doesn't have yet
        categoryMenu: function () {
            return addMenu('Choose ' + this.one('categories').toLowerCase(), this.character.availableCategories);
        },

        // --- Feats --------------------------------------------------------

        // The Feats + menu: a heading per feat kind with its choices under
        // it, or a grey note when that kind is used up. flatMap joins the
        // kinds' menus into one.
        featMenu: function () {
            return Object.entries(Feat.KINDS).flatMap(([kindId, kind]) => {
                return addMenu(kind.label, this.character.availableFeats(kindId), {
                    empty: 'Nothing left here',
                    label: (entry) => entry.name + ' — ' + entry.summary,
                });
            });
        },

        // --- Items --------------------------------------------------------

        // The Inventory + menu: every catalog item not already carried
        itemMenu: function () {
            return addMenu('Choose ' + this.one('items').toLowerCase(), this.character.availableItems);
        },
    },

    methods: {
        // --- Moving between steps -----------------------------------------

        // Each step's Save submits the form. The browser has already checked
        // required fields by the time this runs. An overspent stat pool is
        // the one thing it can't check for us. The last step asks first.
        // Ability points can run over too, if the level drops or a points
        // feat is taken away.
        nextStep: async function () {
            const left = this.character.statPointsLeft;
            const abilitiesLeft = this.character.abilityPointsLeft;

            if (left < 0) {
                this.message.kind = 'alert-danger';
                this.message.text = 'You are ' + Math.abs(left) + ' ' + this.one('attributes').toLowerCase()
                    + ' points over budget. Lower one before moving on.';

                return;
            }

            if (abilitiesLeft < 0) {
                const word = this.one('abilities').toLowerCase();

                this.message.kind = 'alert-danger';
                this.message.text = 'You are ' + Math.abs(abilitiesLeft) + ' ' + word
                    + ' points over budget. Unlearn a ' + word + ' on the ' + this.t('abilities') + ' step before moving on.';

                return;
            }

            this.message.text = '';

            if (this.currentStep === this.steps.length - 1) {
                this.$refs.saveModal.open();

                return;
            }

            // Each step's Save really saves, so nothing is lost if the
            // player stops halfway. A failed save stays on this step.
            if (!(await this.saveProgress())) {
                return;
            }

            this.currentStep++;
            this.scrollToStep();
        },

        goBack: function () {
            if (this.currentStep > 0) {
                this.currentStep--;
                this.scrollToStep();
            }
        },

        // Jump straight to a step from the tracker. Step one is always
        // reachable; the rest wait until step one is filled in, so you can't
        // skip naming the character. The character says when it is.
        stepDisabled: function (index) {
            return index > 0 && !this.character.isComplete;
        },

        goToStep: function (index) {
            if (this.stepDisabled(index)) {
                return;
            }

            this.currentStep = index;
            this.scrollToStep();
        },

        // v-show only hides the other steps, so the page doesn't move by
        // itself. Scrolling to the tracker puts the new step at the top.
        // The tracker is this page's own element, reached through its ref:
        // no searching the page.
        scrollToStep: function () {
            this.$refs.tracker.scrollIntoView({ behavior: 'smooth', block: 'start' });
        },

        // Where a tracker dot sits along the bar, as a percentage
        dotLeft: function (index) {
            return (index / (this.steps.length - 1)) * 100 + '%';
        },

        // "Step 3, Skills": what a screen reader announces for a dot
        dotLabel: function (step, index) {
            return 'Step ' + (index + 1) + ', ' + this.stepLabel(step);
        },

        // A step's name in this World's words ("Programs", not "Spells")
        stepLabel: function (step) {
            return step.termKey === undefined ? step.label : this.t(step.termKey);
        },

        // --- This World's words -------------------------------------------

        // t('spells') = "Programs" in a Cyberpunk World. one('spells') = "Program".
        t: function (key) {
            return this.world === null ? '' : this.world.term(key);
        },

        one: function (key) {
            return this.world === null ? '' : this.world.termOne(key);
        },

        // --- Saving and loading -------------------------------------------

        // Opening the forge: the World first (are you in it?), then its
        // Library, so every + menu offers this World's entries (a Player's
        // has no hidden ones). Then the character the address asks for.
        load: async function () {
            this.loading = true;
            this.error = '';

            try {
                this.world = await WorldCollection.getWorld(this.worldId);

                if (!this.isMember) {
                    return;
                }

                CharacterLibrary.use(await LibraryCollection.entries(this.worldId, this.isCreator), this.world);
                this.npcTypes = Npc.TYPES;

                await this.loadCharacter(this.$route.query.id);
            } catch (problem) {
                console.error(problem);
                this.error = 'Character Design could not be loaded. Try again in a moment.';
            } finally {
                this.loading = false;
            }
        },

        // Start a blank character, then, if the address asks for one
        // (?id=abc123 from the roster), load that saved character to edit.
        // It comes fresh from Firestore, so the form never shares it.
        loadCharacter: async function (id) {
            this.character = new Player();
            this.currentStep = 0;
            this.message.text = '';
            this.markSaved();

            if (id === undefined) {
                return;
            }

            let found = null;

            // The owner edits their own and the Creator edits any. For a
            // Player, the rules refuse someone else's hidden character, and a
            // party member's shown one can be read but not saved, so all three
            // (refused, someone else's, missing) get the same answer
            try {
                found = await CharacterCollection.getCharacter(this.worldId, id);
            } catch (problem) {
                console.error(problem);
            }

            if (found === null || (found.ownerId !== this.uid && !this.isCreator)) {
                this.message.kind = 'alert-danger';
                this.message.text = 'There is no character you can edit with that ID.';

                return;
            }

            this.character = found;
            this.markSaved();

            this.message.kind = 'alert-success';
            this.message.text = 'Editing "' + found.name + '". Each step\'s Save updates it in the roster.';
        },

        // The character written out as text, to tell whether it changed.
        // savedAt is left out: it changes on every save by itself.
        snapshot: function () {
            return JSON.stringify({ ...this.character.toFirestore(), savedAt: '' });
        },

        // "What's on screen now is what's saved"
        markSaved: function () {
            this.savedState = this.snapshot();
        },

        // Save the character if anything changed. A new character belongs
        // to whoever forged it; an edit keeps its owner. The first save of
        // a new character puts its id in the address (?id=), so a refresh
        // or the Back button comes back to it. Hands back true if it's safe
        // to move on.
        saveProgress: async function () {
            if (!this.isDirty) {
                return true;
            }

            const isNew = this.character.id === null;

            if (isNew) {
                this.character.ownerId = this.uid;
            }

            this.character.savedAt = new Date().toISOString();

            try {
                this.character.id = await CharacterCollection.saveCharacter(this.worldId, this.character);
            } catch (problem) {
                console.error(problem);
                this.message.kind = 'alert-danger';
                this.message.text = 'The character could not be saved. Try again in a moment.';

                return false;
            }

            this.markSaved();

            // await: the address must have the id before anything else
            // happens, so a refresh or Back brings this character back
            if (isNew) {
                await this.$router.replace({ query: { id: this.character.id } });
            }

            return true;
        },

        // The Finish pop-up has finished closing. If the answer was yes,
        // save now (the same wait as finishLeave).
        afterSaveModal: function () {
            if (this.finishConfirmed) {
                this.finishConfirmed = false;
                this.saveCharacter();
            }
        },

        // Save, then go back to the World's page (peer testing). The name
        // goes along in the address (?saved=), and the World page shows the
        // green "saved" banner. Everything is saved, so the leave pop-up
        // doesn't ask. If the save fails, saveProgress shows why and the
        // character stays on screen.
        saveCharacter: async function () {
            if (!(await this.saveProgress())) {
                return;
            }

            this.leaveApproved = true;
            this.$router.push({ name: 'world', params: { worldId: this.worldId }, query: { saved: this.character.name } });
        },

        // --- Leaving --------------------------------------------------------

        // Let the move through once the player has said yes; otherwise
        // remember where they were going, ask, and stay for now.
        guardLeave: function (to) {
            // Nothing to lose while it loads, when you're not in this World,
            // or when everything on screen is already saved
            if (this.leaveApproved || !this.isMember || !this.isDirty) {
                this.leaveApproved = false;

                return true;
            }

            this.leaveTo = to.fullPath;
            this.$refs.leaveModal.open();

            return false;
        },

        // The leave pop-up has finished closing. If the answer was yes, go
        // now. Waiting matters: leaving while it is still sliding shut stops
        // Bootstrap's clean-up, and the next page would not scroll.
        finishLeave: function () {
            if (this.leaveApproved) {
                this.$router.push(this.leaveTo);
            }
        },

        // --- Menus and tooltips ---

        // A category's ⋮: the skills it can still add, then Remove.
        // A method, not computed, because each category has its own list.
        skillCategoryMenu: function (category) {
            const menu = addMenu('Add ' + this.one('skills').toLowerCase(), this.character.availableSkills(category), {
                empty: 'Nothing left to add',
            });

            return menu.concat([
                { divider: true },
                { action: 'remove', label: 'Remove category', icon: 'bi bi-trash', danger: true },
            ]);
        },

        // What a pick from that menu means. ActionMenu only says which item.
        pickFromCategory: function (category, item) {
            if (item.action === 'remove') {
                this.character.removeCategory(category);
            } else {
                this.character.addSkill(category, item.entry);
            }
        },

        // The ability toggle's tooltip: what it does, or what is missing.
        // The character works out what is missing; this page puts it in words.
        abilityTitle: function (skill, ability) {
            const blockers = this.character.abilityBlockers(skill, ability);

            return blockers.length === 0 ? ability.description : 'Needs ' + blockers.join(', ');
        },

        // The Creator's ⋮ on an ability: edit it in the Entry Designer.
        // Leaving asks first, like any other way out of the forge.
        abilityMenu: function (ability) {
            return [{
                label: 'Edit in the Library',
                icon: 'bi bi-pencil-square',
                to: { name: 'editEntry', params: { worldId: this.worldId, kind: 'ability', entryId: ability.id } },
            }];
        },

        // A school's + menu: the spells it could still add
        spellMenu: function (school) {
            return addMenu('Add ' + this.one('spells').toLowerCase(), this.character.availableSpells(school));
        },
    },

    // watch:   Calls the function when the value changes. A dotted string
    //          watches a value inside an object, here a getter on the
    //          character, which re-runs when what it reads changes.
    watch: {
        // vitalMaxes changes whenever a stat or the level does. If a
        // ceiling dropped, clamp pulls that vital back under it; if not,
        // clamping changes nothing.
        'character.vitalMaxes': function () {
            this.character.clampVitals();
        },

        // "You may take more, never fewer." Levelling up can raise the floor
        // past the current allowance, so the allowance goes up with it.
        'character.featsEarned': function () {
            this.character.keepFeatAllowance();
        },
    },

    // created:     Load the World, its Library, and whatever the address
    //              asks for (?id= from the roster), or a blank character.
    created: function () {
        this.load();
    },

    // beforeRouteLeave:   The router asks before leaving this page, by any
    //                     route: a link, the navbar, or the browser's Back.
    //                     Returning false keeps the player here; the pop-up
    //                     decides whether to go after all.
    beforeRouteLeave: function (to) {
        return this.guardLeave(to);
    },

    // beforeRouteUpdate:  Same page, new address: ?id=abc123 → no id (the
    //                     browser's Back button).
    //                     Same question; on yes, load what the new address
    //                     asks for.
    //                     The first save of a new character only adds
    //                     its own ?id=: that's the character already on
    //                     screen, so nothing is loaded.
    beforeRouteUpdate: function (to) {
        const allowed = this.guardLeave(to);

        if (allowed && to.query.id !== this.character.id) {
            this.loadCharacter(to.query.id);
        }

        return allowed;
    },
};
</script>

<template>
    <div class="container text-start">
        <div v-if="loading" aria-busy="true">
            <SkeletonCard :lines="6" />
        </div>

        <div v-else-if="error" class="alert alert-danger d-flex align-items-center gap-3" role="alert">
            <span class="flex-grow-1">{{ error }}</span>
            <button type="button" class="btn btn-outline-danger" @click="load">Try again</button>
        </div>

        <div v-else-if="!isMember" class="alert alert-warning" role="alert">
            <p class="mb-2">{{ world === null ? 'There is no World here.' : 'You are not in this World yet.' }}</p>
            <RouterLink :to="{ name: 'worlds' }">Back to My Worlds</RouterLink>
        </div>

        <!-- No page heading: the Character Design card names the page -->
        <div v-else class="card mb-3">
            <div class="card-body">
                <RouterLink class="d-inline-block mb-2" :to="{ name: 'world', params: { worldId } }">
                    <i class="bi bi-arrow-left" aria-hidden="true"></i> Back to {{ world.name }}
                </RouterLink>
                <h3 class="card-title display-3">Character Design</h3>
                <p class="mb-4 text-dark display-6">Build your character from the ground up.</p>

                <!-- Vitals. Outside the form, so it shows on every step. Nothing
                    here stores a maximum: every ceiling is computed from the
                    attributes and the level (the Character model), and each
                    equation shows on hover over HP / MP / SP. -->
                <div class="card mb-4 border-primary">
                    <div class="card-body">
                        <h4 class="card-title">Vitals</h4>

                        <RangeSlider id="level" label="Level" variant="level" :min="levelRange.min"
                            :max="levelRange.max" v-model="character.vitals.level" :tooltip="levelTooltip" show-max />

                        <div class="row row-cols-1 row-cols-lg-2 g-4">
                            <!-- Buffs makes this row tall, so spread the three bars down it -->
                            <div class="col d-flex flex-column justify-content-evenly">
                                <RangeSlider v-for="bar in character.vitalBars" :key="bar.id" :id="bar.id"
                                    :label="bar.label" variant="vital" :min="0" :max="bar.max"
                                    v-model="character.vitals[bar.id]" :fill-class="bar.fillClass"
                                    :tooltip="bar.formula" show-max />
                            </div>

                            <!-- Buffs / Debuffs -->
                            <div class="col">
                                <div class="row row-cols-1 row-cols-md-2 g-3">
                                    <div class="col" v-for="group in effectGroups" :key="group.kind">
                                        <EntryPanel :title="group.title" :entries="group.effects"
                                            :add-items="group.addItems" :add-label="group.addLabel"
                                            :empty-text="group.emptyLabel" :count-class="group.badgeClass"
                                            :badges-for="(effect) => effect.badges" @add="character.addEffect($event)"
                                            @remove="character.removeEffect($event)" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <form @submit.prevent="nextStep">
                    <!-- Step tracker. ref="tracker" is how scrollToStep reaches it. -->
                    <div ref="tracker" class="position-relative mx-4 my-5 step-tracker">
                        <div class="progress" role="progressbar" aria-label="Character creation progress"
                            :aria-valuenow="progressValue" aria-valuemax="100">
                            <div class="progress-bar" :style="{ width: progressPercent }"></div>
                        </div>

                        <button type="button" v-for="(step, index) in steps" :key="step.id"
                            class="position-absolute top-0 translate-middle btn rounded-pill step-dot"
                            :class="index <= currentStep ? 'btn-primary' : 'btn-secondary'"
                            :style="{ left: dotLeft(index) }" :aria-label="dotLabel(step, index)"
                            :disabled="stepDisabled(index)" @click="goToStep(index)" v-tooltip="stepLabel(step)">
                            {{ index + 1 }}
                        </button>
                    </div>

                    <!-- ===== Step 1: Character ===== -->
                    <div class="character-step" v-show="currentStep === 0">
                        <h3>Character Information</h3>
                        <p class="mb-4 text-body-secondary">Give your character a name before moving on.</p>

                        <div class="mb-3">
                            <label for="characterName" class="form-label">Character Name</label>
                            <input type="text" class="form-control" id="characterName"
                                placeholder="Enter Character Name" v-model="character.name" required>
                        </div>

                        <fieldset class="mb-3" v-if="isCreator">
                            <legend class="form-label">Character Type</legend>
                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="characterType" id="playerCharacter"
                                    :value="types.player" v-model="characterType">
                                <label class="form-check-label" for="playerCharacter">Player Character</label>
                            </div>
                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="characterType" id="npcCharacter"
                                    :value="types.npc" v-model="characterType">
                                <label class="form-check-label" for="npcCharacter">Non-Player Character</label>
                            </div>
                        </fieldset>

                        <!-- Only an NPC has this. v-if, not v-show, so a Player's form
                            isn't blocked by a hidden required field -->
                        <div class="mb-3" v-if="character.type === types.npc">
                            <label for="npcType" class="form-label">Creature Type</label>
                            <select class="form-select" id="npcType" v-model="character.npcType" required>
                                <option v-for="(kind, id) in npcTypes" :key="id" :value="id">{{ kind.label }}</option>
                            </select>
                        </div>

                        <StepNav save-label="Save Info" first :save-disabled="!character.isComplete" />
                    </div>

                    <!-- ===== Step 2: Stats ===== -->
                    <div class="character-step" v-show="currentStep === 1">
                        <h3>Build Character {{ t('attributes') }}</h3>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Available {{ one('attributes') }} Points:
                                <BudgetBadge :left="character.statPointsLeft" />
                            </label>
                            <p class="mb-3 text-body-secondary">
                                Choose a value from 1 to 20 for each one. Spend these points across the six
                                {{ t('attributes').toLowerCase() }} below.
                            </p>
                        </div>

                        <!-- The cards on the left, and from lg up the chart beside
                            them, so it moves with the sliders in view -->
                        <div class="row g-4">
                            <div class="col-lg-8">
                                <div class="row row-cols-1 row-cols-md-2 g-3">
                                    <div class="col" v-for="stat in character.stats" :key="stat.id">
                                        <StatCard :stat="stat" v-model="stat.value"
                                            :points-left="character.statPointsLeft" />
                                    </div>
                                </div>
                            </div>
                            <div class="col-lg-4">
                                <div class="card p-3 bg-light border-primary-subtle shadow-sm">
                                    <h4 class="h6 fw-bold text-center">Your {{ t('attributes') }}</h4>
                                    <AttributeChart :stats="character.stats" />
                                </div>
                            </div>
                        </div>

                        <StepNav :save-label="'Save ' + t('attributes')" @back="goBack" />
                    </div>

                    <!-- ===== Step 3: Skills ===== -->
                    <div class="character-step" v-show="currentStep === 2">
                        <div class="d-flex align-items-center gap-2 mb-3">
                            <h3 class="card-title mb-0">{{ t('skills') }}</h3>
                            <!-- Offers only the categories the character doesn't
                                have, so it empties as the list fills -->
                            <ActionMenu variant="add" :label="'Add ' + one('categories').toLowerCase()" :items="categoryMenu"
                                empty-text="Every category added" @select="character.addCategory($event.entry)" />
                        </div>

                        <div class="accordion mb-3">
                            <AccordionPanel v-for="category in character.skillCategories.items" :key="category.id"
                                :id="'skill-' + category.id" :title="category.name">
                                <!-- One menu per category: add a skill, or drop the lot -->
                                <template #menu>
                                    <ActionMenu :label="'Actions for ' + category.name"
                                        :items="skillCategoryMenu(category)"
                                        @select="pickFromCategory(category, $event)" />
                                </template>

                                <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
                                    <div class="col" v-for="skill in category.items" :key="skill.id">
                                        <SkillCard :skill="skill" v-model="skill.value"
                                            @remove="character.removeSkill(category, skill)" />
                                    </div>
                                </div>
                                <p class="text-body-secondary mb-0" v-if="category.count === 0">
                                    No skills here yet. Use this category's menu to add one.
                                </p>
                            </AccordionPanel>

                            <p class="text-body-secondary mb-0" v-if="character.skillCategories.count === 0">
                                No skill categories yet. Use the + beside the heading above.
                            </p>
                        </div>

                        <StepNav :save-label="'Save ' + t('skills')" @back="goBack" />
                    </div>

                    <!-- ===== Step 4: Abilities & Feats ===== -->
                    <div class="character-step" v-show="currentStep === 3">
                        <h3 class="card-title mb-2">{{ t('abilities') }} &amp; {{ t('feats') }}</h3>

                        <!-- Feats: a collapsing panel like the rest of the forge -->
                        <div class="accordion mb-3">
                            <AccordionPanel id="feats" :title="t('feats')">
                                <div class="d-flex flex-wrap align-items-center gap-3 mb-2">
                                    <span class="badge bg-primary">Level {{ character.level }}</span>
                                    <span class="badge badge-value">Earned {{ character.featsEarned }}</span>
                                    <span class="badge bg-success">Bonus {{ character.featsBonus }}</span>
                                    <BudgetBadge :left="character.featsLeft">{{ character.feats.count }} / {{
                                        character.featAllowance }}
                                    </BudgetBadge>

                                    <div class="d-flex align-items-center gap-2 ms-auto">
                                        <label for="featCount" class="form-label mb-0">Total</label>
                                        <input type="number" class="form-control" id="featCount"
                                            v-model.number="character.featAllowance" :min="character.featsEarned"
                                            max="20" step="1" aria-describedby="featCountHelp">
                                    </div>
                                </div>
                                <div id="featCountHelp" class="form-text mb-3">
                                    One {{ one('feats').toLowerCase() }} every {{ featsPerLevel }} levels. You may take
                                    more, never fewer.
                                </div>

                                <EntryPanel title="Current Feats" :entries="character.feats.items" :add-items="featMenu"
                                    add-label="Add feat" add-empty-text=""
                                    empty-text="No feats yet. Use the + beside the heading."
                                    :badges-for="(feat) => feat.badges" @add="character.addFeat($event)"
                                    @remove="character.removeFeat($event)" />
                            </AccordionPanel>
                        </div>

                        <!-- Ability points: each learned ability uses one -->
                        <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
                            <span class="form-label fw-semibold mb-0">{{ one('abilities') }} Points:
                                <BudgetBadge :left="character.abilityPointsLeft">{{ character.abilities.length }} / {{
                                    character.abilityPointsBudget }}
                                </BudgetBadge>
                            </span>
                        </div>
                        <p class="form-text mb-3">
                            {{ abilityPoints.base }} to start, 1 more every {{ abilityPoints.perLevels }} levels, plus
                            what any "{{ one('abilities') }} Points" {{ one('feats').toLowerCase() }} gives. Each
                            {{ one('abilities').toLowerCase() }} you learn uses one, once its
                            {{ one('skills').toLowerCase() }} has enough points.
                        </p>

                        <!-- Abilities. The same categories and skills as the Skills
                            step: one list, two views, so they can't disagree. -->
                        <div class="accordion mb-3">
                            <AccordionPanel v-for="category in character.skillCategories.items" :key="category.id"
                                :id="'ability-' + category.id" :title="category.name">
                                <template v-for="skill in category.items" :key="skill.id">
                                    <h6 class="fw-bold">{{ skill.name }}</h6>

                                    <div class="d-flex flex-wrap gap-2 mb-3" role="group"
                                        :aria-label="skill.name + ' abilities'">
                                        <span class="d-inline-flex align-items-center gap-1"
                                            v-for="ability in skill.abilities" :key="ability.id">
                                            <ToggleButton :id="'ability-' + ability.id"
                                                :checked="character.isLearned(ability)"
                                                :disabled="!character.isLearned(ability) && !character.canLearn(skill, ability)"
                                                :tooltip="abilityTitle(skill, ability)"
                                                @toggle="character.toggleAbility(skill, ability)">
                                                {{ ability.name }}</ToggleButton>
                                            <ActionMenu v-if="isCreator" :label="'Actions for ' + ability.name"
                                                :items="abilityMenu(ability)" />
                                        </span>

                                        <span class="text-body-secondary" v-if="skill.abilities.length === 0">
                                            Nothing unlocks from this {{ one('skills').toLowerCase() }} yet.
                                        </span>
                                    </div>
                                </template>

                                <p class="text-body-secondary mb-0" v-if="category.count === 0">
                                    No skills in this category. Add one on the Skills step.
                                </p>
                            </AccordionPanel>

                            <p class="text-body-secondary mb-0" v-if="character.skillCategories.count === 0">
                                No skill categories yet. Add them on the Skills step.
                            </p>
                        </div>

                        <StepNav :save-label="'Save ' + t('abilities')" @back="goBack" />
                    </div>

                    <!-- ===== Step 5: Spells ===== -->
                    <div class="character-step" v-show="currentStep === 4">
                        <!-- The eight schools belong to the world, so there is
                            nothing to add or remove here: only which spells in
                            them the character carries -->
                        <h3 class="card-title">{{ t('spells') }}</h3>
                        <p class="mb-3 text-body-secondary">
                            {{ t('spells') }} are grouped by {{ one('schools').toLowerCase() }}. Click Learn to add one
                            to your spellbook.
                        </p>

                        <!-- How much the spellbook holds: Intelligence + Level -->
                        <div class="d-flex align-items-center gap-2 mb-4">
                            <span class="form-label fw-semibold mb-0">{{ t('spells') }} known:
                                <BudgetBadge :left="character.spellsLeft">{{ character.learnedSpells.length }} / {{
                                    character.spellsKnown }}
                                </BudgetBadge>
                            </span>
                        </div>

                        <div class="accordion mb-3">
                            <AccordionPanel v-for="school in character.spellSchools" :key="school.id"
                                :id="'spell-' + school.id" :title="school.name">
                                <template #menu>
                                    <ActionMenu variant="add" :label="'Add to ' + school.name"
                                        :items="spellMenu(school)" empty-text="Nothing left to add"
                                        @select="character.addSpell(school, $event.entry)" />
                                </template>

                                <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
                                    <div class="col" v-for="spell in school.items" :key="spell.id">
                                        <SpellCard :spell="spell" :learned="character.isSpellLearned(spell)"
                                            :book-full="character.spellsLeft <= 0"
                                            @toggle="character.toggleSpell(spell)"
                                            @remove="character.removeSpell(school, spell)" />
                                    </div>

                                    <div class="col" v-if="school.count === 0">
                                        <p class="text-body-secondary mb-0">
                                            Nothing here yet. Use the + to add one.
                                        </p>
                                    </div>
                                </div>
                            </AccordionPanel>
                        </div>

                        <StepNav :save-label="'Save ' + t('spells')" @back="goBack" />
                    </div>

                    <!-- ===== Step 6: Items ===== -->
                    <div class="character-step" v-show="currentStep === 5">
                        <h3 class="card-title">{{ t('items') }}</h3>
                        <p class="mb-4 text-body-secondary">
                            Equip gear on the left. Manage your inventory on the right. A slot only offers what you are
                            carrying, so pick something up before you can put it on.
                        </p>

                        <div class="row row-cols-1 row-cols-lg-2 g-3 mb-3">
                            <!-- Gear -->
                            <div class="col">
                                <div class="card h-100 p-3 bg-light border-primary-subtle shadow-sm">
                                    <div class="card-body d-flex flex-column">
                                        <h5 class="card-title">Gear</h5>

                                        <div class="mb-3" v-for="slot in character.inventory.gearSlots" :key="slot.id">
                                            <label :for="slot.id" class="form-label fw-semibold">{{ slot.label
                                                }}</label>
                                            <select class="form-select" :id="slot.id" :value="slot.equipped"
                                                @change="character.equip(slot, $event.target.value)">
                                                <option value="">&mdash; Empty &mdash;</option>
                                                <option v-for="item in character.inventory.equippableIn(slot)"
                                                    :key="item.id" :value="item.id">
                                                    {{ item.name }}
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Inventory -->
                            <div class="col">
                                <div class="card h-100 p-3 bg-light border-primary-subtle shadow-sm">
                                    <div class="card-body d-flex flex-column">
                                        <EntryPanel variant="card" title="Inventory"
                                            :entries="character.inventory.items" :add-items="itemMenu"
                                            add-label="Add item" add-empty-text="Carrying everything there is"
                                            empty-text="Carrying nothing. Use the + beside the heading."
                                            :badges-for="(item) => character.inventory.badgesFor(item)"
                                            @add="character.addItem($event)" @remove="character.removeItem($event)">
                                            <!-- The quantity box, inside every row. Each row hands
                                                its own item back as "entry". -->
                                            <template #extra="{ entry }">
                                                <label :for="'qty-' + entry.id" class="visually-hidden">{{ entry.name }}
                                                    quantity</label>
                                                <input type="number" class="form-control form-control-sm item-qty-input"
                                                    :id="'qty-' + entry.id" v-model.number="entry.qty" min="0"
                                                    :max="itemQtyRange.max" step="1">
                                            </template>
                                        </EntryPanel>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Finish stays a submit, so the form still validates;
                            nextStep opens the save pop-up -->
                        <StepNav save-label="Finish" @back="goBack" />
                    </div>

                    <div class="alert mt-3" :class="message.kind" v-if="message.text" role="alert">
                        {{ message.text }}
                    </div>
                </form>
            </div>
        </div>

        <!-- One leave pop-up for every way out. Leaving waits until it has
            finished closing (finishLeave). -->
        <ConfirmModal ref="leaveModal" v-bind="leaveConfirm" danger @confirm="leaveApproved = true"
            @closed="finishLeave" />

        <!-- The final save, opened by Finish -->
        <ConfirmModal ref="saveModal" v-bind="saveConfirm" @confirm="finishConfirmed = true"
            @closed="afterSaveModal" />
    </div>
</template>

<style scoped lang="scss">
@use "@/sass/tools" as *;

// Stops the fixed navbar covering whatever the form scrolls to when it moves
// between steps. Needs to clear the top bar's height.
$fixed-navbar-scroll-offset: 7rem;

.character-step {
    display: flex;
    flex-direction: column;
    background-color: $secondary;
    scroll-margin-top: $fixed-navbar-scroll-offset;
}

// The step tracker above the form: the bar and the dots stay in step.
$step-tracker-bar-height: 4px;
$step-tracker-dot-size: 2.75rem;
// A ring around every dot, so the steps still read as circles before they
// are reached (.btn-secondary would give them a border the colour of their fill)
$step-tracker-dot-border-width: 3px;
$step-tracker-dot-border-color: $primary;

.step-tracker {
    // scrollToStep scrolls to this element, so it carries the navbar
    // clearance too, or it would land under the top bar
    scroll-margin-top: $fixed-navbar-scroll-offset;

    .progress {
        --bs-progress-height: #{$step-tracker-bar-height};
    }

    // Bootstrap turns off pointer events on a disabled button, which also
    // kills its tooltip, and a locked step is the one that needs to say what
    // it is. The button is still disabled, so nothing can be clicked.
    .step-dot:disabled {
        pointer-events: auto;
        cursor: not-allowed;
    }

    // Square, so rounded-pill gives a circle
    .step-dot {
        width: $step-tracker-dot-size;
        height: $step-tracker-dot-size;
        padding: 0;
        --bs-btn-font-size: 1rem;
        --bs-btn-line-height: 1;

        // Outranks .btn-secondary, so the ring survives either state
        --bs-btn-border-width: #{$step-tracker-dot-border-width};
        --bs-btn-border-color: #{$step-tracker-dot-border-color};
        --bs-btn-hover-border-color: #{$step-tracker-dot-border-color};
        --bs-btn-disabled-border-color: #{$step-tracker-dot-border-color};
    }
}

// Inventory quantity boxes: wide enough for 99 and no wider. They are in
// the #extra slot, which is this page's own markup, so scoped reaches them.
$item-qty-width: 4.75rem;

.item-qty-input {
    width: $item-qty-width;
}
</style>
