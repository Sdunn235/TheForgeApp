import { genres } from '@/data/genres.js';

/**
 * One World: a setting someone is building, with its own words for things
 * (terms), its Creator, and its Players. No Vue and no Firebase code here.
 * WorldCollection reads a document as a World through fromFirestore(),
 * and saves a World as plain data through toFirestore().
 *
 * Roles belong to a World, not to an account: the same user can be the
 * Creator of one World and a Player in another. So the World answers
 * "what is this user here?" (roleFor), not the user.
 */
export default class World {
    /**
     * The two roles, by id. static: one set for every World.
     */
    static roles = { creator: 'creator', player: 'player' };

    /**
     * The World that is open, for its words. The models read their labels
     * from it (World.current.term('strength')), so a Cyberpunk World's
     * Strength reads "Body" everywhere. CharacterLibrary.use() sets it when
     * a World's page loads; outside a World it is a plain Fantasy World.
     */
    static current = new World();

    /**
     * Test World: every new account joins it as a Player on sign up, so a
     * peer tester has a World to try straight away. The same id is in
     * firestore.rules, which allow joining this World without a request.
     */
    static TEST_WORLD_ID = 'Bw3zIyI36M2J3GPO30uj';

    /**
     * The longest description, in characters. Twice the longest one a
     * Creator wrote in peer testing. The form's box stops typing there.
     */
    static DESCRIPTION_MAX = 2000;

    /**
     * @param {Object} [source={}] A saved World, or nothing for a new one.
     */
    constructor(source = {}) {
        this.id = source.id || null;
        this.name = source.name || '';
        this.description = source.description || '';
        this.genre = source.genre || 'fantasy';
        // The genre's words first, then any the Creator renamed on top.
        // A copy, so renaming a term never changes the preset itself.
        this.terms = { ...World.termsFor(this.genre), ...(source.terms || {}) };
        // Which starter pack its Library was copied from. It decides the
        // spell schools, skill categories, abilities and creature types, so
        // it never changes after the World is made, even if the genre does.
        this.pack = source.pack || World.packFor(this.genre);
        // The Creator's user id. The Creator is NOT in memberIds:
        // memberIds is the Players only.
        this.ownerId = source.ownerId || null;
        this.memberIds = Array.isArray(source.memberIds) ? [...source.memberIds] : [];
        // When it was made. Firestore hands back its own Timestamp, which
        // fromFirestore turns back into a Date.
        this.createdAt = source.createdAt || new Date();
    }

    /**
     * A fresh copy of a genre's terms. An unknown genre gets Custom's.
     *
     * @param {string} genre A key of genres (data/genres.js).
     * @returns {Object} The terms, by key.
     */
    static termsFor(genre) {
        const preset = genres[genre] || genres.custom;

        return { ...preset.terms };
    }

    /**
     * The starter pack a new World of this genre gets.
     *
     * @param {string} genre
     * @returns {string} A key of starterPacks.
     */
    static packFor(genre) {
        return (genres[genre] || genres.custom).pack;
    }

    /**
     * Builds a World from a Firestore document. Used through
     * .withConverter(World), so Firestore calls this on every read.
     * The id lives on the document, not in its data, so it is put back here.
     *
     * @param {DocumentSnapshot} snapshot The document Firestore read.
     * @param {Object}           options  Passed on to snapshot.data().
     * @returns {World}
     */
    static fromFirestore(snapshot, options) {
        const data = snapshot.data(options);

        return new World({
            ...data,
            id: snapshot.id,
            // Worlds made before there were packs all got Fantasy's
            pack: data.pack || 'fantasy',
            createdAt: data.createdAt ? data.createdAt.toDate() : undefined,
        });
    }

    /**
     * @returns {number} The Creator plus every Player.
     */
    get memberCount() {
        return this.memberIds.length + 1;
    }

