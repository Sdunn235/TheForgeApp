/**
 * Any + menu: a heading, then one choice per Library entry. The entry rides
 * along inside each choice, so ActionMenu hands it back on a click.
 *   addMenu('Choose a category', availableCategories)
 *   addMenu('Add a skill', skills, { empty: 'Nothing left to add' })
 *
 * @param {string}   header           The grey heading at the top.
 * @param {Object[]} entries          What can be picked.
 * @param {Object}   [options]
 * @param {string}   [options.empty]  A grey note when there is nothing to
 *                                    pick. Left out: no note.
 * @param {Function} [options.label]  The words for one choice. Left out:
 *                                    the entry's name.
 * @returns {Object[]} ActionMenu items.
 */
export function addMenu(header, entries, { empty = '', label = (entry) => entry.name } = {}) {
    const menu = [{ header: header }];

    if (entries.length === 0 && empty !== '') {
        menu.push({ note: empty });
    }

    for (const entry of entries) {
        menu.push({ label: label(entry), entry: entry });
    }

    return menu;
}