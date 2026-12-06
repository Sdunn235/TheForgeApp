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
    setDoc,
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
     * Creator sees everyone's. A Player sees only their own.
     *
     * A Player's query MUST say ownerId == uid. The rules don't skip other
     * people's characters; they refuse any query that could return one.
     *
     * @param {string}  worldId
     * @param {string}  uid       Who is asking.
     * @param {boolean} isCreator true for the World's Creator.
     * @returns {Promise<Character[]>} Players and Npcs.
     */
    static async charactersFor(worldId, uid, isCreator) {
        const charactersCollection = CharacterCollection.getCharactersCollection(worldId);
        const charactersQuery = isCreator
            ? charactersCollection
            : query(charactersCollection, where('ownerId', '==', uid));

        const snapshot = await getDocs(charactersQuery.withConverter(CharacterFactory));

        return snapshot.docs
            .map((characterDoc) => characterDoc.data())
            .sort((first, second) => first.name.localeCompare(second.name));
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
     * edit saves over the same document with setDoc. The page sets ownerId
     * on a new character before it gets here.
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

        await setDoc(CharacterCollection.getCharacterDoc(worldId, character.id), character.toFirestore());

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