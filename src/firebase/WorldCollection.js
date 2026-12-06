import { db } from '@/firebase/index.js';
import World from '@/models/World.js';
import { addDoc, arrayUnion, collection, doc, getDoc, getDocs, query, updateDoc, where, writeBatch } from 'firebase/firestore';

/**
 * Every Firestore call for worlds/. The pages never call Firestore
 * themselves; they ask this class. The security rules (firestore.rules)
 * decide who may do what: a refused call throws, and the pages already
 * catch that and show their error message.
 */
export default class WorldCollection {
    /**
     * The collection's name in Firestore. Written once, here.
     */
    static COLLECTION_NAME = 'worlds';

    /**
     * The collections that live under each World. Firestore does NOT
     * delete these when the World is deleted, so deleteWorld clears them.
     */
    static SUBCOLLECTIONS = ['requests', 'entries', 'characters'];

    /**
     * @returns {CollectionReference} The address of worlds/.
     */
    static getWorldsCollection() {
        return collection(db, WorldCollection.COLLECTION_NAME);
    }

    /**
     * @param {string} worldId
     * @returns {DocumentReference} The address of worlds/{worldId}.
     */
    static getWorldDoc(worldId) {
        return doc(WorldCollection.getWorldsCollection(), worldId);
    }

    /**
     * Reads one World. withConverter(World) means Firestore hands back a
     * World, built by World.fromFirestore, instead of plain data.
     *
     * @param {string} worldId
     * @returns {Promise<World|null>} null if there is no such World.
     */
    static async getWorld(worldId) {
        const snapshot = await getDoc(WorldCollection.getWorldDoc(worldId).withConverter(World));

        return snapshot.exists() ? snapshot.data() : null;
    }

    /**
     * @param {string} uid
     * @returns {Promise<World[]>} The Worlds this user made.
     */
    static async worldsCreatedBy(uid) {
        const worldsQuery = query(
            WorldCollection.getWorldsCollection(),
            where('ownerId', '==', uid),
        ).withConverter(World);
        const snapshot = await getDocs(worldsQuery);

        return snapshot.docs.map((worldDoc) => worldDoc.data());
    }

    /**
     * array-contains finds the Worlds whose memberIds list has this uid in it.
     *
     * @param {string} uid
     * @returns {Promise<World[]>} The Worlds this user is a Player in.
     */
    static async worldsPlayedBy(uid) {
        const worldsQuery = query(
            WorldCollection.getWorldsCollection(),
            where('memberIds', 'array-contains', uid),
        ).withConverter(World);
        const snapshot = await getDocs(worldsQuery);

        return snapshot.docs.map((worldDoc) => worldDoc.data());
    }

    /**
     * Every World this user didn't make, for Find a World. Filtered here
     * instead of with where('ownerId', '!=', uid), which needs an index.
     * Fine at class-project size.
     *
     * @param {string} uid
     * @returns {Promise<World[]>}
     */
    static async worldsToFind(uid) {
        const snapshot = await getDocs(WorldCollection.getWorldsCollection().withConverter(World));

        return snapshot.docs
            .map((worldDoc) => worldDoc.data())
            .filter((world) => world.ownerId !== uid);
    }

    /**
     * Saves a World. A new one (no id yet) gets its id from Firestore
     * (addDoc). An edit only writes the four fields the form owns, so an
     * old copy can't undo an approval that happened while it was open.
     *
     * @param {World} world
     * @returns {Promise<string>} The id it was saved under.
     */
    static async saveWorld(world) {
        if (world.id === null) {
            const created = await addDoc(WorldCollection.getWorldsCollection(), world.toFirestore());

            return created.id;
        }

        await updateDoc(WorldCollection.getWorldDoc(world.id), {
            name: world.name,
            description: world.description,
            genre: world.genre,
            terms: { ...world.terms },
        });

        return world.id;
    }

    /**
     * Puts a new account into Test World as a Player, for peer testing.
     * arrayUnion adds the id to memberIds on Firestore's side, without
     * reading the list first. The rules allow this for Test World only,
     * and only for adding yourself.
     *
     * @param {string} uid The new account's id.
     * @returns {Promise<void>}
     */
    static async joinTestWorld(uid) {
        await updateDoc(WorldCollection.getWorldDoc(World.TEST_WORLD_ID), { memberIds: arrayUnion(uid) });
    }

    /**
     * Deletes a World and everything under it, in one batch: all of it
     * goes, or none of it does. A batch allows 500 writes, which a
     * class-project World stays well under.
     *
     * @param {string} worldId
     * @returns {Promise<void>}
     */
    static async deleteWorld(worldId) {
        const worldDoc = WorldCollection.getWorldDoc(worldId);
        const children = await Promise.all(
            WorldCollection.SUBCOLLECTIONS.map((name) => getDocs(collection(worldDoc, name))),
        );
        const batch = writeBatch(db);

        children.forEach((snapshot) => {
            snapshot.docs.forEach((child) => batch.delete(child.ref));
        });
        batch.delete(worldDoc);
        await batch.commit();
    }
}