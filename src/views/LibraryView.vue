<script>
import ConfirmModal from '@/components/molecules/ConfirmModal.vue';
import LibraryTable from '@/components/organisms/LibraryTable.vue';
import PageContentHeader from '@/components/molecules/PageContentHeader.vue';
import LibraryCollection from '@/firebase/LibraryCollection.js';
import WorldCollection from '@/firebase/WorldCollection.js';
import CharacterLibrary from '@/models/CharacterLibrary.js';
import { entryKindOrder, entryKinds } from '@/data/entryKinds.js';

// A World's Library: one tab per kind (named with the World's own terms),
// a search box, and a LibraryTable. The Creator sees everything, hidden
// entries too, and can add, edit, duplicate, delete, and hide. Players see
// only what isn't hidden, read-only. The tab is in the address (?kind=),
// so the Back button and a refresh come back to the same tab.
export default {
    components: { ConfirmModal, LibraryTable, PageContentHeader },

    // props:   worldId = from the address
    //          kind    = from ?kind= in the address (the route hands both
    //                    in as props); anything unknown means spells
    props: {
        worldId: { type: String, required: true },
        kind: { type: String, default: 'spell' },
    },

    // inject:  From App.vue's provide. authUser = who is logged in.
    inject: ['authUser'],

    // data:    world         = the World (for its name, terms, and roles)
    //          entries       = every entry this person may see, all kinds
    //          search        = what's in the search box
    //          filters       = field id → the option picked in that
    //                          field's filter menu (missing = All; ''
    //                          is a real option, like an ability's None)
    //          shownFilter   = Creator only: '' all, 'shown', or 'hidden'
    //          pendingDelete = the entry the delete pop-up is asking about
    //          blocked       = why the last Delete was refused (a group
    //                          that still has something in it), or ''
    data: function () {
        return {
            loading: true,
            error: '',
            world: null,
            entries: [],
            search: '',
            filters: {},
            shownFilter: '',
            pendingDelete: null,
            blocked: '',
        };
    },

    computed: {
        // The logged-in person's id. A computed, so it is always the
        // current authUser's, never a copy from when the page opened.
        uid: function () {
            return this.authUser.id;
        },

        activeKind: function () {
            return entryKinds[this.kind] ? this.kind : 'spell';
        },

        kindInfo: function () {
            return entryKinds[this.activeKind];
        },

        isCreator: function () {
            return this.world !== null && this.world.isCreator(this.uid);
        },

        isMember: function () {
            return this.world !== null && this.world.isMember(this.uid);
        },

        // One tab per kind: the World's word for it, and how many there are
        tabs: function () {
            return entryKindOrder.map((kind) => ({
                id: kind,
                label: this.world.term(entryKinds[kind].termKey),
                count: this.entries.filter((entry) => entry.kind === kind).length,
            }));
        },

        noun: function () {
            return this.world.termOne(this.kindInfo.termKey);
        },

        // One filter menu for each of the tab's menu fields (a spell's
        // school, an item's slot, an ability's skill...). The options come
        // from the field itself, so every tab gets the right filters.
        filterFields: function () {
            return this.kindInfo.fields.filter((field) => field.type === 'select');
        },

        // The open tab's entries that match the search box (name or
        // description) and every filter that's set
        shownEntries: function () {
            const wanted = this.search.trim().toLowerCase();

            return this.entries.filter((entry) => entry.kind === this.activeKind
                && (wanted === '' || entry.name.toLowerCase().includes(wanted)
                    || entry.description.toLowerCase().includes(wanted))
                && this.filterFields.every((field) => this.filters[field.id] === undefined
                    || entry.details[field.id] === this.filters[field.id])
                && (this.shownFilter === '' || entry.hidden === (this.shownFilter === 'hidden')));
        },

        // Is anything narrowing the list? (for the empty message)
        narrowed: function () {
            return this.search.trim() !== '' || this.shownFilter !== ''
                || Object.values(this.filters).some((value) => value !== undefined);
        },

        emptyText: function () {
            if (this.narrowed) {
                return 'Nothing on these shelves matches. Try another search or filter.';
            }

            return this.isCreator
                ? 'The shelves are bare: no ' + this.world.term(this.kindInfo.termKey).toLowerCase() + ' yet. Make one with New ' + this.noun + '.'
                : 'The Creator hasn\'t shared any ' + this.world.term(this.kindInfo.termKey).toLowerCase() + ' yet. Some secrets are still being written.';
        },

        // A Creator's Library with nothing at all: offer the starter entries
        shelvesBare: function () {
            return this.isCreator && !this.loading && this.entries.length === 0;
        },

        // One empty tab in a Library that has other things (a World made
        // before schools were Library entries, or a tab the Creator
        // emptied): offer that kind's starter entries
        tabBare: function () {
            return this.isCreator && !this.loading && !this.shelvesBare
                && !this.entries.some((entry) => entry.kind === this.activeKind);
        },
    },

    created: function () {
        this.load();
    },

    // watch:   Same page, different World (see WorldView). A different tab
    //          needs no reload: entries already holds every kind.
    watch: {
        worldId: function () {
            this.load();
        },
    },

    methods: {
        load: async function () {
            this.loading = true;
            this.error = '';
            this.entries = [];

            try {
                this.world = await WorldCollection.getWorld(this.worldId);

                if (!this.isMember) {
                    return;
                }

                this.entries = await LibraryCollection.entries(this.worldId, this.isCreator);
                this.useLibrary();
            } catch (problem) {
                console.error(problem);
                this.error = 'The Library could not be loaded. Try again in a moment.';
            } finally {
                this.loading = false;
            }
        },

        // The School and Category columns name this World's own groups,
        // and the labels use its words. Called again after every change.
        useLibrary: function () {
            CharacterLibrary.use(this.entries, this.world);
        },

        // replace, not push: switching tabs shouldn't fill the Back button
        pickTab: function (kind) {
            this.search = '';
            this.filters = {};
            this.shownFilter = '';
            this.blocked = '';
            this.$router.replace({ query: { kind } });
        },

        editEntry: function (entry) {
            this.$router.push({ name: 'editEntry', params: { worldId: this.worldId, kind: entry.kind, entryId: entry.id } });
        },

        // Optimistic, like Approve: the switch flips at once, then saves
        toggleHidden: async function (entry) {
            entry.hidden = !entry.hidden;

            try {
                await LibraryCollection.setHidden(this.worldId, entry.id, entry.hidden);
            } catch (problem) {
                console.error(problem);
                this.load();
            }
        },

        duplicate: async function (entry) {
            try {
                const copy = entry.copy();
                copy.id = await LibraryCollection.saveEntry(this.worldId, copy);
                this.entries.push(copy);
                this.entries.sort((first, second) => first.name.localeCompare(second.name));
                this.useLibrary();
            } catch (problem) {
                console.error(problem);
                this.error = 'The copy could not be saved. Try again in a moment.';
            }
        },

        // A group (or a skill) with something still in it can't go: what's
        // in it would point at nothing. Say what is in the way instead.
        askDelete: function (entry) {
            const inside = entry.usedBy(this.entries);

            if (inside.length > 0) {
                const what = this.world.term(entryKinds[inside[0].kind].termKey).toLowerCase();

                this.blocked = entry.name + ' still has ' + inside.length + ' ' + what + ' in it ('
                    + inside.slice(0, 3).map((held) => held.name).join(', ') + (inside.length > 3 ? '...' : '')
                    + '). Move them somewhere else or delete them first.';

                return;
            }

            this.blocked = '';
            this.pendingDelete = entry;
            this.$refs.deleteModal.open();
        },

        confirmDelete: async function () {
            const entry = this.pendingDelete;
            this.entries = this.entries.filter((saved) => saved.id !== entry.id);
            this.useLibrary();

            try {
                await LibraryCollection.deleteEntry(this.worldId, entry.id);
            } catch (problem) {
                console.error(problem);
                this.load();
            }
        },

        // kind = only that tab's kind, and only the ones missing. Left
        // out (bare shelves): everything.
        addStarters: async function (kind = null) {
            this.loading = true;

            try {
                const haveIds = this.entries.map((entry) => entry.id);

                await LibraryCollection.addStarterEntries(this.worldId, this.world.pack, kind, haveIds);
                this.entries = await LibraryCollection.entries(this.worldId, true);
                this.useLibrary();
            } catch (problem) {
                console.error(problem);
                this.error = 'The starter entries could not be added. Try again in a moment.';
            } finally {
                this.loading = false;
            }
        },
    },
};
</script>

