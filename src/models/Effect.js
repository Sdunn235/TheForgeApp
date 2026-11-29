import Entry from '@/models/Entry.js';
import { effectCatalog } from '@/data/effects.js';

/**
 * A buff or debuff on the character. Its kind and how long it lasts come
 * from the Library.
 */
export default class Effect extends Entry {
    /**
     * Every buff and debuff in the starter data.
     */
    static library = effectCatalog;

    /**
     * @returns {string} 'buff' or 'debuff'.
     */
    get kind() {
        return this.fromLibrary('kind', '');
    }

    /**
     * @returns {string} e.g. '10m'.
     */
    get duration() {
        return this.fromLibrary('duration', '');
    }

    /**
     * @returns {boolean} true for a buff, false for a debuff.
     */
    get isBuff() {
        return this.kind === 'buff';
    }
}
