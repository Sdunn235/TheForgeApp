import Entry from '@/models/Entry.js';
import { fantasyPack } from '@/data/packs/fantasy.js';

/**
 * An item in the bag. Adds the slot it fits and how many are spare to Entry.
 * qty counts the SPARE ones: putting one on takes it out of qty, and
 * taking it off puts it back (see Inventory.equip).
 */
export default class Item extends Entry {
    /**
     * Every item in the starter data.
     */
    static library = fantasyPack.items;

    /**
     * The kinds of thing an item can be, by id. The row badge shows the
     * label; a gear slot's accepts names one of these ids.
     */
    static SLOTS = {
        head: { label: 'Head' },
        body: { label: 'Body' },
        hand: { label: 'Hand' },
        legs: { label: 'Legs' },
        accessory: { label: 'Accessory' },
        consumable: { label: 'Consumable' },
    };

    /**
     * How many of one item may stack.
     */
    static QTY = { min: 1, max: 99 };

    /**
     * @param {Object} [source={}] A catalog item, or a saved one.
     * @param {number} [qty]       How many. Left out: the saved amount, or
     *                             the smallest stack for a new item.
     */
    constructor(source = {}, qty = source.qty ?? Item.QTY.min) {
        super(source);
        this.qty = qty;
    }

    /**
     * @returns {string} The kind of slot it fits, a key of Item.SLOTS.
     */
    get slot() {
        return this.fromLibrary('slot', '');
    }

    /**
     * The slot by its readable name ("Hand", not "hand").
     *
     * @returns {string}
     */
    get slotLabel() {
        const slot = Item.SLOTS[this.slot];

        return slot === undefined ? this.slot : slot.label;
    }

    /**
     * The row's badge: the slot it fits. The inventory adds how many are
     * worn (see Inventory.badgesFor), because only it knows the gear slots.
     *
     * @returns {{tag: string, badgeClass: string}[]}
     */
    get badges() {
        return [{ tag: this.slotLabel, badgeClass: 'bg-primary' }];
    }

    /**
     * Take one out of the bag, if there is one to take.
     *
     * @returns {boolean} true if one was taken, false if the bag had none.
     */
    takeOne() {
        if (this.qty < 1) {
            return false;
        }

        this.qty -= 1;

        return true;
    }

    /**
     * Put one back in the bag.
     */
    returnOne() {
        this.qty += 1;
    }

    /**
     * @returns {{id: string, qty: number}} What is saved: the id and how many are spare.
     */
    toFirestore() {
        return { id: this.id, qty: this.qty };
    }
}