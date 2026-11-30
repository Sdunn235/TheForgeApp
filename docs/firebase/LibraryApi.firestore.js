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
// CHANGE THIS to the file the login work made at home (see README step 2)
import { db } from '@/firebase.js';
import LibraryEntry from '@/models/LibraryEntry.js';
import { starterEntries } from '@/data/starterLibrary.js';

function entriesOf(worldId) {
    return collection(db, 'worlds', worldId, 'entries');
}

function entryFromSnapshot(snapshot) {
    return LibraryEntry.fromData(snapshot.id, snapshot.data());
}

/**
 * A World's Library on Firestore: worlds/{worldId}/entries/{entryId}.
 * Same methods, arguments, and results as the sample LibraryApi, so the
 * Library and the Entry Designer don't change.
 */
export default class LibraryApi {
    /**
     * @param {string}  worldId
     * @param {boolean} includeHidden true for the Creator. A Player's query
     *                                MUST say hidden == false: the rules
     *                                refuse any query that could return a
     *                                hidden entry, instead of skipping it.
     * @returns {Promise<LibraryEntry[]>} Every kind, sorted by name.
     */
    static async entries(worldId, includeHidden) {
        const ask = includeHidden ? entriesOf(worldId) : query(entriesOf(worldId), where('hidden', '==', false));
        const snapshot = await getDocs(ask);

        return snapshot.docs
            .map(entryFromSnapshot)
            .sort((first, second) => first.name.localeCompare(second.name));
    }

    /**
     * @param {string} worldId
     * @param {string} entryId
     * @returns {Promise<LibraryEntry|null>}
     */
    static async getEntry(worldId, entryId) {
        const snapshot = await getDoc(doc(db, 'worlds', worldId, 'entries', entryId));

        return snapshot.exists() ? entryFromSnapshot(snapshot) : null;
    }

    /**
     * @param {string}       worldId
     * @param {LibraryEntry} entry
     * @returns {Promise<string>} The id it was saved under.
     */
    static async saveEntry(worldId, entry) {
        if (entry.id === null) {
            const created = await addDoc(entriesOf(worldId), entry.toData());

            return created.id;
        }

        await setDoc(doc(db, 'worlds', worldId, 'entries', entry.id), entry.toData());

        return entry.id;
    }

    /**
     * @param {string}  worldId
     * @param {string}  entryId
     * @param {boolean} hidden
     */
    static async setHidden(worldId, entryId, hidden) {
        await updateDoc(doc(db, 'worlds', worldId, 'entries', entryId), { hidden });
    }

    /**
     * @param {string} worldId
     * @param {string} entryId
     */
    static async deleteEntry(worldId, entryId) {
        await deleteDoc(doc(db, 'worlds', worldId, 'entries', entryId));
    }

    /**
     * The starter library in one batch (about 110 writes; a batch allows
     * up to 500). doc(entriesOf(...)) with no id makes a new id.
     *
     * @param {string} worldId
     */
    static async addStarterEntries(worldId) {
        const batch = writeBatch(db);

        for (const data of starterEntries()) {
            batch.set(doc(entriesOf(worldId)), data);
        }

        await batch.commit();
    }

    /**
     * Not needed on Firestore: WorldsApi.deleteWorld deletes the entries in
     * the same batch as the World. Kept so the two versions match.
     */
    static deleteLibrary() {
    }
}
