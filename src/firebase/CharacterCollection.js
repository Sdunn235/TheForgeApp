import CharacterFactory from '@/models/CharacterFactory.js';
import { db } from '@/firebase/index.js';
import WorldCollection from '@/firebase/WorldCollection.js';
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    query,
    updateDoc,
    where,
    writeBatch,
} from 'firebase/firestore';

/**
 * Every Firestore call for characters: worlds/{worldId}/characters/{id}.
 * Reads go through CharacterFactory, the converter, so each document comes
 * back as a Player or an Npc, whichever its type says.
 */
export default class CharacterCollection {
    /**
     * The collection's name in Firestore. Written once, here.
     */
    static COLLECTION_NAME = 'characters';

    /**
     * @param {string} worldId
     * @returns {CollectionReference} The address of worlds/{worldId}/characters.
     */
    static getCharactersCollection(worldId) {
        return collection(WorldCollection.getWorldDoc(worldId), CharacterCollection.COLLECTION_NAME);
    }

    /**
     * @param {string} worldId
     * @param {string} characterId
     * @returns {DocumentReference} The address of one character.
     */
    static getCharacterDoc(worldId, characterId) {
        return doc(CharacterCollection.getCharactersCollection(worldId), characterId);
    }

    /**
     * The characters one person may see in a World, sorted by name. The
     * Creator sees every one, hidden too. A Player sees their own (hidden
     * too) and everyone else's that isn't hidden.
     *
     * The rules don't skip characters you can't see; they refuse any query
     * that could return one. So a Player asks two questions the rules can
     * check on their own, "mine" and "not hidden", and the answers are put
     * together. One of your own that isn't hidden is in both, so it is
     * kept once, by its id.
     *
     * @param {string}  worldId
     * @param {string}  uid       Who is asking.
     * @param {boolean} isCreator true for the World's Creator.
     * @returns {Promise<Character[]>} Players and Npcs.
     */
    static async charactersFor(worldId, uid, isCreator) {
        const charactersCollection = CharacterCollection.getCharactersCollection(worldId).withConverter(CharacterFactory);
        const byId = new Map();

        if (isCreator) {
            const snapshot = await getDocs(charactersCollection);

            await CharacterCollection.fillMissingHidden(snapshot);

            for (const characterDoc of snapshot.docs) {
                byId.set(characterDoc.id, characterDoc.data());
            }
        } else {
            const [mine, shown] = await Promise.all([
                getDocs(query(charactersCollection, where('ownerId', '==', uid))),
                getDocs(query(charactersCollection, where('hidden', '==', false))),
            ]);

            for (const characterDoc of [...mine.docs, ...shown.docs]) {
                byId.set(characterDoc.id, characterDoc.data());
            }
        }

        return [...byId.values()].sort((first, second) => first.name.localeCompare(second.name));
    }

    /**
     * Characters saved before Shown / Hidden (B-102) have no hidden field,
     * so a Player's "not hidden" question skips them. When the Creator
     * opens the Roster, those get hidden: false (Shown, the default) in
     * one batch. The rules let the Creator change that one field.
     *
     * @param {QuerySnapshot} snapshot The Creator's read of every character.
     */
    static async fillMissingHidden(snapshot) {
        const missing = snapshot.docs.filter((characterDoc) => characterDoc.get('hidden') === undefined);

        if (missing.length === 0) {
            return;
        }

        const batch = writeBatch(db);

        for (const characterDoc of missing) {
            batch.update(characterDoc.ref, { hidden: false });
        }

        try {
            await batch.commit();
        } catch (problem) {
            // The Roster still works for the Creator; Players just won't
            // see these until the next try
            console.error(problem);
        }
    }

    /**
     * Hide a character from the other Players, or show it again. Changes
     * one field only, so the Creator can do it to anyone's character.
     *
     * @param {string}  worldId
     * @param {string}  characterId
     * @param {boolean} hidden
     */
    static async setHidden(worldId, characterId, hidden) {
        await updateDoc(CharacterCollection.getCharacterDoc(worldId, characterId), { hidden: hidden });
    }

    /**
     * One character. The rules refuse a Player who asks for someone else's,
     * so the caller catches that.
     *
     * @param {string} worldId
     * @param {string} characterId
     * @returns {Promise<Character|null>} A Player or an Npc; null if there is no such character.
     */
    static async getCharacter(worldId, characterId) {
        const snapshot = await getDoc(CharacterCollection.getCharacterDoc(worldId, characterId).withConverter(CharacterFactory));

        return snapshot.exists() ? snapshot.data() : null;
    }

    /**
     * A new character (no id yet) gets an id from Firestore with addDoc. An
     * edit saves its fields over the same document with updateDoc. The page
     * sets ownerId on a new character before it gets here.
     *
     * An edit leaves hidden out. Only the Roster's Shown / Hidden switch
     * changes it, so a save from Character Design can't undo a hide the
     * Creator made while the form was open.
     *
     * @param {string}    worldId
     * @param {Character} character
     * @returns {Promise<string>} The id it was saved under.
     */
    static async saveCharacter(worldId, character) {
        if (character.id === null) {
            const created = await addDoc(CharacterCollection.getCharactersCollection(worldId), character.toFirestore());

            return created.id;
        }

        const changes = character.toFirestore();
        delete changes.hidden;

        await updateDoc(CharacterCollection.getCharacterDoc(worldId, character.id), changes);

        return character.id;
    }

    /**
     * Saves new characters in one batch: all of them, or none. doc() with
     * only the collection makes a new document address with its own id,
     * the same thing addDoc does for one.
     *
     * @param {string}      worldId
     * @param {Character[]} characters
     */
    static async addCharacters(worldId, characters) {
        const batch = writeBatch(db);

        for (const character of characters) {
            batch.set(doc(CharacterCollection.getCharactersCollection(worldId)), character.toFirestore());
        }

        await batch.commit();
    }

    /**
     * @param {string} worldId
     * @param {string} characterId
     */
    static async deleteCharacter(worldId, characterId) {
        await deleteDoc(CharacterCollection.getCharacterDoc(worldId, characterId));
    }
}