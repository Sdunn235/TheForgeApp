<script>
import ActionMenu from '@/components/molecules/ActionMenu.vue';
import AttributeChart from '@/components/molecules/AttributeChart.vue';
import ChoiceGroup from '@/components/molecules/ChoiceGroup.vue';
import ConfirmModal from '@/components/molecules/ConfirmModal.vue';
import EmptyState from '@/components/molecules/EmptyState.vue';
import FilterChip from '@/components/atoms/FilterChip.vue';
import vTooltip from '@/directives/tooltip.js';
import Player from '@/models/Player.js';
import Npc from '@/models/Npc.js';
import { findById, removeFrom } from '@/helpers/lists.js';
import Roster from '@/models/Roster.js';
import CharacterLibrary from '@/models/CharacterLibrary.js';
import SkeletonCard from '@/components/atoms/SkeletonCard.vue';
import ToggleButton from '@/components/atoms/ToggleButton.vue';
import WorldCollection from '@/firebase/WorldCollection.js';
import LibraryCollection from '@/firebase/LibraryCollection.js';
import CharacterCollection from '@/firebase/CharacterCollection.js';
import UserCollection from '@/firebase/UserCollection.js';
import { buildSampleCharacters } from '@/helpers/seed.js';

// The roster page: a World's saved characters, searched, filtered, sorted
// and paged, each with its character sheet. The Creator sees every one,
// hidden too; a Player sees their own and the rest of the party's that
// aren't hidden. The owner can hide their own, and the Creator can hide
// any. The Roster collection (models/Roster.js) does the searching and
// sorting, and each Player or Npc answers for its own facts. This page
// only decides what is shown, and in what colours.
export default {
    components: {
        ActionMenu,
        AttributeChart,
        ChoiceGroup,
        ConfirmModal,
        EmptyState,
        FilterChip,
        SkeletonCard,
        ToggleButton,
    },
    directives: {
        tooltip: vTooltip,
    },

    // props:   worldId = from the address (/worlds/:worldId/roster).
    //          owner   = from ?owner=, one member's id to show only their
    //                    characters (a name clicked on the World page);
    //                    '' for everyone's
    props: {
        worldId: { type: String, required: true },
        owner: { type: String, default: '' },
    },

    // inject:  From App.vue's provide. authUser = who is logged in.
    inject: ['authUser'],

    // data:    This page's own state and wording.
    data: function () {
        return {
            // roster = this World's characters (yours, for a Player).
            // names  = owner id → display name, for the Owner badge and search.
            loading: true,
            error: '',
            world: null,
            roster: new Roster(),
            names: {},

            // The type ids, from the classes, so 'npc' is never typed here
            types: {
                player: Player.type,
                npc: Npc.type,
            },

            // Which field the search box looks at, and what it is looking for
            searchField: 'name',
            searchFields: [
                { id: 'name', label: 'Name' },
                { id: 'owner', label: 'Owner' },
            ],
            searchTerm: '',

            typeFilter: 'all',
            typeFilters: [
                { id: 'all', label: 'All' },
                { id: Player.type, label: 'Players' },
                { id: Npc.type, label: 'NPCs' },
            ],

            // Narrows NPCs to one creature type. Only shown when NPCs is picked.
            // npcTypes is set again in load(), once the World's pack is in use.
            creatureFilter: 'all',
            npcTypes: Npc.TYPES,

            // Sort order, as buttons rather than a dropdown, so the current
            // order is readable without opening anything
            sort: 'name',
            sorts: [
                { id: 'name', label: 'Name' },
                { id: 'level', label: 'Level' },
                { id: 'newest', label: 'Newest' },
            ],

            // Paging. Four per page.
            page: 1,
            pageSize: 4,

            // Characters pinned to the top so they stay on screen while you
            // search for another. Ids, not objects: saving an edit replaces
            // the character object, but its id stays the same.
            lockedIds: [],

            // The character the delete pop-up is asking about. One pop-up
            // serves every card, so it has to be told which one.
            pendingDelete: null,
            deleteConfirm: {
                id: 'deleteCharacterModal',
                title: 'Delete Character?',
                message: 'Everything on its character sheet goes with it. This cannot be undone.',
                confirmLabel: 'Delete Character',
            },

            // The type badge's colour, by type id. Colours are this page's
            // business, so they live here, not on the models.
            typeBadges: {
                [Player.type]: 'bg-primary',
                [Npc.type]: 'badge-value',
            },
        };
    },

    computed: {
        uid: function () {
            return this.authUser.id;
        },

        isMember: function () {
            return this.world !== null && this.world.isMember(this.uid);
        },

        isCreator: function () {
            return this.world !== null && this.world.isCreator(this.uid);
        },

        // Locked characters, pinned above the search results
        lockedCharacters: function () {
            return this.roster.filter((character) => this.lockedIds.includes(character.id));
        },

        // The roster after the search box and the filters have had their say.
        // The Roster does the work (models/Roster.js search); this page only
        // says what is in the boxes. Locked characters are shown separately,
        // so they are left out rather than appearing twice.
        filteredRoster: function () {
            return this.roster.search({
                type: this.typeFilter,
                creature: this.creatureFilter,
                owner: this.owner,
                field: this.searchField,
                term: this.searchTerm,
                names: this.names,
                exclude: this.lockedIds,
                sort: this.sort,
            });
        },

        // At least one page, even when the list is empty, so nothing ever
        // reads "Page 1 of 0"
        pageCount: function () {
            return Math.max(1, Math.ceil(this.filteredRoster.length / this.pageSize));
        },

        pageNumbers: function () {
            const numbers = [];

            for (let number = 1; number <= this.pageCount; number++) {
                numbers.push(number);
            }

            return numbers;
        },

        // The slice actually shown. It clamps rather than trusting page,
        // because a filter can shrink the list under your feet.
        pagedRoster: function () {
            const current = Math.min(this.page, this.pageCount);
            const start = (current - 1) * this.pageSize;

            return this.filteredRoster.slice(start, start + this.pageSize);
        },

        // What the list draws: everything locked, then the current page.
        // Same list, so the character sheet is written once for both.
        visibleRoster: function () {
            return this.lockedCharacters.concat(this.pagedRoster);
        },

        // What the search chip says, or '' for no chip at all
        searchChip: function () {
            const term = this.searchTerm.trim();

            if (term === '') {
                return '';
            }

            const field = findById(this.searchFields, this.searchField);

            return (field === undefined ? 'Name' : field.label) + ' contains "' + term + '"';
        },

        ownerChip: function () {
            return 'Owner: ' + this.nameOf(this.owner);
        },

        // The empty roster's words. A Player's empty roster means no one
        // has shared a character yet, not that nothing exists.
        emptyText: function () {
            return this.isCreator
                ? 'Build a character in Character Design and save it, and it shows up here.'
                : 'No one in this World has shared a character yet. Build one and save it, and it shows up here.';
        },

        typeChip: function () {
            const filter = findById(this.typeFilters, this.typeFilter);

            return 'Type: ' + (filter === undefined ? 'All' : filter.label);
        },

        // The creature menu's button text: what is picked right now
        creatureLabel: function () {
            const kind = this.npcTypes[this.creatureFilter];

            return kind === undefined ? 'All creature types' : kind.label;
        },
    },

    methods: {
        // The World, then its Library (so names and menus come from this
        // World), then the characters, then their owners' names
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

                const characters = await CharacterCollection.charactersFor(this.worldId, this.uid, this.isCreator);
                this.roster = new Roster(characters);
                // The ?owner= member too, so the Owner chip has a name even
                // when they have nothing to show yet
                const owners = characters.map((character) => character.ownerId);

                if (this.owner !== '') {
                    owners.push(this.owner);
                }

                this.names = await UserCollection.displayNames(owners);
            } catch (problem) {
                console.error(problem);
                this.error = 'The roster could not be loaded. Try again in a moment.';
            } finally {
                this.loading = false;
            }
        },

        nameOf: function (uid) {
            return this.names[uid] || 'Unknown player';
        },

        // This World's word for a term: t('spells') = "Programs" in Cyberpunk
        t: function (key) {
            return this.world === null ? '' : this.world.term(key);
        },

        // The Creator's shortcut for an empty World: the sample characters
        // from this World's starter pack, owned by the Creator, saved in
        // one batch. Then load what was really saved.
        addSamples: async function () {
            const samples = buildSampleCharacters(this.world.pack);
            const savedAt = new Date().toISOString();

            for (const character of samples) {
                character.ownerId = this.uid;
                character.savedAt = savedAt;
            }

            this.loading = true;

            try {
                await CharacterCollection.addCharacters(this.worldId, samples);
            } catch (problem) {
                console.error(problem);
            }

            this.load();
        },

        goToPage: function (number) {
            this.page = Math.min(Math.max(number, 1), this.pageCount);
        },

        isLocked: function (character) {
            return this.lockedIds.includes(character.id);
        },

        toggleLock: function (character) {
            if (this.isLocked(character)) {
                removeFrom(this.lockedIds, character.id);
            } else {
                this.lockedIds.push(character.id);
            }
        },

        isOwner: function (character) {
            return character.ownerId === this.uid;
        },

        // The owner hides their own; the Creator hides any
        canHide: function (character) {
            return this.isCreator || this.isOwner(character);
        },

        // The owner edits their own; the Creator edits any
        canEdit: function (character) {
            return this.isCreator || this.isOwner(character);
        },

        // What the Shown / Hidden switch says when you point at it. Hidden
        // means only the owner and the Creator can see it, so the Creator's
        // own hidden characters are theirs alone.
        hiddenTip: function (character) {
            if (!character.hidden) {
                return 'The other Players can see this. Click to hide it.';
            }

            if (!this.isOwner(character)) {
                return 'Only its owner and you can see this. Click to share it with Players.';
            }

            return this.isCreator
                ? 'Only you can see this. Click to share it with Players.'
                : 'Only you and the Creator can see this. Click to share it with Players.';
        },

        // Optimistic, like the Library's switch: it flips at once, then
        // saves. If the save fails, load() shows what is really saved.
        toggleHidden: async function (character) {
            character.hidden = !character.hidden;

            try {
                await CharacterCollection.setHidden(this.worldId, character.id, character.hidden);
            } catch (problem) {
                console.error(problem);
                this.load();
            }
        },

        // The Owner chip's ×: the filter lives in the address, so clearing
        // it takes ?owner= away and the prop follows
        clearOwner: function () {
            this.$router.replace({ query: {} });
        },

        // A card's ⋮. A method, because Edit's link and the lock's wording
        // differ for each character. Edit is a router link: the forge reads
        // the id from the address (?id=). Edit and Delete are for the owner
        // and the Creator; a party member's character only gets Lock and Download.
        cardMenu: function (character) {
            const locked = this.isLocked(character);
            const menu = [
                { action: 'lock', label: locked ? 'Release lock' : 'Lock for comparison', icon: locked ? 'bi bi-unlock' : 'bi bi-lock' },
                { label: 'Download JSON', href: this.downloadHref(character), download: this.downloadName(character), icon: 'bi bi-download' },
            ];

            if (this.isOwner(character) || this.isCreator) {
                menu.push({ divider: true });
                menu.push({ action: 'delete', label: 'Delete', icon: 'bi bi-trash', danger: true });
            }

            if (this.canEdit(character)) {
                menu.unshift({ action: 'edit', label: 'Edit in Character Design', to: { name: 'forge', params: { worldId: this.worldId }, query: { id: character.id } }, icon: 'bi bi-pencil-square' });
            }

            return menu;
        },

        // What a pick from that menu means. Edit and Download JSON are links,
        // so they never land here.
        pickFromCard: function (character, item) {
            if (item.action === 'lock') {
                this.toggleLock(character);
            } else if (item.action === 'delete') {
                this.askDelete(character);
            }
        },

        // A locked card is outlined, so it reads as pinned rather than as
        // just the first result
        cardClass: function (character) {
            return this.isLocked(character) ? 'border-primary border-2' : '';
        },

        // Each sheet needs its own id for Bootstrap's collapse
        sheetId: function (character) {
            return 'sheet-' + character.id;
        },

        // Download JSON's link: the character written into the address
        // itself (a "data:" address), so the browser saves it as a file with
        // nothing built by hand on the page (B-18, "no direct DOM
        // manipulation"). toFirestore() hands back plain data, so
        // JSON.stringify can write it; encodeURIComponent makes it safe to
        // put in an address.
        downloadHref: function (character) {
            const json = JSON.stringify(character.toFirestore(), null, 2);

            return 'data:application/json;charset=utf-8,' + encodeURIComponent(json);
        },

        // The file's name: the character's name with anything odd turned into -
        downloadName: function (character) {
            return character.name.replace(/[^a-zA-Z0-9_-]+/g, '-') + '.json';
        },

        // Point the one delete pop-up at a character, then open it
        askDelete: function (character) {
            this.pendingDelete = character;
            this.$refs.deleteModal.open();
        },

        // Firestore first; only then does it leave the list. If the delete
        // fails, load again so the page shows what is really saved.
        confirmDelete: async function () {
            if (this.pendingDelete === null) {
                return;
            }

            const character = this.pendingDelete;
            this.pendingDelete = null;

            try {
                await CharacterCollection.deleteCharacter(this.worldId, character.id);
                this.roster.remove(character);
                removeFrom(this.lockedIds, character.id);
            } catch (problem) {
                console.error(problem);
                this.load();
            }
        },
    },

    created: function () {
        this.load();
    },

    // watch:   A narrowing search or filter can leave you on a page that no
    //          longer exists, so each one goes back to page 1.
    watch: {
        searchTerm: function () {
            this.page = 1;
        },
        owner: function () {
            this.page = 1;
        },
        // Leaving NPCs clears the creature type, or a hidden "Beast" filter
        // would quietly hide every player
        typeFilter: function () {
            this.page = 1;
            this.creatureFilter = 'all';
        },
        creatureFilter: function () {
            this.page = 1;
        },
    },
};
</script>