<template>
    <div class="container text-start">
        <div v-if="!loading && error" class="alert alert-danger d-flex align-items-center gap-3" role="alert">
            <span class="flex-grow-1">{{ error }}</span>
            <button type="button" class="btn btn-outline-danger" @click="load">Try again</button>
        </div>

        <div v-if="!loading && !error && !isMember" class="alert alert-warning" role="alert">
            <p class="mb-2">{{ world === null ? 'There is no World here.' : 'You are not in this World yet.' }}</p>
            <RouterLink :to="{ name: 'worlds' }">Back to My Worlds</RouterLink>
        </div>

        <template v-else-if="world !== null || loading">
            <PageContentHeader title="Library"
                :description="world ? world.name + ' · everything Players can pick from.' : ''" />

            <div v-if="world" class="d-flex flex-wrap align-items-center gap-2 mb-3">
                <RouterLink :to="{ name: 'world', params: { worldId } }">
                    <i class="bi bi-arrow-left" aria-hidden="true"></i> Back to {{ world.name }}
                </RouterLink>
                <RouterLink v-if="isCreator" class="btn btn-primary btn-lg ms-auto"
                    :to="{ name: 'newEntry', params: { worldId, kind: activeKind } }">
                    <i class="bi bi-plus-lg" aria-hidden="true"></i> New {{ noun }}
                </RouterLink>
            </div>

            <div v-if="shelvesBare" class="alert alert-secondary d-flex flex-wrap align-items-center gap-3">
                <span class="flex-grow-1">The shelves are bare. Start from the starter library, or make each entry
                    yourself.</span>
                <button type="button" class="btn btn-primary" @click="addStarters()">Add the starter entries</button>
            </div>

            <div v-if="tabBare" class="alert alert-secondary d-flex flex-wrap align-items-center gap-3">
                <span class="flex-grow-1">No {{ world.term(kindInfo.termKey).toLowerCase() }} yet. Start from the
                    starter ones, or make each one yourself.</span>
                <button type="button" class="btn btn-primary" @click="addStarters(activeKind)">
                    Add the starter {{ world.term(kindInfo.termKey).toLowerCase() }}</button>
            </div>

            <!-- <Transition> fades the warning in, and out when ✕ clears it -->
            <Transition name="fade-slide">
                <div v-if="blocked" class="alert alert-warning alert-dismissible" role="alert">
                    {{ blocked }}
                    <button type="button" class="btn-close" aria-label="Close" @click="blocked = ''"></button>
                </div>
            </Transition>

            <!-- Tabs: role="tablist" so a screen reader announces them as tabs -->
            <ul v-if="world" class="nav nav-tabs" role="tablist">
                <li v-for="tab in tabs" :key="tab.id" class="nav-item" role="presentation">
                    <button type="button" class="nav-link" :class="{ active: tab.id === activeKind }" role="tab"
                        :aria-selected="tab.id === activeKind" @click="pickTab(tab.id)">
                        {{ tab.label }}
                        <!-- No count while loading: 0 would look like empty shelves -->
                        <span v-if="!loading" class="badge text-bg-secondary">{{ tab.count }}</span>
                    </button>
                </li>
            </ul>

            <div class="card border-top-0 rounded-top-0 p-3 mb-5">
                <div class="row g-2 align-items-end mb-3">
                    <div class="col-12 col-lg">
                        <label for="librarySearch" class="visually-hidden">Search</label>
                        <div class="input-group">
                            <span class="input-group-text"><i class="bi bi-search" aria-hidden="true"></i></span>
                            <input id="librarySearch" type="search" class="form-control" v-model="search"
                                :placeholder="world ? 'Search ' + world.term(kindInfo.termKey).toLowerCase() : 'Search'">
                        </div>
                    </div>

                    <!-- One menu per menu field of this tab. All is "no value" -->
                    <div v-for="field in filterFields" :key="activeKind + field.id" class="col-6 col-md-auto">
                        <label :for="'filter-' + field.id" class="form-label small mb-1">{{ field.label }}</label>
                        <select :id="'filter-' + field.id" class="form-select" v-model="filters[field.id]">
                            <option :value="undefined">All</option>
                            <option v-for="option in field.options" :key="option.id" :value="option.id">
                                {{ option.label }}</option>
                        </select>
                    </div>

                    <div v-if="isCreator" class="col-6 col-md-auto">
                        <label for="filter-shown" class="form-label small mb-1">Players see</label>
                        <select id="filter-shown" class="form-select" v-model="shownFilter">
                            <option value="">All</option>
                            <option value="shown">Shown</option>
                            <option value="hidden">Hidden</option>
                        </select>
                    </div>
                </div>

                <LibraryTable :entries="shownEntries" :kind="kindInfo" :creator="isCreator" :loading="loading"
                    :empty-text="world ? emptyText : ''" @toggle-hidden="toggleHidden" @edit="editEntry"
                    @duplicate="duplicate" @remove="askDelete" />

                <p v-if="isCreator" class="small text-body-secondary mt-3 mb-0">
                    Hidden entries are only shown to you. Players see the rest.
                </p>
            </div>
        </template>

        <ConfirmModal ref="deleteModal" id="deleteEntryModal"
            :title="'Delete ' + (pendingDelete ? pendingDelete.name : 'this entry') + '?'" confirm-label="Delete" danger
            @confirm="confirmDelete">
            <p class="mb-0">It will be gone from this World's Library. This can't be undone.</p>
        </ConfirmModal>
    </div>
</template>