    /**
     * Switch genre. A term still using the old genre's word (or left
     * blank) takes the new genre's word. A term the Creator renamed keeps
     * the rename, so switching genre never throws their work away.
     *
     * @param {string} genre A key of genres (data/genres.js).
     */
    applyGenre(genre) {
        const oldTerms = World.termsFor(this.genre);
        const newTerms = World.termsFor(genre);

        for (const key in newTerms) {
            if (!this.terms[key] || this.terms[key] === oldTerms[key]) {
                this.terms[key] = newTerms[key];
            }
        }
        this.genre = genre;

        // Only a World that isn't saved yet follows the genre to a new
        // pack; a saved one keeps the pack its Library came from
        if (this.id === null) {
            this.pack = World.packFor(genre);
        }
    }

    /**
     * This World's word for a term. A term left blank falls back to the
     * app's own word, so a heading is never empty.
     *
     * @param {string} key A key of the genre terms (data/genres.js):
     *                     spells, schools, health, strength...
     * @returns {string}
     */
    term(key) {
        return this.terms[key] || genres.fantasy.terms[key] || key;
    }

    /**
     * One of a term, for buttons and headings: "New Program", not "New
     * Programs". "ies" becomes "y" ("Categories" → "Category"), and a
     * plural s is dropped ("Status effects" → "Status effect"). A word
     * that isn't a plural ("Gear", "Bandwidth") stays as it is.
     *
     * @param {string} key spells, schools, items, abilities...
     * @returns {string}
     */
    termOne(key) {
        const word = this.term(key);

        if (word.endsWith('ies')) {
            return word.slice(0, -3) + 'y';
        }

        return word.endsWith('s') && !word.endsWith('ss') ? word.slice(0, -1) : word;
    }

    /**
     * The short name in a term's brackets, for badges and bars: "MP" from
     * "Mana (MP)". A term with no brackets gives its first two letters
     * ("Bandwidth" → "BA").
     *
     * @param {string} key health, mana, or stamina.
     * @returns {string}
     */
    termShort(key) {
        const word = this.term(key);
        const inBrackets = word.match(/\(([^)]+)\)/);

        return inBrackets === null ? word.slice(0, 2).toUpperCase() : inBrackets[1].trim();
    }

    /**
     * A term without its short name: "Mana" from "Mana (MP)".
     *
     * @param {string} key health, mana, or stamina.
     * @returns {string}
     */
    termLong(key) {
        return this.term(key).replace(/\s*\([^)]*\)\s*/, ' ').trim();
    }

    /**
     * @param {string} uid The signed-in user's id.
     * @returns {string|null} 'creator', 'player', or null for not a member.
     */
    roleFor(uid) {
        if (uid && uid === this.ownerId) {
            return World.roles.creator;
        }

        if (this.memberIds.includes(uid)) {
            return World.roles.player;
        }

        return null;
    }

    /**
     * @param {string} uid
     * @returns {boolean} true if this user made the World.
     */
    isCreator(uid) {
        return this.roleFor(uid) === World.roles.creator;
    }

    /**
     * @param {string} uid
     * @returns {boolean} true for the Creator and every Player.
     */
    isMember(uid) {
        return this.roleFor(uid) !== null;
    }

    /**
     * Add a Player (an approved join request). Does nothing if they are
     * already in, or if they are the Creator.
     *
     * @param {string} uid
     */
    addMember(uid) {
        if (!this.isMember(uid)) {
            this.memberIds.push(uid);
        }
    }

    /**
     * Take a Player out. The Creator can't be removed this way.
     *
     * @param {string} uid
     */
    removeMember(uid) {
        this.memberIds = this.memberIds.filter((memberId) => memberId !== uid);
    }

    /**
     * The World as plain data for Firestore, which can't save a class
     * instance. The id is left out: Firestore keeps it on the document.
     *
     * @returns {Object}
     */
    toFirestore() {
        return {
            name: this.name,
            description: this.description,
            genre: this.genre,
            terms: { ...this.terms },
            pack: this.pack,
            ownerId: this.ownerId,
            memberIds: [...this.memberIds],
            createdAt: this.createdAt,
        };
    }
}