import Character from '@/models/Character.js';

/**
 * A player's character. Who plays it is its ownerId (on Character), the
 * account that forged it. Where a Player and an Npc differ, each class
 * answers for itself, so nothing asks "is this an NPC?".
 */
export default class Player extends Character {
    /**
     * The only place the string 'player' is written. Everywhere else uses
     * Player.type (the teacher's Book.type pattern).
     */
    static type = 'player';

    static label = 'Player';
}
