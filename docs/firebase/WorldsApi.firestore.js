import {
    addDoc,
    arrayUnion,
    collection,
    collectionGroup,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    query,
    serverTimestamp,
    setDoc,
    updateDoc,
    where,
    writeBatch,
} from 'firebase/firestore';
// CHANGE THIS to the file the login work made at home (whatever exports
// the Firestore database: getFirestore(app)).
import { db } from '@/firebase.js';
import World from '@/models/World.js';

// A Firestore document → a World. The id lives on the document, not in
// its data, which is why World.fromData takes them apart.
function worldFromSnapshot(snapshot) {
    return World.fromData(snapshot.id, snapshot.data());
}

// A request document → the same shape the sample WorldsApi hands back.
// sentAt is a Firestore Timestamp; the pages get an ISO date, like before.
// It can be null for a moment while the server fills it in.
function requestFromSnapshot(snapshot) {
    const data = snapshot.data();

    return {
        uid: snapshot.id,
        status: data.status,
        sentAt: data.sentAt ? data.sentAt.toDate().toISOString() : '',
    };
}

/**
 * Every read and write for Worlds, join requests, and display names, on
 * Firestore. The same methods, arguments, and results as the sample
 * version, so no page changes. Firestore hands back fresh objects on every
 * read, so "reads are copies" now comes for free.
 *
 * The security rules (firestore.rules) decide who may do what. These
 * methods only ask; a refused call throws, and the pages already catch
 * that and show their error message.
 */
export default class WorldsApi {
    /**
     * @param {string} uid
     * @returns {Promise<World[]>} The Worlds this user made.
     */
    static async worldsCreatedBy(uid) {
        const snapshot = await getDocs(query(collection(db, 'worlds'), where('ownerId', '==', uid)));

        return snapshot.docs.map(worldFromSnapshot);
    }

    /**
     * @param {string} uid
     * @returns {Promise<World[]>} The Worlds this user is a Player in.
     */
    static async worldsPlayedBy(uid) {
        const snapshot = await getDocs(query(collection(db, 'worlds'), where('memberIds', 'array-contains', uid)));

        return snapshot.docs.map(worldFromSnapshot);
    }

    /**
     * @param {string} id
     * @returns {Promise<World|null>} The World, or null if there isn't one.
     */
    static async getWorld(id) {
        const snapshot = await getDoc(doc(db, 'worlds', id));

        return snapshot.exists() ? worldFromSnapshot(snapshot) : null;
    }

    /**
     * Save a World. A new one gets its id from Firestore (addDoc). An edit
     * only writes the four fields the form owns, so the owner and the
     * member list can't be overwritten by an old copy.
     *
     * @param {World} world
     * @returns {Promise<string>} The id it was saved under.
     */
    static async saveWorld(world) {
        const data = world.toData();

        if (world.id === null) {
            const created = await addDoc(collection(db, 'worlds'), { ...data, createdAt: serverTimestamp() });

            return created.id;
        }

        await updateDoc(doc(db, 'worlds', world.id), {
            name: data.name,
            description: data.description,
            genre: data.genre,
            terms: data.terms,
        });

        return world.id;
    }

    /**
     * Delete a World, its join requests, and its Library. Firestore does
     * NOT delete a document's subcollections with it, so they go in the
     * same batch (all or nothing). Characters join this list once they
     * exist (B-63). A batch allows 500 writes, which a class-project World
     * stays well under.
     *
     * @param {string} id
     */
    static async deleteWorld(id) {
        const [requests, entries] = await Promise.all([
            getDocs(collection(db, 'worlds', id, 'requests')),
            getDocs(collection(db, 'worlds', id, 'entries')),
        ]);
        const batch = writeBatch(db);

        requests.docs.forEach((request) => batch.delete(request.ref));
        entries.docs.forEach((entry) => batch.delete(entry.ref));
        batch.delete(doc(db, 'worlds', id));
        await batch.commit();
    }

