<script>
import ActionMenu from '@/components/molecules/ActionMenu.vue';
import SkeletonRow from '@/components/atoms/SkeletonRow.vue';
import ToggleButton from '@/components/atoms/ToggleButton.vue';

// One tab of the Library: a table of entries of one kind. The columns come
// from the kind's fields in entryKinds, so one table serves spells, items,
// feats, skills, and effects. The Creator also gets the Hidden switch and
// the ⋮ menu; Players get the table read-only. The page owns the entries
// and does the saving; this table shows them and reports what was asked.
export default {
    components: { ActionMenu, SkeletonRow, ToggleButton },

    // props:   entries   = LibraryEntry[] of one kind, already filtered
    //          kind      = that kind's info from entryKinds (its fields)
    //          creator   = show the Hidden switch and the ⋮ menu
    //          loading   = show SkeletonRows instead of entries
    //          emptyText = what to say when there are no entries
    props: {
        entries: { type: Array, required: true },
        kind: { type: Object, required: true },
        creator: { type: Boolean, default: false },
        loading: { type: Boolean, default: false },
        emptyText: { type: String, default: 'Nothing here yet.' },
    },

    // emits:   toggle-hidden - the Hidden switch, with the entry
    //          edit / duplicate / remove - picked from the ⋮ menu, with the entry
    emits: ['toggle-hidden', 'edit', 'duplicate', 'remove'],

    // data:    The ⋮ menu's choices. ActionMenu reports which was picked;
    //          the table turns that into an event the page handles.
    data: function () {
        return {
            menuItems: [
                { action: 'edit', label: 'Edit', icon: 'bi bi-pencil-square' },
                { action: 'duplicate', label: 'Duplicate', icon: 'bi bi-copy' },
                { divider: true },
                { action: 'remove', label: 'Delete', icon: 'bi bi-trash', danger: true },
            ],
        };
    },

    computed: {
        // Name, one per field, then Hidden and ⋮ for the Creator. The
        // skeleton rows and the empty row span the same number.
        columnCount: function () {
            return 1 + this.kind.fields.length + (this.creator ? 2 : 0);
        },
    },

    methods: {
        onSelect: function (entry, item) {
            this.$emit(item.action, entry);
        },

        hiddenTip: function (entry) {
            return entry.hidden ? 'Only you can see this. Click to share it with Players.' : 'Players can see this. Click to hide it.';
        },
    },
};
</script>

<template>
    <div class="table-responsive">
        <table class="table table-hover align-middle mb-0" :aria-busy="loading">
            <thead class="table-secondary">
                <tr>
                    <th scope="col">Name</th>
                    <th v-for="field in kind.fields" :key="field.id" scope="col">{{ field.label }}</th>
                    <th v-if="creator" scope="col">Hidden from Players</th>
                    <th v-if="creator" scope="col"><span class="visually-hidden">Actions</span></th>
                </tr>
            </thead>
            <!-- TransitionGroup draws the <tbody> (tag="tbody"), and rows that
                a search or filter brings in slide into place. Every row inside
                needs a key, the "nothing here" row too. -->
            <TransitionGroup name="list" tag="tbody">
                <template v-if="loading">
                    <SkeletonRow v-for="row in 6" :key="'skeleton-' + row" :columns="columnCount" />
                </template>
                <template v-else>
                    <tr v-for="entry in entries" :key="entry.id">
                        <th scope="row" class="fw-normal">
                            <span class="fw-semibold">{{ entry.name }}</span>
                            <span class="d-block small text-body-secondary">{{ entry.description }}</span>
                        </th>
                        <td v-for="field in kind.fields" :key="field.id">{{ entry.detailText(field.id) }}</td>
                        <td v-if="creator">
                            <ToggleButton :id="'hide-' + entry.id" small :checked="entry.hidden" :tooltip="hiddenTip(entry)"
                                @toggle="$emit('toggle-hidden', entry)">{{ entry.hidden ? 'Hidden' : 'Shown' }}</ToggleButton>
                        </td>
                        <td v-if="creator" class="text-end">
                            <ActionMenu :items="menuItems" :label="'Actions for ' + entry.name"
                                @select="onSelect(entry, $event)" />
                        </td>
                    </tr>
                    <tr v-if="entries.length === 0" key="empty">
                        <td :colspan="columnCount" class="text-body-secondary py-4">{{ emptyText }}</td>
                    </tr>
                </template>
            </TransitionGroup>
        </table>
    </div>
</template>
