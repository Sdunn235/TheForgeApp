import { db } from '@/firebase/index.js';
import WorldCollection from '@/firebase/WorldCollection.js';
import LibraryEntry from '@/models/LibraryEntry.js';
import { starterEntries } from '@/data/starterLibrary.js';
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    query,
    setDoc,
    updateDoc,
    where,
    writeBatch,
} from 'firebase/firestore';

/**
 * Every Firestore call for a World's Library:
 * worlds/{worldId}/entries/{entryId}. Reads go through the LibraryEntry
 * converter, so the pages only ever get LibraryEntry objects back.
 */
export default class LibraryCollection {
    /**
     * The collection's name in Firestore. Written once, here.
     */
    static COLLECTION_NAME = 'entries';

    /**
     * @param {string} worldId
     * @returns {CollectionReference} The address of worlds/{worldId}/entries.
     */
    static getEntriesCollection(worldId) {
        return collection(WorldCollection.getWorldDoc(worldId), LibraryCollection.COLLECTION_NAME);
    }

    /**
     * @param {string} worldId
     * @param {string} entryId
     * @returns {DocumentReference} The address of one entry.
     */
    static getEntryDoc(worldId, entryId) {
        return doc(LibraryCollection.getEntriesCollection(worldId), entryId);
    }

    /**
     * A World's Library, every kind, sorted by name.
     *
     * A Player's query MUST say hidden == false. The rules don't skip hidden
     * entries for a Player; they refuse any query that could return one.
     *
     * @param {string}  worldId
     * @param {boolean} includeHidden true for the Creator.
     * @returns {Promise<LibraryEntry[]>}
     */
    static async entries(worldId, includeHidden) {
        const entriesCollection = LibraryCollection.getEntriesCollection(worldId);
        const entriesQuery = includeHidden
            ? entriesCollection
            : query(entriesCollection, where('hidden', '==', false));

        const snapshot = await getDocs(entriesQuery.withConverter(LibraryEntry));

        return snapshot.docs
            .map((entryDoc) => entryDoc.data())
            .sort((first, second) => first.name.localeCompare(second.name));
    }

    /**
     * @param {string} worldId
     * @param {string} entryId
     * @returns {Promise<LibraryEntry|null>} null if there is no such entry.
     */
    static async getEntry(worldId, entryId) {
        const snapshot = await getDoc(LibraryCollection.getEntryDoc(worldId, entryId).withConverter(LibraryEntry));

        return snapshot.exists() ? snapshot.data() : null;
    }

    /**
     * A new entry (no id yet) gets an id from Firestore with addDoc. An edit
     * saves over the same document with setDoc.
     *
     * @param {string}       worldId
     * @param {LibraryEntry} entry
     * @returns {Promise<string>} The id it was saved under.
     */
    static async saveEntry(worldId, entry) {
        if (entry.id === null) {
            const created = await addDoc(LibraryCollection.getEntriesCollection(worldId), entry.toFirestore());

            return created.id;
        }

        await setDoc(LibraryCollection.getEntryDoc(worldId, entry.id), entry.toFirestore());

        return entry.id;
    }

    /**
     * Hide an entry from Players, or share it again. Changes one field only.
     *
     * @param {string}  worldId
     * @param {string}  entryId
     * @param {boolean} hidden
     */
    static async setHidden(worldId, entryId, hidden) {
        await updateDoc(LibraryCollection.getEntryDoc(worldId, entryId), { hidden: hidden });
    }

    /**
     * @param {string} worldId
     * @param {string} entryId
     */
    static async deleteEntry(worldId, entryId) {
        await deleteDoc(LibraryCollection.getEntryDoc(worldId, entryId));
    }

    /**
     * Copies a starter pack's library into a World, in one batch: all of it
     * is saved, or none of it. Each entry's pack id becomes its document
     * id. Adding it again saves over the same documents instead of making
     * doubles.
     *
     * The Library's "Add the starter ..." button on an empty tab sends a
     * kind and the ids the World already has, so only the missing entries
     * of that kind are added and nothing the Creator changed is saved over.
     *
     * @param {string}   worldId
     * @param {string}   packId    The World's pack (World.pack).
     * @param {string}   [kind]    Only this kind (a key of entryKinds).
     *                             Left out: every kind.
     * @param {string[]} [haveIds] Ids to skip: the World has them already.
     */
    static async addStarterEntries(worldId, packId, kind = null, haveIds = []) {
        const wanted = starterEntries(packId)
            .filter((entry) => (kind === null || entry.kind === kind) && !haveIds.includes(entry.id));

        if (wanted.length === 0) {
            return;
        }

        const batch = writeBatch(db);

        for (const entry of wanted) {
            batch.set(LibraryCollection.getEntryDoc(worldId, entry.id), entry.toFirestore());
        }

        await batch.commit();
    }
}