<template>
    <div class="container text-start">
        <div v-if="loading" aria-busy="true">
            <SkeletonCard :lines="3" />
            <SkeletonCard v-for="number in 3" :key="number" :lines="2" />
        </div>

        <div v-else-if="error" class="alert alert-danger d-flex align-items-center gap-3" role="alert">
            <span class="flex-grow-1">{{ error }}</span>
            <button type="button" class="btn btn-outline-danger" @click="load">Try again</button>
        </div>

        <div v-else-if="!isMember" class="alert alert-warning" role="alert">
            <p class="mb-2">{{ world === null ? 'There is no World here.' : 'You are not in this World yet.' }}</p>
            <RouterLink :to="{ name: 'worlds' }">Back to My Worlds</RouterLink>
        </div>

        <template v-else>
        <RouterLink class="d-inline-block mb-3" :to="{ name: 'world', params: { worldId } }">
            <i class="bi bi-arrow-left" aria-hidden="true"></i> Back to {{ world.name }}
        </RouterLink>

        <!-- Search, filter, add -->
        <div class="card mb-4">
            <div class="card-body">
                <h3 class="card-title">Search the Roster</h3>
                <p class="mb-4 text-body-secondary">Pick a field, type what you are looking for, and narrow the list
                    by character type. {{ isCreator ? 'You see every character in this World, hidden ones too.' : 'You see your own characters and the ones the rest of the party has shared.' }}</p>

                <!-- No submit handler: the list is computed, so it narrows as
                    you type and there is nothing to submit -->
                <form role="search" @submit.prevent>
                    <div class="row g-3 align-items-end mb-3">
                        <div class="col-12 col-lg-9">
                            <label for="rosterSearch" class="form-label">Find a Character</label>
                            <div class="input-group">
                                <label class="visually-hidden" for="rosterSearchField">Search field</label>
                                <select class="form-select flex-grow-0 w-auto" id="rosterSearchField" v-model="searchField">
                                    <option v-for="field in searchFields" :key="field.id" :value="field.id">{{ field.label }}
                                    </option>
                                </select>
                                <input type="search" class="form-control" id="rosterSearch" placeholder="Search the roster..."
                                    aria-label="Search the roster" v-model="searchTerm">
                            </div>
                        </div>

                        <div class="col-12 col-lg-3">
                            <RouterLink :to="{ name: 'forge', params: { worldId } }" class="btn btn-primary w-100"
                                v-tooltip="'Open Character Design and build a new character'">
                                <i class="bi bi-plus-lg"></i> Forge New Character
                            </RouterLink>
                        </div>
                    </div>

                    <div class="row g-3 align-items-start">
                        <div class="col-12 col-md-6">
                            <span class="form-label d-block">Character Type</span>
                            <ChoiceGroup name="typeFilter" label="Filter by character type" :options="typeFilters"
                                v-model="typeFilter" />

                            <!-- A plain dropdown, not an ActionMenu: it shows the current pick -->
                            <div class="dropdown mt-2" v-if="typeFilter === types.npc">
                                <button class="btn btn-outline-primary dropdown-toggle w-100" type="button"
                                    data-bs-toggle="dropdown" aria-expanded="false">{{ creatureLabel }}</button>
                                <ul class="dropdown-menu dropdown-menu-scroll">
                                    <li v-for="(kind, id) in npcTypes" :key="id">
                                        <button class="dropdown-item" type="button" :class="{ active: creatureFilter === id }"
                                            @click="creatureFilter = id">{{ kind.label }}</button>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div class="col-12 col-md-6">
                            <span class="form-label d-block">Sort By</span>
                            <ChoiceGroup name="rosterSort" label="Sort the roster" :options="sorts" v-model="sort" />
                        </div>
                    </div>
                </form>

                <!-- Clearing a chip puts the data back to its start; the list follows -->
                <div class="d-flex gap-2 flex-wrap mt-3">
                    <FilterChip v-if="owner !== ''" clear-label="Show everyone's characters" @clear="clearOwner">
                        {{ ownerChip }}
                    </FilterChip>
                    <FilterChip v-if="searchChip !== ''" clear-label="Clear the search" @clear="searchTerm = ''">
                        {{ searchChip }}
                    </FilterChip>
                    <FilterChip v-if="typeFilter !== 'all'" clear-label="Clear the type filter" @clear="typeFilter = 'all'">
                        {{ typeChip }}
                    </FilterChip>
                </div>
            </div>
        </div>

        <!-- The roster itself -->
        <div class="card mb-4">
            <div class="card-body">
                <div class="d-flex align-items-center gap-2 mb-3">
                    <h3 class="card-title mb-0">Characters</h3>
                    <span class="badge bg-primary rounded-pill">{{ roster.count }}</span>
                </div>

                <EmptyState v-if="roster.count === 0" icon="bi bi-fire"
                    title="No heroes forged yet. The anvil is cold." :message="emptyText">
                    <button v-if="isCreator" type="button" class="btn btn-outline-primary" @click="addSamples">
                        <i class="bi bi-people" aria-hidden="true"></i> Add the sample characters
                    </button>
                </EmptyState>
                <EmptyState v-else-if="filteredRoster.length === 0 && lockedCharacters.length === 0"
                    icon="bi bi-search" title="No one by that name at this table."
                    message="Try another search, or clear a filter." />

                <!-- TransitionGroup draws the <ul> itself (tag="ul"), and
                    cards that a search or filter brings in slide into place -->
                <TransitionGroup name="list" tag="ul" class="list-unstyled mb-0">
                    <li class="card mb-3" :class="cardClass(character)" v-for="character in visibleRoster" :key="character.id">
                        <div class="card-body position-relative">
                            <ActionMenu class="card-kebab" :label="'Actions for ' + character.name"
                                :items="cardMenu(character)" @select="pickFromCard(character, $event)" />

                            <div class="d-flex flex-wrap align-items-center gap-3 pe-5">
                                <img src="/images/anvil.png" :alt="'Portrait of ' + character.name"
                                    class="rounded-circle roster-portrait">
                                <div>
                                    <h5 class="mb-1">
                                        {{ character.name }}
                                        <i class="bi bi-lock-fill text-primary" v-if="isLocked(character)"
                                            v-tooltip="'Locked for comparison'"></i>
                                    </h5>
                                    <span class="badge" :class="typeBadges[character.type]">{{
                                        character.typeLabel }}</span>
                                    <span class="badge badge-value" v-if="character.tagLabel !== ''">{{ character.tagLabel }}</span>
                                    <span class="badge badge-value"><i class="bi bi-person" aria-hidden="true"></i> {{ nameOf(character.ownerId) }}</span>
                                    <span class="badge text-bg-dark" v-if="character.hidden"><i class="bi bi-eye-slash" aria-hidden="true"></i> Hidden from Players</span>
                                    <span class="badge bg-success rounded-pill">Level {{ character.level }}</span>
                                    <span class="badge" :class="vital.badgeClass" v-for="vital in character.vitalBars"
                                        :key="vital.id">{{ vital.label }} {{ vital.value }} / {{ vital.max }}</span>
                                </div>
                            </div>

                            <!-- The sheet button, and for the owner or the Creator, the
                                Shown / Hidden switch (the same one the Library uses) -->
                            <div class="d-flex flex-wrap align-items-center gap-2 mt-3">
                                <button class="btn btn-outline-primary" type="button" data-bs-toggle="collapse"
                                    :data-bs-target="'#' + sheetId(character)" aria-expanded="false"
                                    :aria-controls="sheetId(character)">
                                    <i class="bi bi-chevron-down me-1"></i> Character sheet
                                </button>
                                <ToggleButton v-if="canHide(character)" :id="'hide-' + character.id" small
                                    :checked="character.hidden" :tooltip="hiddenTip(character)"
                                    @toggle="toggleHidden(character)">{{ character.hidden ? 'Hidden' : 'Shown' }}</ToggleButton>
                            </div>

                            <div class="collapse mt-3" :id="sheetId(character)">
                                <div class="row row-cols-1 row-cols-lg-2 g-3">
                                    <div class="col">
                                        <h6 class="fw-bold">{{ t('attributes') }}</h6>
                                        <ul class="list-group list-group-flush">
                                            <li class="list-group-item d-flex justify-content-between align-items-center"
                                                v-for="stat in character.stats" :key="stat.id">
                                                {{ stat.label }}
                                                <span class="badge badge-value">{{ stat.value }}</span>
                                            </li>
                                        </ul>
                                        <!-- The same six values as a radar (Chart.js) -->
                                        <AttributeChart class="mt-3" :stats="character.stats" />
                                    </div>

                                    <div class="col">
                                        <h6 class="fw-bold">Gear</h6>
                                        <ul class="list-group list-group-flush">
                                            <li class="list-group-item d-flex justify-content-between align-items-center"
                                                v-for="slot in character.gear" :key="slot.id">
                                                {{ slot.label }}
                                                <span class="badge" :class="slot.filled ? 'bg-primary' : 'badge-value'">{{
                                                    slot.itemName }}</span>
                                            </li>
                                        </ul>
                                    </div>

                                    <div class="col">
                                        <h6 class="fw-bold">{{ t('skills') }}</h6>
                                        <template v-for="category in character.skillCategories.items" :key="category.id">
                                            <p class="fw-semibold mb-1">{{ category.name }}</p>
                                            <ul class="list-group list-group-flush mb-2">
                                                <li class="list-group-item d-flex justify-content-between align-items-center"
                                                    v-for="skill in category.items" :key="skill.id">
                                                    {{ skill.name }}
                                                    <span class="badge badge-value">{{ skill.value }}</span>
                                                </li>
                                            </ul>
                                        </template>
                                        <p class="text-body-secondary mb-0" v-if="character.skillCategories.count === 0">
                                            None recorded.</p>
                                    </div>

                                    <div class="col">
                                        <h6 class="fw-bold">{{ t('abilities') }}</h6>
                                        <p class="mb-2">
                                            <span class="badge bg-success me-1" v-for="ability in character.abilities"
                                                :key="ability.id">{{ ability.name }}</span>
                                            <span class="text-body-secondary" v-if="character.abilities.length === 0">None
                                                learned.</span>
                                        </p>

                                        <h6 class="fw-bold">{{ t('feats') }}</h6>
                                        <p class="mb-0">
                                            <span class="badge bg-primary me-1" v-for="feat in character.feats.items" :key="feat.id">{{
                                                feat.name }}</span>
                                            <span class="text-body-secondary" v-if="character.feats.count === 0">None taken.</span>
                                        </p>
                                    </div>

                                    <div class="col">
                                        <h6 class="fw-bold">{{ t('spells') }}</h6>
                                        <ul class="list-group list-group-flush">
                                            <li class="list-group-item d-flex justify-content-between align-items-center"
                                                v-for="spell in character.spellbook" :key="spell.id">
                                                {{ spell.name }}
                                                <span>
                                                    <span class="badge bg-primary">{{ spell.levelLabel }}</span>
                                                    <span class="badge badge-value">{{ spell.costLabel }}</span>
                                                </span>
                                            </li>
                                        </ul>
                                        <p class="text-body-secondary mb-0" v-if="character.spellbook.length === 0">None
                                            learned.</p>
                                    </div>

                                    <div class="col">
                                        <h6 class="fw-bold">{{ t('items') }}</h6>
                                        <ul class="list-group list-group-flush">
                                            <li class="list-group-item d-flex justify-content-between align-items-center"
                                                v-for="item in character.inventory.items" :key="item.id">
                                                <span><span class="badge badge-value me-2">{{ item.qty }}</span>{{
                                                    item.name }}</span>
                                                <span class="badge bg-primary">{{ item.slotLabel }}</span>
                                            </li>
                                        </ul>
                                        <p class="text-body-secondary mb-0" v-if="character.inventory.count === 0">Carrying
                                            nothing.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </li>
                </TransitionGroup>

                <!-- Paging. The page numbers come from the list's own length,
                    so the pager appears and disappears on its own. -->
                <nav aria-label="Roster pages" class="mt-3" v-if="pageCount > 1">
                    <ul class="pagination justify-content-center mb-0">
                        <li class="page-item" :class="{ disabled: page === 1 }">
                            <button class="page-link" type="button" @click="goToPage(page - 1)">Previous</button>
                        </li>
                        <li class="page-item" v-for="number in pageNumbers" :key="number"
                            :class="{ active: number === page }" :aria-current="number === page ? 'page' : null">
                            <button class="page-link" type="button" @click="goToPage(number)">{{ number }}</button>
                        </li>
                        <li class="page-item" :class="{ disabled: page === pageCount }">
                            <button class="page-link" type="button" @click="goToPage(page + 1)">Next</button>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>

        </template>

        <!-- One delete pop-up for every card; askDelete points it at a
            character. The bold name fills ConfirmModal's slot. -->
        <ConfirmModal ref="deleteModal" v-bind="deleteConfirm" danger @confirm="confirmDelete">
            <p class="mb-2">
                You are about to permanently delete
                <strong>{{ pendingDelete === null ? 'this character' : pendingDelete.name }}</strong>
                from the world.
            </p>
            <p class="mb-0">{{ deleteConfirm.message }}</p>
        </ConfirmModal>
    </div>
</template>

<style scoped lang="scss">
// Roster portraits. Needs to beat the app-wide .card img rule, which
// stretches an image to the full card width. One knob for the size:
$roster-portrait-size: 4rem;

.card img.roster-portrait {
    // These sit in a flex row beside the name and badges; don't let them shrink
    flex: 0 0 auto;
    width: $roster-portrait-size;
    height: $roster-portrait-size;
    object-fit: cover;
}

// The creature-type menu shows about five choices and scrolls the rest. One
// item is about 2rem at this font size; the extra half shows there is more.
$dropdown-scroll-height: 10.5rem;

.dropdown-menu-scroll {
    max-height: $dropdown-scroll-height;
    overflow-y: auto;
}
</style>
