import LibraryEntry from '@/models/LibraryEntry.js';
import { sampleWorlds } from '@/data/sampleWorlds.js';
import { starterEntries } from '@/data/starterLibrary.js';

// The same pretend wait as WorldsApi, so the Library's skeleton rows show
const FAKE_DELAY_MS = 600;

// The stand-in database: each World's entries, by World id. In Firestore
// these are worlds/{worldId}/entries/{entryId}.
const library = {
    shelves: {},
    nextId: 1,
};

function wait() {
    return new Promise((resolve) => setTimeout(resolve, FAKE_DELAY_MS));
}

function newId() {
    const id = 'entry-' + library.nextId;
    library.nextId++;

    return id;
}

// One World's entries. A World with none yet gets an empty shelf.
function shelfFor(worldId) {
    if (library.shelves[worldId] === undefined) {
        library.shelves[worldId] = [];
    }

    return library.shelves[worldId];
}

function addStarters(worldId) {
    const shelf = shelfFor(worldId);

    for (const data of starterEntries()) {
        shelf.push({ ...data, id: newId() });
    }
}

// Every sample World starts with the starter library. A few entries start
// hidden, and Ashen Realms has a surprise of its own, so the Creator's
// hide switch and the Players' view have something to show.
for (const world of sampleWorlds) {
    addStarters(world.id);
}

const hiddenAtStart = ['Banishment', 'Cursed', 'Amulet of Warding'];

for (const shelf of Object.values(library.shelves)) {
    for (const data of shelf) {
        data.hidden = hiddenAtStart.includes(data.name);
    }
}

shelfFor('ashen-realms').push({
    id: newId(),
    kind: 'spell',
    name: 'Ash Storm',
    description: 'A choking cloud of hot ash. Everyone inside takes fire damage and can barely see.',
    hidden: true,
    details: { school: 'evocation', level: 5, cost: 40 },
});

/**
 * Every read and write for a World's Library. Like WorldsApi: the pages
 * only call these methods, every method is async and waits like Firebase,
 * and reads hand back copies (new LibraryEntry objects), so nothing
 * changes until it is saved. After the merge each method becomes a
 * Firestore call (docs/firebase/LibraryApi.firestore.js).
 */
export default class LibraryApi {
    /**
     * @param {string}  worldId
     * @param {boolean} includeHidden true for the Creator. Players never get
     *                                hidden entries (in Firestore the rules
     *                                enforce it, so their query must ask
     *                                for hidden == false).
     * @returns {Promise<LibraryEntry[]>} Every kind, sorted by name.
     */
    static async entries(worldId, includeHidden) {
        await wait();

        return shelfFor(worldId)
            .filter((data) => includeHidden || !data.hidden)
            .map((data) => LibraryEntry.fromData(data.id, data))
            .sort((first, second) => first.name.localeCompare(second.name));
    }

    /**
     * @param {string} worldId
     * @param {string} entryId
     * @returns {Promise<LibraryEntry|null>}
     */
    static async getEntry(worldId, entryId) {
        await wait();
        const data = shelfFor(worldId).find((saved) => saved.id === entryId);

        return data === undefined ? null : LibraryEntry.fromData(data.id, data);
    }

    /**
     * Save an entry. A new one (id null) gets an id; an edit replaces the
     * saved one.
     *
     * @param {string}       worldId
     * @param {LibraryEntry} entry
     * @returns {Promise<string>} The id it was saved under.
     */
    static async saveEntry(worldId, entry) {
        await wait();
        const shelf = shelfFor(worldId);
        const data = entry.toData();

        if (entry.id === null) {
            const id = newId();
            shelf.push({ ...data, id });

            return id;
        }

        const index = shelf.findIndex((saved) => saved.id === entry.id);

        if (index === -1) {
            throw new Error('There is no entry with the id ' + entry.id);
        }

        shelf[index] = { ...data, id: entry.id };

        return entry.id;
    }

    /**
     * Hide an entry from Players, or share it. Only the one field changes.
     *
     * @param {string}  worldId
     * @param {string}  entryId
     * @param {boolean} hidden
     */
    static async setHidden(worldId, entryId, hidden) {
        await wait();
        const data = shelfFor(worldId).find((saved) => saved.id === entryId);

        if (data !== undefined) {
            data.hidden = hidden;
        }
    }

    /**
     * @param {string} worldId
     * @param {string} entryId
     */
    static async deleteEntry(worldId, entryId) {
        await wait();
        library.shelves[worldId] = shelfFor(worldId).filter((saved) => saved.id !== entryId);
    }

    /**
     * Fill a World's Library with the starter entries (a new World's empty
     * Library offers this, so the Creator doesn't start from nothing).
     *
     * @param {string} worldId
     */
    static async addStarterEntries(worldId) {
        await wait();
        addStarters(worldId);
    }

    /**
     * Throw away a whole Library. WorldsApi.deleteWorld calls this, so a
     * deleted World's entries go with it. No wait of its own: it is part
     * of deleting the World, which already waits.
     *
     * @param {string} worldId
     */
    static deleteLibrary(worldId) {
        delete library.shelves[worldId];
    }
}
