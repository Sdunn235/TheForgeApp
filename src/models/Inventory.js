import Collection from '@/models/Collection.js';
import Item from '@/models/Item.js';

/**
 * What a character carries (the items) and wears (the gear slots). One
 * class for both, because equipping is a trade between them: putting an
 * item on takes one out of the bag.
 *
 * A gear slot is plain data: { id, label, accepts, equipped }. accepts is
 * a key of Item.SLOTS; equipped holds an item's id, or '' for an empty slot.
 */
export default class Inventory extends Collection {
    /**
     * The gear slots a new character starts with, all empty.
     */
    static STARTING_SLOTS = [
        { id: 'gearHead', label: 'Head', accepts: 'head', equipped: '' },
        { id: 'gearBody', label: 'Body', accepts: 'body', equipped: '' },
        { id: 'gearLeftHand', label: 'L. Hand', accepts: 'hand', equipped: '' },
        { id: 'gearRightHand', label: 'R. Hand', accepts: 'hand', equipped: '' },
        { id: 'gearLegs', label: 'Legs', accepts: 'legs', equipped: '' },
        { id: 'gearAccessory1', label: 'Accessory 1', accepts: 'accessory', equipped: '' },
        { id: 'gearAccessory2', label: 'Accessory 2', accepts: 'accessory', equipped: '' },
    ];

    /**
     * @param {Object[]} [saved=[]]      Saved items, rebuilt as Item objects.
     * @param {Object[]} [savedSlots=[]] Saved gear slots: just { id, equipped }.
     *                                   Every starting slot is rebuilt, with
     *                                   whatever was saved in it.
     */
    constructor(saved = [], savedSlots = []) {
        super(saved.map((item) => new Item(item)));
        this.gearSlots = Inventory.STARTING_SLOTS.map((slot) => {
            const savedSlot = savedSlots.find((entry) => entry.id === slot.id);

            return { ...slot, equipped: savedSlot === undefined ? '' : savedSlot.equipped };
        });
    }

    /**
     * Each gear slot with the equipped item's name, for the roster's sheet.
     *
     * @returns {{id: string, label: string, itemName: string, filled: boolean}[]}
     */
    get gear() {
        return this.gearSlots.map((slot) => {
            const item = this.find(slot.equipped);

            return {
                id: slot.id,
                label: slot.label,
                itemName: item === undefined ? 'Empty' : item.name,
                filled: item !== undefined,
            };
        });
    }

    /**
     * What a gear slot could hold: whatever fits and is still in the bag,
     * plus whatever is already in the slot (or there'd be no way to take it off).
     *
     * @param {Object} slot One of this.gearSlots.
     * @returns {Item[]}
     */
    equippableIn(slot) {
        return this.filter((item) => {
            return item.slot === slot.accepts && (item.qty > 0 || item.id === slot.equipped);
        });
    }

    /**
     * Put an item in a slot. Taking off puts one back in the bag, putting on
     * takes one out, and swapping does both, in that order. Without this,
     * two hand slots could wear the same single dagger.
     *
     * @param {Object} slot   One of this.gearSlots.
     * @param {string} itemId The item to wear, or '' to empty the slot.
     */
    equip(slot, itemId) {
        const worn = this.find(slot.equipped);

        if (worn !== undefined) {
            worn.returnOne();
        }

        slot.equipped = '';

        const item = this.find(itemId);

        if (item !== undefined && item.takeOne()) {
            slot.equipped = itemId;
        }
    }

    /**
     * How many of this item are being worn. qty is what's spare, so 1 worn
     * with 0 spare still reads correctly.
     *
     * @param {Item} item
     * @returns {number}
     */
    wornCount(item) {
        return this.gearSlots.filter((slot) => slot.equipped === item.id).length;
    }

    /**
     * An inventory row's badges: the item's own, then how many are worn
     * (if any).
     *
     * @param {Item} item
     * @returns {{tag: string, badgeClass: string}[]}
     */
    badgesFor(item) {
        const badges = item.badges;
        const worn = this.wornCount(item);

        if (worn > 0) {
            badges.push({ tag: worn + ' worn', badgeClass: 'bg-success' });
        }

        return badges;
    }

    /**
     * Drop an item. It comes off every slot first, so no slot points at an
     * item the bag no longer has. This overrides Collection's remove, then
     * calls it with super to do the actual removing.
     *
     * @param {Item} item
     */
    remove(item) {
        for (const slot of this.gearSlots) {
            if (slot.equipped === item.id) {
                slot.equipped = '';
            }
        }

        super.remove(item);
    }
}
