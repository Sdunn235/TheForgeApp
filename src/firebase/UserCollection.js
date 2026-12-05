import { db } from '@/firebase/index.js';
import User from '@/models/User.js';
import { collection, doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore';

/**
 * Every Firestore call for users/. The pages never call Firestore
 * themselves; they ask this class.
 */
export default class UserCollection {
    /**
     * The collection's name in Firestore. Written once, here.
     */
    static COLLECTION_NAME = 'users';

    /**
     * @returns {CollectionReference} The address of users/.
     */
    static getUsersCollection() {
        return collection(db, UserCollection.COLLECTION_NAME);
    }

    /**
     * @param {string} uid
     * @returns {DocumentReference} The address of users/{uid}.
     */
    static getUserDoc(uid) {
        return doc(UserCollection.getUsersCollection(), uid);
    }

    /**
     * Reads one user. withConverter(User) means Firestore hands back a User,
     * built by User.fromFirestore, instead of plain data.
     *
     * @param {string} uid
     * @returns {Promise<User|undefined>} undefined if there is no such user.
     */
    static async getUser(uid) {
        const snapshot = await getDoc(UserCollection.getUserDoc(uid).withConverter(User));

        return snapshot.data();
    }

    /**
     * Display names for a list of users, for member lists and "Run by".
     * new Set drops repeated ids, so each user is read once.
     *
     * @param {string[]} uids
     * @returns {Promise<Object>} Names by user id: { abc123: 'Grimm Stark' }.
     */
    static async displayNames(uids) {
        const unique = [...new Set(uids)];
        const users = await Promise.all(unique.map((uid) => UserCollection.getUser(uid)));
        const names = {};

        unique.forEach((uid, index) => {
            names[uid] = users[index] ? users[index].displayName : 'Unknown player';
        });

        return names;
    }

    /**
     * Watches one user's document. whenChanged gets the User right away,
     * then again every time the document changes. Before the document
     * exists (just after sign up) it gets undefined. If the read is refused,
     * the error is logged and whenChanged gets undefined, so the app never
     * waits forever.
     *
     * @param {string}   uid
     * @param {Function} whenChanged Called with a User, or undefined.
     * @returns {Function} Call it to stop watching.
     */
    static watchUser(uid, whenChanged) {
        const userDoc = UserCollection.getUserDoc(uid).withConverter(User);

        return onSnapshot(
            userDoc,
            (snapshot) => whenChanged(snapshot.data()),
            (error) => {
                console.error('Could not read the user:', error);
                whenChanged(undefined);
            },
        );
    }

    /**
     * Saves a user under their own uid. setDoc creates the document, or
     * replaces it if it is already there.
     *
     * @param {User} user
     * @returns {Promise<void>}
     */
    static setUser(user) {
        return setDoc(UserCollection.getUserDoc(user.id), user.toFirestore());
    }
}