    /**
     * @param {string} worldId
     * @returns {Promise<Object[]>} The requests still waiting, oldest first.
     *                              Sorted here, not with orderBy, so
     *                              Firestore needs no extra index.
     */
    static async pendingRequests(worldId) {
        const snapshot = await getDocs(query(collection(db, 'worlds', worldId, 'requests'), where('status', '==', 'pending')));

        return snapshot.docs
            .map(requestFromSnapshot)
            .sort((first, second) => first.sentAt.localeCompare(second.sentAt));
    }

    /**
     * Let someone in. Both writes in one batch, so a request is never
     * marked approved without the person becoming a Player. arrayUnion
     * adds the uid only if it isn't there already.
     *
     * @param {string} worldId
     * @param {string} uid The person who asked.
     */
    static async approveRequest(worldId, uid) {
        const batch = writeBatch(db);

        batch.update(doc(db, 'worlds', worldId, 'requests', uid), { status: 'approved' });
        batch.update(doc(db, 'worlds', worldId), { memberIds: arrayUnion(uid) });
        await batch.commit();
    }

    /**
     * Turn someone down: their request is deleted, so they can ask again.
     *
     * @param {string} worldId
     * @param {string} uid The person who asked.
     */
    static async declineRequest(worldId, uid) {
        await deleteDoc(doc(db, 'worlds', worldId, 'requests', uid));
    }

    /**
     * Every World this user didn't make. Filtered here rather than with
     * where('ownerId', '!=', uid), which needs an index and drops any
     * World missing the field. Fine at class-project size.
     *
     * @param {string} uid
     * @returns {Promise<World[]>}
     */
    static async worldsToFind(uid) {
        const snapshot = await getDocs(collection(db, 'worlds'));

        return snapshot.docs
            .map(worldFromSnapshot)
            .filter((world) => world.ownerId !== uid);
    }

    /**
     * The Worlds this user is waiting to join. collectionGroup searches
     * every World's requests at once. Only uid is in the query (status is
     * checked here), so it needs one single-field index, not a composite
     * one. request.ref.parent.parent is the World the request sits in.
     *
     * @param {string} uid
     * @returns {Promise<World[]>}
     */
    static async worldsRequestedBy(uid) {
        const snapshot = await getDocs(query(collectionGroup(db, 'requests'), where('uid', '==', uid)));
        const waiting = snapshot.docs.filter((request) => request.data().status === 'pending');
        const worlds = await Promise.all(waiting.map((request) => getDoc(request.ref.parent.parent)));

        return worlds
            .filter((world) => world.exists())
            .map(worldFromSnapshot);
    }

    /**
     * Ask to join. The request's id is the asker's uid, so asking twice
     * writes the same document instead of making a second one.
     *
     * @param {string} worldId
     * @param {string} uid The person asking.
     */
    static async sendRequest(worldId, uid) {
        const world = await WorldsApi.getWorld(worldId);

        if (world === null) {
            throw new Error('There is no World with the id ' + worldId);
        }

        if (world.isMember(uid)) {
            return;
        }

        const requestRef = doc(db, 'worlds', worldId, 'requests', uid);
        const existing = await getDoc(requestRef);

        if (existing.exists() && existing.data().status === 'pending') {
            return;
        }

        await setDoc(requestRef, { uid, status: 'pending', sentAt: serverTimestamp() });
    }

    /**
     * Take back a request that hasn't been answered yet.
     *
     * @param {string} worldId
     * @param {string} uid The person who asked.
     */
    static async cancelRequest(worldId, uid) {
        await deleteDoc(doc(db, 'worlds', worldId, 'requests', uid));
    }

    /**
     * Display names from users/{uid}, the documents Sign Up already
     * writes. new Set drops repeated ids, so each user is read once.
     *
     * @param {string[]} uids
     * @returns {Promise<Object>} Names by user id.
     */
    static async displayNames(uids) {
        const unique = [...new Set(uids)];
        const snapshots = await Promise.all(unique.map((uid) => getDoc(doc(db, 'users', uid))));
        const names = {};

        snapshots.forEach((snapshot, index) => {
            names[unique[index]] = snapshot.exists() ? snapshot.data().displayName : 'Unknown player';
        });

        return names;
    }
}
