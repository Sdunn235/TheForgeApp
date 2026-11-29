import Entry from '@/models/Entry.js';

/**
 * An item in the bag. Adds the slot it fits and how many are spare to Entry.
 * qty counts the SPARE ones: putting one on takes it out of qty, and
 * taking it off puts it back (see Inventory.equip).
 */
export default class Item extends Entry {
    /**
     * The kinds of thing an item can be, by id. The row badge shows the
     * label; a gear slot's accepts names one of these ids.
     */
    static SLOTS = {
        head: { label: 'Head' },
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
        this.slot = source.slot || '';
        this.qty = qty;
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
}