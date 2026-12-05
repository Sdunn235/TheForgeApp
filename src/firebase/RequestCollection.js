import { db } from '@/firebase/index.js';
import WorldCollection from '@/firebase/WorldCollection.js';
import World from '@/models/World.js';
import {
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
    where,
    writeBatch,
} from 'firebase/firestore';

/**
 * A request document as the pages use it. sentAt is a Firestore
 * Timestamp; it can be null for a moment while the server fills it in.
 *
 * @param {DocumentSnapshot} snapshot
 * @returns {{uid: string, status: string, sentAt: Date}}
 */
function requestFromSnapshot(snapshot) {
    const data = snapshot.data();

    return {
        uid: snapshot.id,
        status: data.status,
        sentAt: data.sentAt ? data.sentAt.toDate() : new Date(),
    };
}

/**
 * Every Firestore call for join requests: worlds/{worldId}/requests/{uid}.
 * A request's id IS the asker's uid, so each person has at most one
 * request per World.
 */
export default class RequestCollection {
    /**
     * The collection's name in Firestore. Written once, here.
     */
    static COLLECTION_NAME = 'requests';

    /**
     * @param {string} worldId
     * @returns {CollectionReference} The address of worlds/{worldId}/requests.
     */
    static getRequestsCollection(worldId) {
        return collection(WorldCollection.getWorldDoc(worldId), RequestCollection.COLLECTION_NAME);
    }

    /**
     * @param {string} worldId
     * @param {string} uid The person who asked.
     * @returns {DocumentReference} The address of one request.
     */
    static getRequestDoc(worldId, uid) {
        return doc(RequestCollection.getRequestsCollection(worldId), uid);
    }

    /**
     * The requests still waiting on a World, oldest first. Sorted here,
     * not with orderBy, so Firestore needs no extra index.
     *
     * @param {string} worldId
     * @returns {Promise<Object[]>}
     */
    static async pendingRequests(worldId) {
        const pendingQuery = query(
            RequestCollection.getRequestsCollection(worldId),
            where('status', '==', 'pending'),
        );
        const snapshot = await getDocs(pendingQuery);

        return snapshot.docs
            .map(requestFromSnapshot)
            .sort((first, second) => first.sentAt - second.sentAt);
    }

    /**
     * Ask to join. Does nothing if this person is already in the World or
     * already waiting, because the rules only let a person CREATE a
     * request, never change one.
     *
     * @param {string} worldId
     * @param {string} uid The person asking.
     * @returns {Promise<void>}
     */
    static async sendRequest(worldId, uid) {
        const world = await WorldCollection.getWorld(worldId);

        if (world === null) {
            throw new Error('There is no World with the id ' + worldId);
        }

        if (world.isMember(uid)) {
            return;
        }

        const requestDoc = RequestCollection.getRequestDoc(worldId, uid);
        const existing = await getDoc(requestDoc);

        if (existing.exists()) {
            return;
        }

        await setDoc(requestDoc, { uid: uid, status: 'pending', sentAt: serverTimestamp() });
    }

    /**
     * Take back a request that hasn't been answered yet.
     *
     * @param {string} worldId
     * @param {string} uid The person who asked.
     * @returns {Promise<void>}
     */
    static cancelRequest(worldId, uid) {
        return deleteDoc(RequestCollection.getRequestDoc(worldId, uid));
    }

    /**
     * Turn someone down. Their request is deleted, so they can ask again.
     *
     * @param {string} worldId
     * @param {string} uid The person who asked.
     * @returns {Promise<void>}
     */
    static declineRequest(worldId, uid) {
        return deleteDoc(RequestCollection.getRequestDoc(worldId, uid));
    }

    /**
     * Let someone in. Both writes go in one batch, so a request is never
     * marked approved without the person becoming a Player.
     *
     * @param {string} worldId
     * @param {string} uid The person who asked.
     * @returns {Promise<void>}
     */
    static approveRequest(worldId, uid) {
        const batch = writeBatch(db);

        batch.update(RequestCollection.getRequestDoc(worldId, uid), { status: 'approved' });
        batch.update(WorldCollection.getWorldDoc(worldId), { memberIds: arrayUnion(uid) });

        return batch.commit();
    }

    /**
     * The Worlds this user is still waiting to join, for My Worlds.
     * collectionGroup searches every World's requests at once (it needs
     * the uid index in firestore.indexes.json). request.ref.parent.parent
     * walks up from the request to the World it sits under.
     *
     * @param {string} uid
     * @returns {Promise<World[]>}
     */
    static async worldsRequestedBy(uid) {
        const mineQuery = query(collectionGroup(db, RequestCollection.COLLECTION_NAME), where('uid', '==', uid));
        const snapshot = await getDocs(mineQuery);
        const waiting = snapshot.docs.filter((request) => request.data().status === 'pending');
        const worlds = await Promise.all(
            waiting.map((request) => getDoc(request.ref.parent.parent.withConverter(World))),
        );

        return worlds
            .filter((worldDoc) => worldDoc.exists())
            .map((worldDoc) => worldDoc.data());
    }
}