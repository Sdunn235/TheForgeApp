import Player from '@/models/Player.js';
import Npc from '@/models/Npc.js';

/**
 * Builds the right kind of character from plain saved data. The data says
 * its type ('player' or 'npc') and the factory picks the class, so no page
 * has to.
 *
 * It is also the converter Firestore uses for characters (the teacher's
 * Meal pattern): .withConverter(CharacterFactory) calls toFirestore() to
 * save one and fromFirestore() to load one. All static: there is never a
 * CharacterFactory object, only the class.
 */
export default class CharacterFactory {
    /**
     * Each character class by its type id. The keys come from the classes
     * (Player.type is 'player'), so the words are still only written once.
     */
    static TYPES = {
        [Player.type]: Player,
        [Npc.type]: Npc,
    };

    /**
     * @param {string} type 'player' or 'npc'.
     * @returns {Function} Player or Npc. An unknown type gets Player.
     */
    static classFor(type) {
        return CharacterFactory.TYPES[type] ?? Player;
    }

    /**
     * A character of the right class from plain data.
     *
     * @param {Object} [data={}] A character as toFirestore() wrote it, or a
     *                           sample's starting data. data.type picks the class.
     * @returns {Character} A Player or an Npc.
     */
    static create(data = {}) {
        const CharacterClass = CharacterFactory.classFor(data.type);

        return new CharacterClass(data);
    }

    /**
     * Firestore's half of the converter for saving.
     *
     * @param {Character} character
     * @returns {Object} The plain data to save.
     */
    static toFirestore(character) {
        return character.toFirestore();
    }

    /**
     * Firestore's half of the converter for loading. A document's id is kept
     * outside its data, so it is put back on the character here.
     *
     * @param {Object} snapshot  One Firestore document.
     * @param {Object} [options] Firestore's read options, passed straight on.
     * @returns {Character} A Player or an Npc.
     */
    static fromFirestore(snapshot, options) {
        const character = CharacterFactory.create(snapshot.data(options));

        character.id = snapshot.id;

        return character;
    }
}