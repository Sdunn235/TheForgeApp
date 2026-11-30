/**
 * A person with an account. The document id is their Firebase Auth uid,
 * so their user document is always users/{uid} and never needs a search.
 *
 * displayName is the one name the rest of the database copies (a World's
 * ownerName and memberNames, a character's ownerName).
 */
export default class User {
    /**
     * @param {Object} [source={}] Saved data, or { id, displayName, email }
     *                             for a new account.
     */
    constructor(source = {}) {
        this.id = source.id || '';
        this.displayName = source.displayName || '';
        this.email = source.email || '';
        this.createdAt = source.createdAt || new Date();
    }

    /**
     * A blank User (no id) stands for "nobody is logged in". That way the
     * app always has a User to read and never has to check for null.
     *
     * @returns {boolean}
     */
    get isSignedIn() {
        return this.id !== '';
    }

    /**
     * What is saved. The id is left out: it is the document's id, not a field.
     *
     * @returns {{displayName: string, email: string, createdAt: Date}}
     */
    toFirestore() {
        return {
            displayName: this.displayName,
            email: this.email,
            createdAt: this.createdAt,
        };
    }

    /**
     * Builds a User from a Firestore document. Firestore hands dates back as
     * its own Timestamp, so toDate() turns it back into a normal Date.
     *
     * @param {DocumentSnapshot} snapshot The document Firestore read.
     * @param {Object}           options  Passed on to snapshot.data().
     * @returns {User}
     */
    static fromFirestore(snapshot, options) {
        const data = snapshot.data(options);

        return new User({
            id: snapshot.id,
            displayName: data.displayName,
            email: data.email,
            createdAt: data.createdAt ? data.createdAt.toDate() : undefined,
        });
    }
}