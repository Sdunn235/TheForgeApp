# The Forge: Code Guide (Vue App 4.0 - Models & Collections)

A study guide for explaining this code: what each piece does, why it is built
that way, and what every bit of syntax means. Each section stands on its own.

**Contents**

1. [The one-minute version](#1-the-one-minute-version)
2. [How the files connect](#2-how-the-files-connect)
3. [The pattern and the rules](#3-the-pattern-and-the-rules)
4. [Atomic design, and when something becomes a component](#4-atomic-design-and-when-something-becomes-a-component)
5. [Component by component](#5-component-by-component)
6. [Following the data: walkthroughs](#6-following-the-data-walkthroughs)
7. [Syntax reference: the template (HTML side)](#7-syntax-reference-the-template-html-side)
8. [Syntax reference: JavaScript](#8-syntax-reference-javascript)
9. [Decisions log: what we chose and what we turned down](#9-decisions-log-what-we-chose-and-what-we-turned-down)
10. [Honest exceptions](#10-honest-exceptions)
11. [Where the assignment stands](#11-where-the-assignment-stands)
12. [Questions I might be asked](#12-questions-i-might-be-asked)
13. [Code smells I found, and the refactoring for each](#13-code-smells-i-found-and-the-refactoring-for-each)
14. [Design principles in The Forge](#14-design-principles-in-the-forge)
15. [Data, helpers and the Character model](#15-data-helpers-and-the-character-model)
16. [Single File Components, Vite and the router](#16-single-file-components-vite-and-the-router)
17. [Models and collections (4.0)](#17-models-and-collections-40)
18. [Firebase setup](#18-firebase-setup)
19. [Worlds (final project)](#19-worlds-final-project)
20. [Presentation sheet (final project)](#20-presentation-sheet-final-project)

---

## 1. The one-minute version

- **The Forge is a Vite app made with the Vue CLI** (`npm create vue@latest`).
  Every component is a **Single File Component** (`.vue`): its HTML, its code
  and its own scoped CSS in one file. Vite compiles them; `npm run dev` runs it.
- **One app, four pages.** Vue Router swaps the page (a **view**) without a
  reload: Home `/`, the Forge `/forge`, the Roster `/roster`, and the
  component Gallery `/gallery`. The old three HTML pages and the 2,520-line
  `app.js` that served all of them are gone.
- **The pattern is "the parent owns, the child shows"** (Container /
  Presentational). A view owns the data. Components get what they show through
  **props**, work out what they can in **computed**, and report what the user
  did with **emits**. The parent makes the change.
- **The principle is one-way data flow: props go down, events go up.** That is
  the Vue docs' own wording. A component never changes data that isn't its own.
- **The world's data lives apart from the pages** (MVVM's Model): the
  catalogs in `src/data/`, small tools in `src/helpers/`, and **classes in
  `src/models/`** (section 17).
- **Every character is a `Player` or an `Npc`** (both extend `Character`), and
  it knows its own rules: its ceilings, budgets, what it may learn, how
  equipping works. The forge holds one character and asks it.
- **Lists manage themselves.** A `Collection` class does add, remove, find and
  "not owned yet"; `Roster`, `Inventory`, `FeatList` and `EntryGroup` build on
  it. The roster's search and sort live in `Roster`.
- **Storage is off for this assignment** (the teacher's instruction). `App.vue`
  owns the roster in memory and shares it with the pages. A reload starts
  over with the 14 samples.
- **18 components in atomic order:** 3 atoms, 13 molecules, 2 organisms (see
  section 4). One `ActionMenu` runs every dropdown, one `RangeSlider` every
  slider, one `ConfirmModal` every "are you sure?", one `AccordionPanel` every
  collapsing section.
- **Options API throughout** (`export default { data, props, computed,
  methods }`), the same style as before. No Composition API.
- **Every character has a number ID that never changes** (0, 1, 2...), handed
  out by a counter that only goes up.

---

## 2. How the files connect

```
index.html                  one page: <div id="app"> and <script src="/src/main.js">
src/
├── main.js                 starts the app: styles, Bootstrap, the router, App.vue
├── App.vue                 the frame: <AppNavbar /> + <RouterView />, and owns the roster
├── router/index.js         which address shows which view
├── views/                  PAGES (atomic design's top level)
│   ├── HomeView.vue        /          the video banner + one card per design area
│   ├── ForgeView.vue       /forge     building or editing a character (six steps)
│   ├── RosterView.vue      /roster    every saved character: search, filter, sort, sheet
│   └── GalleryView.vue     /gallery   every component on its own, in atomic order
├── components/
│   ├── atoms/              BudgetBadge, ToggleButton, FilterChip
│   ├── molecules/          RangeSlider, ActionMenu, AppCard, AppModal, ConfirmModal,
│   │                       PageContentHeader, StatCard, SkillCard, SpellCard, EntryRow,
│   │                       AccordionPanel, StepNav, ChoiceGroup
│   └── organisms/          AppNavbar, EntryPanel
├── directives/tooltip.js   v-tooltip: a Bootstrap tooltip that cleans up after itself
├── data/                   the world: catalogs and starting lists (section 15)
├── helpers/                small tools with no "this" (section 15)
├── models/                 classes: characters, entries, collections (section 17)
└── sass/
    ├── _tools.scss         variables and mixins only (no CSS)
    └── app.scss            Bootstrap + the truly app-wide rules
public/images/anvil.png     served as /images/anvil.png
```

**The start-up chain:** `index.html` loads `src/main.js`. `main.js` loads the
styles, makes the app from `App.vue`, plugs in the router and mounts it on
`#app`. `App.vue` draws the navbar and a `<RouterView />`, and the router puts
the view for the current address there.

Three steps connect a component to whatever uses it. Skip one and Vue warns
`Failed to resolve component`.

1. **Export it.** In a `.vue` file the component object is exported directly:
   ```js
   export default { props: { ... }, ... };
   ```
2. **Import and register it** in whatever uses it:
   ```js
   import StatCard from '@/components/molecules/StatCard.vue';
   // ...
   components: {
       StatCard,
   },
   ```
3. **Use it as a tag**, PascalCase and self-closing inside a `.vue` template:
   ```vue
   <StatCard :stat="stat" v-model="stat.value" :points-left="statPointsLeft" />
   ```

**Who registers what.** A component is registered where it is *used*, not
once for the whole app. Open any component and its `components: {}` lists what
it is built from:

| Registered in | Uses | Why there |
|---|---|---|
| `App.vue` | AppNavbar | the navbar on every page |
| `HomeView` | ActionMenu, AppCard, PageContentHeader | the forge cards |
| `ForgeView` | AccordionPanel, ActionMenu, BudgetBadge, ConfirmModal, EntryPanel, RangeSlider, SkillCard, SpellCard, StatCard, StepNav, ToggleButton | the six steps |
| `RosterView` | ActionMenu, ChoiceGroup, ConfirmModal, FilterChip | the toolbar, the cards, delete |
| `EntryPanel` | ActionMenu, EntryRow | the + menu and the rows |
| `EntryRow` | ActionMenu (+ `tooltip`) | the ⋮ and the row's tooltip |
| `StatCard` | AppCard, RangeSlider | its frame and slider |
| `SkillCard` | ActionMenu, AppCard, RangeSlider | its frame, menu and slider |
| `SpellCard` | ActionMenu, AppCard, ToggleButton | its frame, menu and Learn button |
| `ConfirmModal` | AppModal | the modal shell |

Directives work the same way, in `directives: {}`. RangeSlider, EntryRow,
ToggleButton and the views that put tooltips on their own markup each register
`tooltip`.

**The one exception: `<RouterView>` and `<RouterLink>`.** These come from the
router itself. `app.use(router)` in `main.js` registers them for the whole
app, so no file imports them.

This is the same idea as the teacher's demo, where `ShoppingList` registers
`ShoppingListItem` itself.

---

## 3. The pattern and the rules

### The eight rules every component follows

| # | Rule | Why |
|---|---|---|
| 1 | **Never write to a prop.** That includes a field on an object prop (`this.stat.value = 5` is out too). | Vue docs, Props → One-Way Data Flow: *"the child should emit an event to let the parent perform the mutation."* If any child could change shared data, a bug could come from anywhere. If only the owner changes it, there is one place to look. |
| 2 | **Be smart about calculations.** A component works out everything it can from its own props, in `computed`. | This is the "move the logic into the components" part. `fillPercent`, `affordableMax`, `budgetClass` and SpellCard's `learnTitle` all live in the component that uses them. |
| 3 | **One value changing → component `v-model`.** The child has a `modelValue` prop and emits `update:modelValue`. | The parent writes `v-model="stat.value"`, so the parent does the assignment. It is still props down, events up. Vue just writes both halves for you. (RangeSlider, StatCard, SkillCard, ChoiceGroup.) |
| 4 | **Add / remove / toggle → an event named with a verb**, like `remove` or `toggle`. | The child says what the user wants and the parent runs the method it already has (`removeSkill`). The child does not need to know how the list is stored. |
| 5 | **Events don't bubble.** A parent only hears its direct child, so a middle component passes events up one level. | Vue docs: component events do not bubble. StatCard relays RangeSlider; SpellCard relays ToggleButton; ConfirmModal relays AppModal's `closed`. |
| 6 | **Declare everything:** `props` with a type and `required` or `default`, plus an `emits` list. | Vue warns in the console when a required prop is missing or the wrong type, and the file documents itself. |
| 7 | **Data only one component uses lives in that component.** | The assignment's own example: "options for a select menu". So the variant tables, SkillCard's and SpellCard's menus, and the navbar's links live in their components. |
| 8 | **No searching the page and no globals.** Use `ref` + `$refs` instead of `document.querySelector` or `getElementById`, and `import` instead of globals. | The assignment forbids DOM manipulation. The Vue docs say refs are for the cases data cannot handle, like handing an element to a library such as Bootstrap. **There is no `document.querySelector` left anywhere in `src/`.** |

### What "DOM manipulation" means here

The test for any line of code: **could data plus the template do this job?**
If yes, doing it by hand breaks the rule.

- Old way: find an element, change it (`querySelector(...)` then `.classList.add(...)`).
- Vue way: change the data, and the template redraws itself.

The Vue docs (Template Refs) name the cases where touching an element *is*
right: *"programmatically focus an input on mount, or initialize a 3rd party
library on an element."* Bootstrap is a third-party library, so AppModal
handing its own element to `new Modal(...)` is that case, and so is ForgeView
asking its own tracker element (`this.$refs.tracker`) to scroll into view.

---

## 4. Atomic design, and when something becomes a component

Atomic design names five levels. This is where each piece of The Forge sits,
and the folders under `src/components/` follow it:

| Level | The test | In The Forge |
|---|---|---|
| **Atoms** | one control or element with a small job of its own, built from none of our components | **BudgetBadge** (the red / amber / blue "left" rule), **ToggleButton** (grey / purple / green), **FilterChip** (a filter with ✕). Bootstrap gives the plain atoms (a button, an input) |
| **Molecules** | a small unit with one job, built from atoms and other small pieces | RangeSlider, ActionMenu, AppCard, AppModal → ConfirmModal, PageContentHeader, StatCard, SkillCard, **SpellCard**, EntryRow, **AccordionPanel**, **StepNav**, **ChoiceGroup** |
| **Organisms** | a whole section of a page | **AppNavbar** (every page), **EntryPanel** (Buffs, Debuffs, Feats, Inventory) |
| **Templates / Pages** | the layout with real data | the four **views** in `src/views/` |

```
ForgeView (page)
├── EntryPanel (organism) ── EntryRow (molecule) ── ActionMenu (molecule)
├── AccordionPanel (molecule)
│     └── SpellCard (molecule) ── AppCard + ActionMenu + ToggleButton (atom)
├── StatCard (molecule) ── AppCard + RangeSlider
├── StepNav (molecule)
└── BudgetBadge (atom)
```

The teacher's feedback on 2.0 was that the molecules were good and the next
step was organisms. For 3.0 - SFC the put-off atoms were built too, so the
molecules could be made from real atoms (SpellCard is built on ToggleButton).

**The Gallery page (`/gallery`)** shows every component on its own with
sample props, in this order, with a "Last event" line that shows every emit
reaching the page. It's how each component was tested before the real pages
used it.

**The test for "should this be a component?"** It must pass at least one:

1. It is **used in 2 or more places**, or
2. it has **its own job or logic**.

The test cut four components that were planned early:

| Cut | Why |
|---|---|
| ForgeDropdownButton | Too narrow. Every dropdown in the app is one component (ActionMenu). |
| ForgeCard | Used once with no logic, once AppCard existed. |
| ForgeList | Just a grid and a `v-for`. The page can do that itself. |
| HeroBanner, PageContent | Single use, display only. |

**Props vs slots.** Both pass things into a component. The rule we use:

- **Props carry what every instance has,** always the same kind of thing in
  the same spot. Every card has a title, so `title` is a prop.
- **Slots carry what differs in shape.** One card holds a slider, another a
  menu, another a button. That goes through slots.

**Variants (looks).** The page picks a look by name (`variant="kebab"`); the
component keeps the Bootstrap classes for each look in its own `data`. **The
parent still decides layout and size.** That is why `class="d-grid"` sits on
the `<ActionMenu>` tag on the home page: making it full width is the page's call.

---

## 5. Component by component

Each one is a `.vue` file with three blocks: `<script>`, `<template>`, and
(when it has its own CSS) `<style scoped>`. Inside `<script>` the options
follow the teacher's `SampleComponent.js` order: `components`, `data`,
`props`, `emits`, `computed`, `methods`, lifecycle hooks.

The 3.0 components come first, then the ones built for 3.0 - SFC.

### RangeSlider (molecule) ✅ counts

**Job:** a slider with its label and value badge, as one piece. It is used for
Level, HP/MP/SP, all six stats, and every skill.

| Props | Type | Notes |
|---|---|---|
| `id` | String, required | Links the `<label for>` and `<output for>` to the input |
| `label` | String, required | Visible text, or screen-reader-only in the `card` look |
| `min`, `max` | Number, required | The track's range |
| `modelValue` | Number, required | The value. `v-model` on the tag fills it in |
| `cap` | Number, default `null` | The highest value allowed *right now*. `null` = no cap |
| `tooltip` | String, default `''` | Hover text on the label |
| `fillClass` | String, default `''` | Overrides the track colour (HP red, MP blue...) |
| `showMax` | Boolean, default `false` | The badge reads "12 / 50" instead of "12" |
| `variant` | String, required | `level`, `vital` or `card`, checked by a validator |

**Emits:** `update:modelValue`.

**Computed:**
- `look`: picks this slider's entry from the `variants` table.
- `fillPercent`: how far along the track the thumb sits, as a percentage.
  The Sass reads it from the CSS variable `--range-fill` to colour the filled
  part of the track.
  ```js
  const span = this.max - this.min;
  const filled = span === 0 ? 0 : (this.modelValue - this.min) / span * 100;
  return Math.round(filled) + '%';
  ```
  Line by line: `span` is the track length. If the track has no length (min
  equals max) the answer is 0, because dividing by zero would give `NaN`.
  Otherwise, find how far past `min` the value is, divide by the length, and
  times 100 for a percentage. Then round it and add `'%'`, so CSS gets `"55%"`.

**Methods:** `onInput(event)` runs on every drag.
- A slider hands back **text** (`"12"`), so `Number(...)` turns it into a number.
- If the value is past the `cap`, it is pulled back to the cap.
- Then the component emits the allowed value. It never assigns it.

**Why `:value` + `@input` and not `v-model` inside the template?** `v-model`
would assign to `modelValue`, which is a prop (rule 1). Splitting it lets the
slider *show* the parent's value and *ask* for a new one.

**Its CSS is in its own `<style scoped>`:** the filled-track mixin and the
five track colours (`.range-health` ... `.range-level`), the label widths and
the Level row. They style only this component, so nothing else can be
changed by them. The colours come from `$forge-colors` in `_tools.scss`.

**What to say:** "Every slider in the app is this one component. It doesn't
own the number. It shows it, works out the fill, refuses values past the cap,
and asks the parent to change it."

---

### ActionMenu (molecule) ✅ counts

**Job:** one dropdown for the whole app: the forge buttons on the home page,
every + and ⋮ menu on the forge, and the ⋮ on each roster card. (The only
dropdown left in plain HTML is the roster's creature-type filter, which shows
the current pick rather than a list of actions.)

| Props | Type | Notes |
|---|---|---|
| `items` | Array, required | Each item: `{ label, href?, icon?, danger? }`, plus any field the parent wants for itself |
| `label` | String, required | Button text, or what a screen reader says for the icon-only ⋮ |
| `variant` | String, default `'kebab'` | `button`, `kebab` or `add` (the + beside a heading), checked by a validator |
| `emptyText` | String, default `''` | shown when no item is a real choice ("Every category added") |

**Emits:** `select`, sending the whole item that was clicked.

**Six kinds of item** (3.0 added header, divider and note for the + menus;
3.0 - SFC added `to` for the router):

| The item has... | It draws | On click |
|---|---|---|
| `to` | a `<RouterLink>` | another page of this app, **no reload** (`{ name: 'forge' }`) |
| `href` | an `<a>` link | the browser goes there (the `#` placeholders) |
| a `label`, no `href` | a `<button>` | emits `select` with the item |
| `header` | a grey heading (`dropdown-header`) | nothing |
| `divider` | a line between groups | nothing |
| `note` | grey text that can't be clicked ("Nothing left here") | nothing |

The template picks one with a `v-if` / `v-else-if` / `v-else` chain, top to
bottom. `hasChoices` (computed) asks "does any item have a `label`?"; if not,
`emptyText` shows. Headers and dividers have no label to use as a `:key`, so
the key is the item's position: `v-for="(item, index) in items" :key="index"`.

**Building a + menu (`addMenu` in `helpers/menus.js`).** Every + menu is a
heading, then one choice per catalog entry. The catalog entry rides inside
each choice, so the click hands it back:
```js
export function addMenu(header, entries) {
    const choices = entries.map((entry) => ({ label: entry.name, entry: entry }));
    return [{ header: header }].concat(choices);
}
```
Used for categories, buffs, debuffs, items and each spell school. On the page,
`@select="addCategory($event.entry)"` unwraps it. Feats builds its own
(`featMenu`) because it has two groups, each with its own note.

**Menus that belong to one row (methods, not computed).** A skill category's
⋮ lists *that* category's skills, and a roster card's ⋮ has *that*
character's Edit link and lock wording. Computed can't take an argument, so
these are methods the template calls with the row: `skillCategoryMenu(category)`
on the forge and `cardMenu(character)` on the roster. Each item carries an `action` (`'remove'`,
`'lock'`, `'download'`, `'delete'`), and a matching `pickFrom...` method
reads it and calls the real method:
```js
pickFromCategory: function (category, item) {
    if (item.action === 'remove') {
        this.removeCategory(category);
    } else {
        this.addSkill(category, item.entry);
    }
},
```
A menu that never changes is a plain list in `data`: ForgeView's
`abilityMenu`, and the ⋮ inside SkillCard, SpellCard and EntryRow. To pin a ⋮
to a card's corner the page writes `<ActionMenu class="card-kebab" />`. A
class on a component tag lands on the component's outer element, so
ActionMenu doesn't need a prop for it.

**Its CSS (scoped):** `.btn-kebab` (the 44px touch target for ⋮ and +) and
`.add-skill-menu`. The dropdown colours stay app-wide in `app.scss`, because
the roster's plain creature filter uses them too.

**Why it sends the whole item and not just the label:** the parent can put
its own fields on an item (SkillCard adds `action: 'remove'`). ActionMenu
ignores fields it doesn't use and hands them back untouched. The menu doesn't
need to know what "Remove" means. Only the parent knows that.

**Why one menu and not one per page section:** the teacher warned about
near-duplicate components, and all 13 dropdowns have the same shape: a
button, a list, and items that are links or actions. The differences are looks
(variants) and extras (icon, danger), which are data, not new components.

**What to say:** "The menu shows choices and reports which one was picked.
It never decides what a choice does. The emit is what makes it more than a
display piece."

---

### AppCard (molecule), display only

**Job:** the card frame every card in the app uses.

| Props | Notes |
|---|---|
| `title` (required), `description`, `image`, `imageAlt` | What every card has |

| Slots | Where it shows |
|---|---|
| default | the card body, under the description |
| `#footer` | its own strip at the bottom (the home page's forge button) |
| `#menu` | the top-right corner (SkillCard's ⋮) |

**Design calls:**
- **One look.** It started with two looks (`feature` and `tile`); the tile
  look won for the whole app, so the variant table was removed. A lookup table
  with one entry is code with no job. It comes back if a second look ever does.
- **The title is always an `<h3>` with the class `h5`.** The tag is for the
  page outline (screen readers jump between headings by level). The class only
  sets the size. Bootstrap's `.h1`–`.h6` classes make any element *look* like
  that heading size.
- **`v-if="$slots.menu"`** draws the corner only if the page filled it, and
  **`:class="{ 'pe-5': $slots.menu }"`** pads the title only then, so long
  names don't run under the ⋮.
- `description` is a **prop**, not a slot: every card has one (props vs slots
  rule).

**Lesson learned:** if a page fills a slot the component doesn't have, Vue
**silently throws the content away**. When the ⋮ went missing, the cause was
AppCard missing its `<slot name="menu">`.

---

### StatCard (molecule) ✅ counts

**Job:** one attribute on the Stats step, plus the rule *you can't spend
points you don't have*.

| Props | Notes |
|---|---|
| `stat` (Object, required) | id, label, description, min, max. Read only |
| `modelValue` (Number, required) | the stat's value, filled by `v-model` |
| `pointsLeft` (Number, required) | what's left in the shared pool |

**Emits:** `update:modelValue`.

**Computed, `affordableMax`** (moved here from app.js):
```js
return Math.min(this.stat.max, this.modelValue + this.pointsLeft);
```
The highest this stat can go is whichever comes first: its own ceiling, or
what it has now plus what's left in the pool.

In app.js it was a **method** taking `(stat)`, because one function served
six cards. Inside the component the stat is already a prop, so it needs no
argument. That means it can be a **computed**, which Vue caches until
`modelValue` or `pointsLeft` changes.

**The relay (rule 5):**
```vue
<RangeSlider ... :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)" />
```
StatCard cannot write `v-model="modelValue"` here, because that assigns to
its own prop. So it splits `v-model` into its two halves by hand: pass the
value down, pass the change up. `$event` is what RangeSlider sent.

**Why the pool total stays in ForgeView:** `statPointsLeft` adds up all six
stats. No single card can see the other five, so the page, which owns all
six, works it out and passes it to each card.

---

### SkillCard (molecule) ✅ counts

**Job:** one skill the character has: its card, slider and ⋮ menu.

| | |
|---|---|
| **Props** | `skill` (Object, required), `modelValue` (Number, required) |
| **Emits** | `update:modelValue` (slider moved), `remove` (Remove picked) |
| **Data** | `menuItems`: Edit (a link) and Remove (a button, red, trash icon) |
| **Computed** | `menuLabel`: `'Actions for ' + skill.name`, for screen readers |
| **Methods** | `onSelect(item)`: if `item.action === 'remove'`, emit `remove` |

**Who knows what:**
- ActionMenu doesn't know what "remove" means.
- SkillCard doesn't know which **category** it is in, or how to take a skill
  out of a list.
- The page knows both. It is already inside the category loop:
  ```vue
  <SkillCard :skill="skill" v-model="skill.value" @remove="removeSkill(category, skill)" />
  ```

That is why `remove` carries no data. The page fills in `category` and
`skill` itself.

**Why the items have an `action` field:** matching on the label
(`item.label === 'Remove'`) would break if the wording changed. `action` is
an ID that only code reads.

---

### AppModal (molecule) ✅ counts

**Job:** the Bootstrap modal shell (header, body, footer). It owns the
Bootstrap `Modal` object for its own element.

| | |
|---|---|
| **Props** | `id` (String, required, given by the page), `title` (String, required) |
| **Emits** | `closed`: the modal has **finished** closing (the slide is over) |
| **Data** | `bsModal` (the Bootstrap object), `closing` (true while closing) |
| **Computed** | `titleId`: `id + 'Label'`, so `aria-labelledby` points at the heading |
| **Methods** | `open()`, `close()` (for parents to call through a ref), `onShow()`, `onHide()`, `onHidden()` |
| **Lifecycle** | `mounted`: create the Bootstrap object and start listening. `beforeUnmount`: stop listening and `dispose()` |

**Bootstrap by import (the teacher's option 3):** `import { Modal } from 'bootstrap'`
at the top, then `new Modal(this.$refs.modal)`. Only the Modal part is
brought in, and there is no `bootstrap` global any more.

**Why `closed` exists:** the forge's leave pop-up must not move to another
page while it is still sliding shut. If the forge went away mid-slide,
Bootstrap would never finish its clean-up, and the next page would stay
**unscrollable** (Bootstrap locks scrolling while a modal is open). So
AppModal listens for Bootstrap's `hidden.bs.modal` and emits `closed`, and
the forge leaves only then.

**Refs instead of IDs.** `ref="modal"` on the outer `<div>` means
`this.$refs.modal` *is* that element, this component's own and nobody
else's. There is no searching the page.

**Lifecycle hooks.** `mounted` runs once the element exists, so that is when
Bootstrap can be given it. `beforeUnmount` runs just before it is removed, so
that is when we clean up. Creating something in `mounted` and disposing of it
in `beforeUnmount` is the pattern the tooltip bug fix will use too.

**The focus fix, and why `inert`.** When a modal closes, Bootstrap hides it
from screen readers (`aria-hidden`) while the clicked button still has focus.
Chrome warns about that, and Bootstrap 5.3.8 still has the bug (we tested
it). Chrome's warning itself suggests the `inert` attribute, which makes the
browser drop focus from inside an element. So:

```
Bootstrap starts closing → onHide sets closing = true      (data)
Vue redraws              → :inert="closing" adds inert     (template)
browser                  → drops focus from inside
Bootstrap (300ms later)  → adds aria-hidden: nothing is focused, no warning
```

`onShow` sets it back to `false` so the buttons work the next time it opens.
No code reaches for the focused element. The template does the work from
data. The timing works because the `fade` class makes Bootstrap wait about
300ms, while Vue redraws almost instantly.

**Why `addEventListener` here:** Vue's `@` can't listen for
`hide.bs.modal`, because Vue reads the dots as modifiers (like
`@click.prevent`). So AppModal listens on its **own** element through its ref,
the third-party-library case from the Vue docs. See [section 10](#10-honest-exceptions).

**Why the ID comes from the page:** Bootstrap links like
`data-bs-target="#leavePageModal"` find a modal by ID, so HTML needs one. The
rule is: never hard-code an ID inside a component's template; let the page
supply it as data.

---

### ConfirmModal (molecule, built on AppModal) ✅ counts

**Job:** "Are you sure?" Cancel always just closes; Confirm either goes
somewhere (`href`) or emits `confirm`. It also relays AppModal's `closed`.

| Props | Notes |
|---|---|
| `id`, `title`, `confirmLabel` | required |
| `message` | the body text, unless the page fills the slot |
| `cancelLabel` | default `'Cancel'` |
| `danger` | Boolean: a red confirm button for things you can't undo |
| `href` | if set, confirm is a link; if not, confirm is an event |

**Emits:** `confirm`, and `closed` (relayed from AppModal, rule 5).

**Methods:** `open()` passes straight through to AppModal. `confirm()` closes
the modal, then emits. The page never needs to know AppModal exists.

**Slot fallback content:**
```html
<slot>{{ message }}</slot>
```
This means "show what the page put here, **or** the message if it put
nothing." The save modal uses the message. The roster's delete modal fills
the slot with the character's name in bold, because a plain-text prop can't
carry bold text.

**Three modals, one component:**

| Modal | Page | How confirm works |
|---|---|---|
| Save | ForgeView | emits `confirm` → `saveCharacter` |
| Leave | ForgeView | `@confirm` says yes (`leaveApproved = true`); `@closed` then moves to the page the player asked for (`finishLeave`). One modal for every way out, the browser's Back button included (walkthrough E) |
| Delete | RosterView | `danger` + the slot for the bold name. Emits `confirm` → `confirmDelete` |

`href` is still supported (Confirm as a plain link), but nothing uses it now:
inside one app, leaving is the router's job.

Converting the leave and delete modals also fixed the Chrome `aria-hidden`
focus warning on them (bug from class), because they now get AppModal's
`inert` fix for free.

**Two layers of refs.** The page calls `this.$refs.saveModal.open()` on its
ConfirmModal, and ConfirmModal calls `this.$refs.modal.open()` on its
AppModal. Each layer only talks to the one directly below it.

**The text lives in data** (no paragraphs in page markup):
```js
saveConfirm: {
    id: 'confirmSaveModal',
    title: 'Save This Character?',
    message: 'This will save the character and start a new blank form.',
    confirmLabel: 'Save Character',
    cancelLabel: 'Keep Editing',
},
```
and the page hands the whole object over at once:
```vue
<ConfirmModal ref="saveModal" v-bind="saveConfirm" @confirm="saveCharacter" />
```

---

### v-tooltip (a custom directive, not a component)

**Job:** give any element a Bootstrap tooltip that is created when the
element appears, updated when its text changes, and **removed when the element
is removed**.

```html
<li ... v-tooltip="effect.description">
<i ... v-tooltip="'Locked for comparison'"></i>   <!-- fixed text: quotes inside quotes -->
```

**The bug it fixes (from class presentations).** The old code
(`startTooltips`) ran `document.querySelectorAll('[data-bs-toggle="tooltip"]')`
on load and after **every** redraw, and never cleaned anything up. Bootstrap
draws a tooltip's box at the end of `<body>`, not inside the element, so when
a buff was removed while its tooltip was showing, Vue deleted the row and the
box stayed on screen. A second bug had the same cause: Bootstrap keeps the text
it was created with, so the ability and spell "Learn" tooltips showed outdated
text after you learned something.

**Why a directive and not a component.** The Vue docs: custom directives are
*"mainly intended for reusing logic that involves low-level DOM access on
plain elements."* The tooltips sit on plain elements (list rows, labels,
buttons). Wrapping each one in a component just to clean up a tooltip would be
heavy. A directive is a set of lifecycle hooks you can attach to any element.
You already use Vue's built-in ones: `v-if`, `v-for`, `v-model`.

| Hook | When Vue runs it | What it does |
|---|---|---|
| `mounted(el, binding)` | the element just appeared | `new Tooltip(el, { title: binding.value })`. No text, no tooltip. |
| `updated(el, binding)` | the page redrew | if `binding.value !== binding.oldValue`, put the new text in with `setContent` |
| `beforeUnmount(el)` | the element is about to be removed | `dispose()`, which takes the tooltip box off the page |

- **`el` is the element itself**, handed over by Vue, the same idea as a ref.
  Nothing searches the page.
- **`binding.value`** is whatever is in the quotes; **`binding.oldValue`**
  is what it was before the redraw.
- **`Tooltip.getInstance(el)`** asks Bootstrap whether it has a tooltip for
  *this* element. It looks the element up in Bootstrap's own list, not on the
  page. `Tooltip` comes from `import { Tooltip } from 'bootstrap'` at the top
  of `tooltip.js` (the teacher's option 3).

It's the same create/clean-up pattern as AppModal (`mounted` +
`beforeUnmount`), packaged so any element can use it. It doesn't count as a
component, but it is reuse: one file replaced every tooltip setup in the app.

---

### PageContentHeader (molecule), display only

**Job:** the big heading block (title over a description). It is used on the
home page only for now. It was kept because future landing pages will reuse
it. It is honestly display-only, so it doesn't count toward the five. Its
`.page-heading` and `.lead` spacing are in its own scoped style.

### EntryRow (molecule) ✅ counts

**Job:** one row in a list: a buff, a feat, an item. Name, badges, the ⋮ menu
(Edit / Remove) and the hover tooltip.

| | |
|---|---|
| **Props** | `entry` (Object, required: name, description), `badges` (Array of `{ tag, badgeClass }`, default `[]`) |
| **Emits** | `remove` (no data; the panel knows which row) |
| **Data** | `menuItems`: Edit (link) and Remove (button, red), with `action`, like SkillCard |
| **Slot** | default: extras before the ⋮ (inventory's quantity box) |
| **Directive** | `v-tooltip="entry.description"` on the row |

**An Array default must be a function:**
```js
badges: { type: Array, default: function () { return []; } },
```
Same reason `data` is a function: every row needs its own empty list, not one
list shared by all of them.

**Why `tag` / `badgeClass`:** the page's `featKinds` and `featSources` were
already written in that shape, so `featBadges` just returns two of them.

---

### EntryPanel (organism) ✅ counts

**Job:** a heading with a count and a + menu over a list of EntryRows. Used
**4 times**: Buffs, Debuffs (one `v-for` over `effectGroups`), Feats, Inventory.
It replaced about 250 lines of hand-written markup.

| Props | Notes |
|---|---|
| `title`, `entries`, `addItems`, `addLabel`, `emptyText` | required |
| `addEmptyText` | the + menu's "nothing left" (default `'Nothing left to add'`; Feats passes `""` because each group has its own note) |
| `countClass` | a count pill beside the title; `''` = no count |
| `badgesFor` | **a function**: given an entry, returns its badges |
| `variant` | `compact` (small heading, in the Vitals card) or `card` (a card's title) |

**The `scroll` prop is gone (class feedback).** Feats used to scroll inside a
16rem box. Now the Feats section is an AccordionPanel that collapses like
every other section, so EntryPanel's list simply grows. The prop and its
`.feat-list` CSS were deleted.

**Emits:** `add` (the catalog entry picked from the +), `remove` (the entry,
relayed from EntryRow, rule 5).

**Slots:** default = between the heading and the list (the feat counter);
`#extra` = a **scoped slot** inside every row (inventory's quantity box).

**Passing a function as a prop.** Each panel's badges differ, so the page
hands over the function that works them out:
```vue
<EntryPanel ... :badges-for="effectBadges" />     <!-- no () -->
```
```vue
<EntryRow ... :badges="badgesFor(entry)">         <!-- the panel calls it -->
```
No parentheses on the page means "here is the function," not "call it now."
It's still props down: the page decides, the panel only calls it. Vue methods
always keep their `this`, so passing one around is safe.

**The relay adds the entry:**
```vue
<EntryRow v-for="entry in entries" ... @remove="$emit('remove', entry)">
```
The row says "remove me" with no data. The panel is inside the `v-for`, so it
knows which entry, adds it, and passes it up. The page's
`@remove="removeFeat"` gets the feat.

**The scoped slot (inventory).** A normal slot can't know which row it's in.
A scoped slot hands the row's data back to the page:
```html
<!-- EntryPanel, inside each row -->
<slot name="extra" :entry="entry"></slot>

<!-- the page -->
<template #extra="{ entry }">
    <input type="number" ... v-model.number="entry.qty" />
</template>
```
`{ entry }` unpacks what the slot sends. Inside, `entry` is *this row's* item.
`v-model` on `entry.qty` doesn't break the props rule: slot content is the
page's own markup, and `entry` is the page's own inventory item. The panel
and the row never touch `qty`. For the same reason, the box's
`.item-qty-input` width is in **ForgeView's** scoped style, not EntryPanel's:
slot content belongs to the page that writes it.

**What to say:** "Four lists had the same heading, + menu, rows and empty
text. Now they're one organism. The page gives it the list, the menu and a
function for the badges; it reports add and remove. The quantity box goes in
through a scoped slot, so only Inventory has it."

---

### AppNavbar (organism) ✅ counts

**Job:** the navbar on every page: the top bar on large screens and the
bottom bar on phones, drawn from one list of links. `App.vue` draws it once
for the whole app. In 3.0 it replaced 6 hand-written `<nav>` blocks.

| | |
|---|---|
| **Data** | `links`: `{ id, label, shortLabel, to, icon }` for each page. Only the navbar uses them (rule 7) |
| **Props / emits** | none any more (see below) |
| **CSS (scoped)** | the top bar's min-height and the phone bar's size. The phone bar's height lives in `_tools.scss`, because `app.scss` pads the bottom of the page by the same amount |

**Router links.** Each link is a `<RouterLink :to="link.to">`, not an
`<a href>`, so changing page doesn't reload the app. `active-class="active"`
gives the current page Bootstrap's highlight, and RouterLink adds
`aria-current="page"` by itself.

**What the router made unnecessary (sourcemaking: Remove Parameter):**

| Gone | Was for | Now |
|---|---|---|
| `active` prop | the page telling the navbar where it was | the router knows; RouterLink marks the link |
| `onClick` | stopping a click on the page you're on | RouterLink does nothing on a click to where you already are |
| `guard` prop + `leave` emit | the forge's "are you sure?" | moved into the forge as `beforeRouteLeave`, which also catches the browser's Back button (walkthrough E) |

**Two bars, one list.** Both bars loop over the same `links`. The top bar
shows `label` ("Forge Character") and the phone bar shows `shortLabel` and
`icon` ("Create" with a hammer). Add a page once, and both bars get it.

**Two root elements.** The template has two `<nav>` tags side by side.
Vue 3 allows that; Vue 2 needed one wrapper around everything.

**What to say:** "One navbar for every page. The router knows which page is
showing, so the navbar doesn't need to be told, and leaving the forge is the
forge's own question, not the navbar's."

---

### BudgetBadge (atom) ✅ counts

**Job:** the "how much is left" badge: stat points, feat slots, spells known.
It owns one rule: **red** below 0, **amber** at exactly 0, **blue** above.

| | |
|---|---|
| **Props** | `left` (Number, required): what is unspent. Below 0 = over budget |
| **Computed** | `budgetClass`: three outcomes need an `if`, which a template can't hold |
| **Slot** | the badge's text; empty = it shows `left` (fallback content) |

```vue
<BudgetBadge :left="statPointsLeft" />                                    <!-- "12" -->
<BudgetBadge :left="featsLeft">{{ feats.length }} / {{ featAllowance }}</BudgetBadge>
```
**Why an atom with logic:** that rule was written out **three times** in
`app.js` (`statPointsBadge`, `featsBadgeClass`, `spellsBadgeClass`, identical
code). Now the three can't disagree (Duplicate Code → Extract Class). The page
still works out `left`, because it owns the numbers.

---

### ToggleButton (atom) ✅ counts

**Job:** a checkbox drawn as a button: each ability's toggle and each spell's
Learn button. **Grey** = can't take it, **purple** = can, **green** = have it.

| | |
|---|---|
| **Props** | `id` (links the label to its checkbox), `checked`, `disabled`, `tooltip`, `small` |
| **Emits** | `toggle`: the player clicked it |
| **Slot** | the button's text |
| **CSS (scoped)** | `.toggle-button` and its three states (was `.ability-toggle` in `forge.scss`; the spells used it too, so "ability" was the wrong word) |

**Why `toggle` and not `v-model`:** the page's "is it on?" is worked out from
a list (`learnedAbilities.includes(...)`), so there is no single field for
`v-model` to write to. The page runs its own `toggleAbility` / `toggleSpell`,
which may refuse (requirements not met, spellbook full).

**One `<span>` around the checkbox and label,** so a class the page puts on
`<ToggleButton>` (SpellCard's `align-self-start`) has one element to land on.
`.btn-check:disabled + .toggle-button` still works scoped, because both
elements are in this one template.

---

### FilterChip (atom) ✅ counts

**Job:** a grey pill showing one active filter, with a ✕ to clear it: the
roster's "Name contains ..." and "Type: NPCs".

| | |
|---|---|
| **Props** | `clearLabel`: what a screen reader says for the ✕ |
| **Emits** | `clear` |
| **Slot** | the chip's text |

The page decides what clearing means: `@clear="searchTerm = ''"`. It uses
`role="status"` (announced politely), where the old pills used `role="alert"`
(which interrupts).

---

### SpellCard (molecule) ✅ counts

**Job:** one spell the character carries: its card, level and cost badges,
⋮ menu and Learn button. Built **like SkillCard**: AppCard is the frame and
the pieces go in its slots (composition, not inheritance).

```
SpellCard
├── AppCard       the frame
│   ├── #menu  →  ActionMenu      Edit / Remove
│   └── slot   →  badges + description + ToggleButton (Learn)
```

| | |
|---|---|
| **Props** | `spell` (Object, required), `learned` (Boolean), `bookFull` (Boolean: the page counts, because only the page sees every spell) |
| **Emits** | `toggle` (relayed from ToggleButton), `remove` |
| **Data** | `menuItems`: Edit and Remove (was `spellMenu` in app.js) |
| **Computed** | `levelLabel` ("Cantrip" / "Level 2"), `costLabel`, `toggleId`, `canToggle`, `learnTitle` (the three tooltip texts) |

**Seven methods left app.js with it:** `spellMenu`, `pickFromSpell`,
`spellLevelLabel`, `spellCostLabel`, `canLearnSpell`, `spellLearnTitle` and
`spellDomId`. Each one took a spell and worked something out for one card.
Inside the card the spell is already a prop, so they became computed (the
same move as StatCard's `affordableMax`). The level and cost wording lives in
`helpers/labels.js`, because the roster's spellbook shows it too.

---

### AccordionPanel (molecule) ✅ counts

**Job:** one collapsing section: a header button, an optional menu beside it,
and a body that opens and closes. Used for **Skills** (one per category),
**Abilities**, **Spells** (one per school) and **Feats**.

| | |
|---|---|
| **Props** | `id` (a base unique on the page, e.g. `'skill-' + category.id`), `title` |
| **Computed** | `panelId` (`id + '-panel'`), `panelTarget` (`'#' + panelId`) |
| **Slots** | `#menu` (beside the header), default (the body) |
| **CSS (scoped)** | the header font size, the chevron moved to the left, the header row that takes the button's colours, the keyboard focus ring around the whole row |

**Why the page still passes an id:** Bootstrap's collapse finds the body by
id (`data-bs-target`), so one must exist, and only the page knows what makes
each panel unique. The component builds the rest. That replaced **six**
methods in app.js: `panelId/Target`, `abilityPanelId/Target` and
`spellPanelId/Target`.

**The Feats fix (class feedback).** Feats used to be a card whose list
scrolled inside a 16rem box, unlike everything else in the app. Now it is an
AccordionPanel: the counter, then "Current Feats" with its +, then the list,
and the whole section collapses like Skills or Spells.

**Why the `.accordion` wrapper stays on the page:** several panels share one
wrapper, so the group is the page's layout, not one panel's.

---

### StepNav (molecule) ✅ counts

**Job:** the Back / Save bar at the bottom of every forge step. 6 copies → 1.

| | |
|---|---|
| **Props** | `saveLabel` (required: "Save Stats", "Finish"), `first` (step 1: Back is off), `saveDisabled` |
| **Emits** | `back` |
| **CSS (scoped)** | `.card-navigation` and the button sizes (smaller below 576px so labels stay on one line) |

**Why Save has no emit:** it stays a real `type="submit"` button. A button
inside a component is still a button inside the form, so the form's own
`@submit.prevent="nextStep"` runs, and the browser checks required fields first.

```vue
<StepNav save-label="Save Info" first :save-disabled="!infoComplete" />
<StepNav save-label="Save Stats" @back="goBack" />
```

---

### ChoiceGroup (molecule) ✅ counts

**Job:** a row of buttons where exactly one is picked: the roster's
Character Type filter and Sort By.

| | |
|---|---|
| **Props** | `modelValue` (the picked id, filled by `v-model`), `options` (`[{ id, label }]`), `name` (groups the radios, and builds each id), `label` (for screen readers) |
| **Emits** | `update:modelValue` (rule 3) |

Inside, each radio uses `:checked` + `@change`, not `v-model`: `v-model` there
would assign to the component's own prop (rule 1). The parent's `v-model`
does the assigning, the same split as RangeSlider.

```vue
<ChoiceGroup name="rosterSort" label="Sort the roster" :options="sorts" v-model="sort" />
```

---

## 6. Following the data: walkthroughs

### A. Dragging Strength from 10 to 12

```
1. RangeSlider   onInput: "12" → Number → 12. Under the cap? Yes.
                 $emit('update:modelValue', 12)
2. StatCard      @update:model-value hears it and relays:
                 $emit('update:modelValue', 12)
3. ForgeView     v-model="stat.value" → stat.value = 12   (the ONLY assignment)
                 stat is one of character.stats, a Stat object
4. Character     character.statPointsLeft is a getter, so it is worked out
                 fresh: it adds up each Stat's `spent` (the pool shrinks by 2)
5. back down     StatCard gets modelValue 12 and a new pointsLeft
                 → affordableMax recomputes
                 RangeSlider gets modelValue 12 → fillPercent recomputes,
                 badge shows 12
```
Every card's `affordableMax` updates too, because every card gets the new
`pointsLeft`. That is how one card's spending limits the others without them
ever talking to each other.

### B. Removing a skill

```
1. ActionMenu   Remove is a button item → $emit('select', item)
2. SkillCard    onSelect(item): item.action === 'remove' → $emit('remove')
3. ForgeView    @remove="category.remove(skill)"
4. EntryGroup   the category is a collection, so it removes its own skill
                (Collection.remove, matched by id)
5. back down    v-for redraws; that SkillCard is gone. The skill reappears in
                the category's "Add a skill" menu because
                character.availableSkills(category) is asked again.
```

### C. Finish → Save

```
1. StepNav     Finish is a submit button → the form's @submit runs nextStep()
2. ForgeView   last step? → this.$refs.saveModal.open()
3. ConfirmModal open() → this.$refs.modal.open()
4. AppModal    open() → this.bsModal.show()   (Bootstrap animates it in)
5. user        clicks Save Character
6. ConfirmModal confirm() → closes, $emit('confirm')
7. ForgeView   @confirm="saveCharacter" → saveToRoster(character.clone())
               (App.vue saves it into the Roster), then a new Player() for the form
```
Notice the shape: **refs go down** (a parent asks a child to do something,
like open), and **events go up** (a child tells a parent something happened).

### D. Saving: a new character vs. an edit (the ID system)

```
NEW CHARACTER                         EDIT FROM THE ROSTER
character = new Player()              ?id=3 in the address bar
  its id is null                      loadCharacter(this.$route.query.id): Number("3") → 3
                                      character = roster.find(3).clone()  (its id is 3)
saveToRoster(character.clone())       saveToRoster(character.clone())
Roster.save (models/Roster.js):       Roster.save:
  id is null → the next id → 14         id is 3 → keep it
  not in the roster → add               found → replace in place
returns 14 → "Saved (#14)"            returns 3 → "Saved (#3)"
```
Then `saveCharacter` starts a `new Player()` on the form, so the next
character starts empty. After an **edit** it also clears `?id=3` from the
address (`this.$router.replace({ name: 'forge' })`), so a refresh doesn't load
the old character into the new form.

**Why clone twice?** The form edits a *copy* of the saved character, and the
roster keeps a *copy* of the form. So the roster and the form never share an
object: nothing on the roster changes until you press Save, and editing the
next character can't reach back into the one you just saved.

**Why this fixed the duplicate bug:** the old ID was *built from* the name
and User ID. Rename a character and its ID changed, so the save couldn't find
the original and added a second copy. Now the ID is a number that has nothing
to do with the name, so a rename can't lose it.

**The counter (`_nextId` in the Roster).** It used to live in local storage
(`takeNextId`); with storage off it lives inside the Roster, still **apart from
the list of characters**. Each new save takes it and adds 1.
Why apart: if the next ID were "the highest on the roster + 1", deleting the
newest character would hand its number out again, and an old Edit link, a
downloaded file, or the locked list would then point at the wrong character.
A counter that only goes up never gives a number out twice.

**Text vs. numbers.** Storage and the address bar only hold text, so the
number is converted on the way in (`Number(...)`) and the way out
(`String(...)`). `3 === "3"` is false, which is exactly why Edit stopped
working until the load converted it.

**The blank form.** A reset is just `this.character = new Player()`. The
starting values are written once, in the Character constructor, so a new
field can't be forgotten in the reset. (In 3.0 this took three methods:
`collectCharacter`, `applyCharacter` and a `blankCharacter` copy. All three
are gone.)

### E. Leaving the forge (the router asks first)

```
1. user         clicks "Roster" in the navbar (or a Home link, or Back)
2. router       before leaving, asks ForgeView: beforeRouteLeave(to)
3. ForgeView    guardLeave(to): not approved yet →
                leaveTo = '/roster', open the leave pop-up, return false
4. router       false = stay. The address doesn't change.
5. user         clicks Leave
6. ConfirmModal $emit('confirm') → @confirm="leaveApproved = true"
7. AppModal     Bootstrap finishes sliding it shut → $emit('closed')
8. ConfirmModal relays it → @closed="finishLeave"
9. ForgeView    leaveApproved? yes → this.$router.push('/roster')
10. router      asks again; guardLeave sees the yes, resets it, returns true → goes
```
**Cancel** closes the pop-up too, so `closed` still fires, but `leaveApproved`
is false and nothing happens.

**Why it waits for `closed`:** moving at step 6 would take the forge (and its
pop-up) off the screen mid-slide. Bootstrap would never finish its clean-up,
and the next page would stay unscrollable.

**The same page, a new address** (`/forge?id=3` → `/forge`, the navbar's
Forge link while editing) doesn't leave the forge, so the router calls
`beforeRouteUpdate` instead. It asks the same question, and on a yes it loads
what the new address wants (a blank form).

**Why this is better than the 3.0 navbar guard:** the router asks before
*any* move, so the browser's **Back** button is caught too. The old guard only
caught clicks on the navbar's own links. These hooks are Options API: they sit
in `export default { ... }` next to `mounted`.

---

## 7. Syntax reference: the template (HTML side)

### The colon `:`: "this is JavaScript, not text"

```html
variant="card"         the text "card"
:min="stat.min"        the value of stat.min (a number, from JavaScript)
:cap="affordableMax"   the value of the computed affordableMax
```
Without the colon, Vue passes the exact characters as a string. With it, Vue
runs what's in the quotes as JavaScript. `:min="1"` gives the **number** 1,
while `min="1"` gives the **text** "1", and the `Number` prop type would warn.
`:` is short for `v-bind:`.

**A boolean prop with no value means `true`:**
```html
<RangeSlider ... show-max />   showMax is true
```

**Binding to `null` removes the attribute:**
```html
:title="tooltip || null"
```
If `tooltip` is empty, `||` falls through to `null` and the `title` attribute
isn't drawn at all, instead of an empty `title=""`.

### The at sign `@`: "when this happens, run this"

```html
@input="onInput"                                   call the method
@remove="removeSkill(category, skill)"             call it with arguments
@update:model-value="$emit('update:modelValue', $event)"   relay an event
```
`@` is short for `v-on:`. On a normal element it hears browser events
(`click`, `input`). On a component tag it hears that component's emits.
**`$event`** is the thing that came with the event: the browser event object,
or the value a component emitted.

### `v-model`: two-way binding, built from one prop and one event

On a component, this:
```html
<StatCard v-model="stat.value" />
```
is shorthand for:
```html
<StatCard :model-value="stat.value"
    @update:model-value="newValue => stat.value = newValue" />
```
So the parent still does the assignment, and props-down/events-up still
holds. **`v-model` must point at real data** (`stat.value`,
`vitals[bar.id]`), never at a computed copy. Assigning to a computed copy
changes nothing.

### `{{ }}`: print a value as text

```html
<h3 class="card-title h5">{{ title }}</h3>
```
Vue prints it as text, never as HTML, so it is safe from injected markup.

### `v-if` / `v-else`: draw it or don't

```html
<a v-if="item.href" ...>...</a>
<button v-else ...>...</button>
```
If the condition is false, the element **is not on the page at all**. That is
different from `v-show`, which draws it and hides it with CSS. The forge steps
use `v-show` so each step keeps what you typed while hidden.

### `v-for` + `:key`: one per item

```html
<div class="col" v-for="stat in stats" :key="stat.id">
```
`:key` gives each copy an identity. When a skill is removed, Vue removes
*that* card instead of shuffling values between the cards that are left. Use
something unique and stable, like an ID.

### `:class`: three forms

```html
class="card h-100"                       always these
:class="look.rowClass"                   a string from data
:class="{ 'text-danger': item.danger }"  "add text-danger IF item.danger is true"
```
A plain `class` and a bound `:class` on the same tag are **merged**. The
fixed classes stay, and the bound ones are added. In the object form, the key
is the class name and the value switches it on or off.

### `:style` with a CSS variable

```html
:style="{ '--range-fill': fillPercent }"
```
This sets a CSS custom property on the element. The Sass reads
`var(--range-fill)` to paint the track. JavaScript supplies the number, and CSS
does the drawing.

### Slots

| In the component | On the page | Meaning |
|---|---|---|
| `<slot></slot>` | content between the tags | the default hole |
| `<slot name="menu"></slot>` | `<template #menu> ... </template>` | a named hole |
| `<slot>{{ message }}</slot>` | (nothing) | **fallback**: shown when the page fills nothing |
| `v-if="$slots.footer"` | | "did the page fill this slot?" |

`#menu` is short for `v-slot:menu`. **Slot content is built where it is
written** (on the page or in the parent), so it can use the parent's data. The
component only decides *where* it goes.

**Scoped slots: the component hands data back to the slot.**

| In the component | On the page | Meaning |
|---|---|---|
| `<slot name="extra" :entry="entry"></slot>` | `<template #extra="{ entry }">` | the slot sends `entry`; the page unpacks it with `{ }` |

Used when the slot sits inside a `v-for` and the page needs to know which
item this copy is for (EntryPanel's quantity box).

### `ref` and `$refs`

```html
<div ref="modal" ...>                       on an element: $refs.modal is the element
<ConfirmModal ref="saveModal" ... />       on a component: $refs.saveModal is the component
```
A ref on a component gives you the component, so you can call its methods:
`this.$refs.saveModal.open()`. Refs replace `getElementById`. A component
only ever sees its own refs.

### `v-bind="object"`: many props at once

```html
<ConfirmModal v-bind="saveConfirm" />
```
Each key of `saveConfirm` lands on the prop with the same name. It's the same
as writing `:id="saveConfirm.id" :title="saveConfirm.title" ...` five times.

### `$emit`, `$slots`, `$refs`, `$event`

The `$` marks things Vue provides on every component:

| | What it is |
|---|---|
| `$emit('name', value)` | send an event to the parent |
| `$slots` | which slots the parent filled |
| `$refs` | this component's ref'd elements and child components |
| `$event` | (in a template handler) what came with the event |

### Custom directives: `v-tooltip`

```html
<li v-tooltip="effect.description">
```
A `v-` attribute we wrote ourselves. Like `:`, what's in the quotes is
**JavaScript**, so fixed text needs its own quotes inside:
`v-tooltip="'Locked for comparison'"`. Without the inner `'...'`, Vue would
look for a variable named `Locked`. Registered in `directives: { tooltip: vTooltip }`;
Vue adds the `v-` itself. See [v-tooltip in section 5](#v-tooltip-a-custom-directive-not-a-component).

### Inside a `.vue` file: the three blocks, and why the old in-DOM rules are gone

```vue
<script>
export default { props: { ... }, computed: { ... } };   // the component object
</script>

<template>
    <AppCard :title="skill.name">                        <!-- the HTML -->
        <RangeSlider ... />
    </AppCard>
</template>

<style scoped lang="scss">
.card-kebab { ... }                                      /* this component's own CSS */
</style>
```

**Vite compiles every `.vue` file before the browser sees it.** In 3.0 the
page HTML lived in `.html` files, and the **browser** read it first, so it
had to follow the in-DOM rules: kebab-case tags (`<stat-card>`) and explicit
closing tags. Those rules no longer apply. Inside a `.vue` template the Vue
style guide's choice is used:

- **PascalCase component tags**, so a component never looks like plain HTML:
  `<StatCard>`, `<RouterLink>`.
- **Self-closing** when there is nothing inside: `<StatCard ... />`.
- Props and events stay **kebab-case** on the tag (`:points-left`,
  `@update:model-value`). Vue matches them to `pointsLeft` and
  `update:modelValue` in JavaScript.

**`<style scoped>`.** Vite stamps every element in the template with an
attribute like `data-v-7ba5bd90`, and rewrites each rule to match it:
`.range-health` becomes `.range-health[data-v-7ba5bd90]`. So the CSS can only
touch this component's own HTML. Two details:

- A class the parent puts on a component tag lands on the component's outer
  element, and the parent's scoped rules reach that one element too.
- **Slot content belongs to the page that writes it.** ForgeView's
  `.item-qty-input` styles the quantity box it puts in EntryPanel's `#extra`
  slot, from ForgeView's own scoped style.

**`lang="scss"`** lets the block use Sass, and its first line pulls in the
shared variables and mixins: `@use "@/sass/tools" as *;`. `_tools.scss` makes
**no CSS** of its own (only variables, functions and mixins), so pulling it
into 20 components doesn't repeat any CSS 20 times.

**What stays app-wide in `app.scss`:** Bootstrap with our overrides, and the
rules many components share or that no component owns: the `.card` look, the
dropdown colours (the roster's plain creature filter uses them too),
`.card-kebab` (pages put it on ActionMenu), badge spacing, and the padding
under the phone navbar (`<body>` is outside every component, so no scoped
style can reach it).

**camelCase in JavaScript, kebab-case on tags:** `emits: ['update:modelValue']`
and `$emit('update:modelValue')` in JS; `@update:model-value` on a tag.
Vue translates between them, the same way `image-alt` → `imageAlt`.

---

## 8. Syntax reference: JavaScript

### `import` / `export` (default and named)

```js
export default { ... };                                        // StatCard.vue: one thing
import StatCard from '@/components/molecules/StatCard.vue';    // no braces, any name

export const skillCatalog = [ ... ];                           // skills.js: several things
import { skillCatalog, skillRange } from '@/data/skills.js';   // braces, exact names

import { Modal } from 'bootstrap';                             // a package from npm, by name
```
Each file is a **module**: nothing in it is visible to other files unless it
is exported. That is how we have **no globals**. A component or a class is one
thing, so it uses `export default`; a data or helper file holds several
things, so it uses named exports (more in section 15).

**`@/` means `src/`** (set up in `vite.config.js`), so a path reads the same
from any folder. **A bare name** like `'bootstrap'` means "the package in
`node_modules`". Vite finds it; the browser never sees these paths, because
Vite bundles everything first. That's why the app runs through `npm run dev`
and not by opening `index.html`.

### A component is just an object

```js
const StatCard = {
    props: { ... },
    computed: { ... },
    template: `...`,
};
```
`{ }` makes an object, and each `name: value` pair is a property. Vue reads
the properties it knows (`props`, `data`, `computed`, `methods`, `emits`,
`components`, `template`, `mounted`...) and builds the component from them.

### `function ()` vs `=>`: why both appear, and where each one goes

This is the one people ask about most.

**Rule: Vue's own options use `function ()`. Callbacks inside them use `=>`.**

```js
computed: {
    affordableMax: function () {            // Vue option: function ()
        return Math.min(this.stat.max, this.modelValue + this.pointsLeft);
    },
},
```
```js
otherCharacters: function () {               // Vue option: function ()
    return this.roster.filter((entry) => entry.id !== this.editingId);
},                                           //       ↑ callback: arrow
```

**Why: it's all about `this`.**

- A **`function ()`** gets its `this` from *how it is called*. Vue calls
  `data`, `computed`, `methods` and the lifecycle hooks with `this` set to the
  component. That's how `this.modelValue` and `this.$emit` work.
- An **arrow `=>`** has **no `this` of its own**. It borrows the `this` of
  the code around it.

So:
- An **arrow as a Vue option** would borrow `this` from the module, which is
  `undefined`. `this.modelValue` would crash. The Vue docs warn: *"you
  should avoid using arrow functions when defining methods, as that prevents
  Vue from binding the appropriate `this` value."*
- An **arrow as a callback** inside a method borrows the *method's* `this`,
  which is the component. That is exactly what you want. In the example
  above, `this.editingId` inside the arrow still means the component's
  `editingId`. With a `function ()` callback there, `filter` would call it
  with no `this`, and it would crash.

**The teacher's demo writes `data() { ... }`** (method shorthand). That is
the same as `data: function () { ... }`: same `this`, shorter to write. This
project uses `name: function ()` because the code already did when the move
to `.vue` files started, and one style throughout reads more easily. Either is
correct; arrows are the only wrong choice for Vue options.

**This is the Options API,** the style the whole project uses: the component
is one object with `data`, `props`, `computed`, `methods` and hooks, and
`this` reaches all of them. (The other style, the Composition API, uses
`<script setup>`, `ref()` and `computed(() => ...)` instead. None of the
Forge's files use it.)

**Arrow shapes you'll see throughout:**
```js
(entry) => entry.id === saved.id        // one expression: returned automatically
(skill) => { return ...; }              // braces: needs its own return
(stat) => ({ id: stat.id, ... })        // returning an OBJECT: wrap it in ( )
```
The last one needs the parentheses because `{` right after `=>` would be read
as the start of a function body, not an object.

### Template literals: the backticks (3.0 only)

In 3.0 each component's HTML was a backtick string inside the object
(`` template: `<div class="card">...</div>`, ``). Backticks make a string that
can span many lines. In a `.vue` file the HTML moved into its own
`<template>` block, so the components no longer need them.

### Classes, getters and promises (new in 3.0 - SFC)

```js
export default class Character {
    constructor(saved) { this.name = saved.name || ''; }   // runs once per "new"
    get level() { return this.vitals.level; }              // a getter: thorin.level, no ()
    statValue(id) { ... }                                  // a method: takes an argument
}
```
Inside a class there is no `function` keyword and no commas between members.
More in section 15.

```js
this.$router.replace({ name: 'forge' }).then(() => {
    this.message.text = text;                              // runs once the move is done
});
```
Moving to another address takes a moment (the router asks the page first),
so `replace()` hands back a **promise**: a "this will finish later". `.then`
runs its arrow when it does. ForgeView uses it once, to show the "saved"
message after the address is cleared.

### `data` is a function that returns an object

```js
data: function () {
    return {
        bsModal: null,
        closing: false,
    };
},
```
**Why a function and not just an object:** every copy of a component needs
its **own** data. Six StatCards on a page get six fresh objects. If `data`
were one shared object, closing one modal would set `closing` on all of them.

### Props: type, required, default, validator

```js
props: {
    title: { type: String, required: true },     // must be given
    cap: { type: Number, default: null },        // optional, falls back to null
    variant: {
        type: String,
        default: 'kebab',
        validator: function (value) {
            return ['button', 'kebab'].includes(value);
        },
    },
},
```
- `type` makes Vue warn if a parent passes the wrong kind of value.
- `required: true` makes Vue warn if it's missing.
- `default` is what to use when the parent leaves it off.
- `validator` returns `true` if the value is allowed. A typo like
  `variant="buton"` gets a console warning. Then `look` comes back
  `undefined`, so a red error follows. That's a loud, early failure, which is
  what you want.

### `computed` vs `methods`

| | `computed` | `methods` |
|---|---|---|
| Used like | a value: `affordableMax` | a call: `onInput(event)` |
| Runs | when something it reads changes; otherwise the cached answer is reused | every time it's called |
| Takes arguments | no | yes |
| Use it for | values worked out from data or props | actions, event handlers |

`affordableMax` moved from a method to a computed because, inside StatCard,
it no longer needs an argument.

**Rule of thumb from a real bug:** if the HTML uses it as a **value**
(`:add-items="featMenu"`), it's computed. If the HTML **calls** it
(`addMenu(...)`) or **hands it over to be called** (`:badges-for="featBadges"`),
it's a method. `featMenu` was once pasted into `methods`, so the page handed
ActionMenu a function instead of a list, ActionMenu's `items.some(...)`
crashed, and the whole forge page stopped drawing.

### Small operators used throughout

| Syntax | Meaning | Example |
|---|---|---|
| `===` / `!==` | equal / not equal, **without** type conversion (`'1' === 1` is false) | `span === 0` |
| `a ? b : c` | ternary: if `a` then `b`, else `c` | `this.danger ? 'btn-danger' : 'btn-primary'` |
| `a \|\| b` | `a` if it has a value, otherwise `b` | `fillClass \|\| look.fillClass` |
| `!` | not | `!category.skills.some(...)` |
| `const` / `let` | `const` can't be reassigned; `let` can | `let wanted` changes when capped |
| `Number(x)` | text → number | `Number(event.target.value)` |
| `Math.min(a, b)` | the smaller of the two | `affordableMax` |
| `Math.round(x)` | nearest whole number | `fillPercent` |
| `array.includes(x)` | is `x` in the array? | the validators |
| `'Actions for ' + name` | join text | `menuLabel` |
| `{ ...stat, value: 16 }` | spread: a new object with all of `stat`'s fields, then `value` set | `buildStats` in `seed.js` |
| `list.flatMap(...)` | map each entry to a list, then flatten into one list | `Character.abilities` |

---

## 9. Decisions log: what we chose and what we turned down

| Decision | Why | Turned down |
|---|---|---|
| Strict props down / events up, even for fields on object props | Vue docs recommend it; one owner per piece of data | The teacher's demo edits in place (`item.qty++` in the child). Simpler, but it breaks the docs' rule |
| Children do their own calculations | "Move the logic" without breaking the data rule | Keeping every calculation in the page |
| One ActionMenu for all dropdowns | Teacher wants reuse; every dropdown has the same shape | ForgeDropdownButton (home only), one component per menu |
| Looks as variants inside the component | No Bootstrap class strings in page markup; one place to change a look | Passing `button-class="..."` from the page |
| No paragraphs in markup; text in data | Content in one place; markup stays structure | Typing the text into the HTML |
| Same prop names everywhere (`title`, `description`) | Learn once, use everywhere | name / label / heading used interchangeably |
| `description` is a prop, not a slot | Every card has one (props vs slots rule) | A slot for it |
| AppCard has one look | The tile look won on every page | Keeping a `feature` variant nothing uses |
| Card title `<h3 class="h5">` | Tag = outline, class = size | Different tags per card type by accident |
| StatCard and SkillCard as separate components | Each has its own job (points rule vs menu) | One "do everything" card with flags |
| Skill menu items in SkillCard's data, with `action` | Only SkillCard uses them (rule 7); `action` survives wording changes | Matching on the label text |
| `remove` carries no data; the page adds `category` | The card doesn't need to know where it lives | Passing the category into SkillCard |
| AppModal + ConfirmModal (two components) | The shell is reusable for non-confirm modals later | One modal component that does everything |
| A `v-tooltip` directive for tooltips | Tooltips sit on plain elements; the directive's hooks create, update and dispose them per element | A tooltip component wrapped around every row; keeping `querySelectorAll` and adding cleanup to it |
| `inert` from data for the focus warning | No reaching for the focused element; Chrome's own advice | `document.activeElement.blur()` (page-wide read, direct change) |
| Commit at milestones (C0009 baseline, C0010 first components, C0011 six components + tooltip fix, C0012 bug fixes + IDs) | Each commit is a working state I can show or go back to | Committing after every small edit |
| Character ID = a number from a counter that only goes up | It never changes, so a rename can't lose the character. That fixed the duplicate bug at its root | Building the ID from the name + User ID (the old way); "highest + 1" (a deleted number comes back) |
| The counter is stored apart from the roster | It remembers numbers even after their characters are deleted | Working the next ID out from the roster |
| Names can repeat | Real games allow it; the number ID keeps characters apart | `nameTaken` blocking a second "Thorin" |
| NPCs have a creature type (D&D list + Unknown), not an NPC ID | A type is a description, and descriptions repeat. Unknown is the default, so it's never blank | A typed NPC ID that had to be unique |
| Search = typed (Name, User ID); filter = picked from a list (Player/NPC, creature type) | A simple test for which control fits | Creature type as a search field |
| Reset the form by putting back a copy taken in `mounted` | The starting values are written once, in `data()` | Typing every starting value again in `saveCharacter` |
| AppNavbar emits `leave`; the page opens the modal (3.0) | Navigation and "are you sure?" are separate jobs | The navbar opening a modal it doesn't own. In 3.0 - SFC the router took this over (below) |
| The forge's ✕ close button was removed | Home, Roster and the brand already leave | Keeping two ways to do the same thing |
| ActionMenu grew headers, dividers, notes and `emptyText` | Six hand-written + menus all had them; now they're data | A separate AddMenu component |
| One `addMenu(header, entries)` helper | Every + menu is the same shape | A computed per menu built by hand |
| EntryRow + EntryPanel (molecule + organism) | 4 lists had the same shape; a row is reusable on its own | One big component with "if buff / if feat" checks |
| Badges through a function prop (`badgesFor`) | Badges are data, not markup; each list works them out its own way | A slot of badge `<span>`s on the page (Bootstrap classes in the markup) |
| Inventory's quantity box through a scoped slot | Only one list needs it, and it needs to know its row | A `showQty` flag inside EntryRow |
| All four lists use `list-group-flush` | They look the same now | Inventory keeping outer borders |
| **3.0 - SFC:** | | |
| Convert in place, in this repo on `main` | One project, one history; `legacy/` kept the old version running for side-by-side checks until the end | A new folder or repo; a branch |
| `npm create vue@latest` in a temp folder outside the repo, then bring the files in | In a folder that already has files, the CLI offers to delete them all | Running the CLI in the project folder |
| No global installs; everything in `package.json` | The teacher's rule: `npm install` alone sets the project up anywhere | `npm install -g` |
| Vue Router, one app with four views | "Proper Vue": pages change without a reload, and one place (the router) knows the page | Vite's multi-page mode, keeping three HTML pages |
| Options API, kept | The style the project and the teacher's demos already use; the Vue docs support both | Rewriting everything in `<script setup>` (Composition API) |
| Catalogs in `src/data/`, tools in `src/helpers/`, a `Character` class in `src/models/` | MVVM: the Model apart from the views; app.js was a Large Class (section 13) | Moving all of app.js into ForgeView as one big file |
| Named exports for data and helpers, default for components and the class | A data file holds several things; a component is one thing | Default-exporting an object of everything |
| Working state stays in the view (`skillCategories`, `effects`...) | A module runs once, so a shared `[]` would outlive the page | An empty `[]` exported from `data/` |
| Bootstrap from npm; option 3 imports (`{ Modal }`, `{ Tooltip }`) + `import 'bootstrap'` once in main.js | One copy of Bootstrap, so the modal's ✕ and AppModal share one Modal object | `'bootstrap/dist/js/bootstrap'` (a second copy: the ✕ would stop working) |
| Styles load before `App.vue` in main.js | Component rules build on Bootstrap's instead of losing ties to it | Importing `app.scss` after the app |
| `_tools.scss` (variables only) + `app.scss` (app-wide rules) | Every scoped block can use the same colours without repeating any CSS | One big stylesheet; copying variables into each component |
| PascalCase, self-closing tags in `.vue` templates | The Vue style guide; the in-DOM rules no longer apply | Keeping kebab-case tags |
| The leave guard is `beforeRouteLeave` / `beforeRouteUpdate` in ForgeView | Catches every way out, including the browser's Back | The navbar's `guard` prop |
| Leave only after the pop-up has finished closing (`closed`) | Leaving mid-slide left the next page unscrollable | Moving on `confirm` |
| Feats in an AccordionPanel (class feedback) | It collapses like everything else; no box to scroll | EntryPanel's `scroll` box |
| Build the put-off atoms (BudgetBadge, ToggleButton, FilterChip) before the molecules | Atomic order; each one owns a rule that was written out more than once | Only converting the existing components |
| A `/gallery` page | Tests every component on its own, and shows the atomic design | Testing only inside the real pages |
| Drop the `roster` prefix inside RosterView | Inside its own file the prefix says nothing new | `rosterSearchTerm`, `rosterPage`... |
| No Pinia (shared store) yet | localStorage already connects the forge and the roster | Adding a new tool mid-assignment (backlog B-31) |
| **4.0 - Models & Collections:** | | |
| Player and Npc as subclasses of Character | They differ in fields (User ID vs creature type) and answers (`tagLabel`, `isComplete`), so each class answers for itself. Removes the `isNpc ? ... : ...` branches | One Character class with a `type` field (3.0's choice, when they differed in one field only) |
| `static type` on each class, read through a `type` getter | The teacher's Book/Magazine pattern: `'player'` is written once, and `type` can't be changed by mistake | Typing `'player'` / `'npc'` in each file |
| One `Entry` base class for Skill, Spell, Item, Feat, Effect | All five share id, name, description; each adds only what differs | Five classes each copying the same three fields; keeping `builders.js` |
| One `EntryGroup` for both skill categories and spell schools | Same fields, same jobs. Two classes only earn it when their fields or methods differ | `SkillCategory` + `SpellSchool` classes that would be identical |
| Collections *have* an array (composition), like the teacher's PublicationCollection | The collection decides what can be done to its list; `items` hands out a copy | Extending `Array` itself |
| `_arr`, not a real `#private` field | Vue wraps every object in a Proxy, and `#private` fields break inside one | `#arr` |
| Inheritance between collections (`Inventory.remove` calls `super.remove`) | Inventory adds one rule (take it off first) and reuses the rest | Writing remove again in Inventory |
| No decorators | Nothing here needs extra behaviour wrapped around an object while the app runs; Vue's Proxy already wraps every object for reactivity. Assessed and left out, as the assignment allows | A decorator just to say we used one |
| `clone()` = write to JSON, build a new one from it | Copies every nested list. The teacher's `Object.assign(new Book(), old)` copies one level, so a character's lists would be shared | `Object.assign`, `{ ...character }` (a plain object, not a Player), Lodash |
| Each constructor takes saved data OR a catalog entry | One way in, so `clone`, the samples and the + menus can't build things differently | Separate "from catalog" and "from saved" builders |
| Storage commented out, not deleted | The teacher's instruction; it comes back with factories next week | Deleting `storage.js` |
| The roster lives in App.vue, shared with `provide` / `inject` | App outlives every page, and the router draws the pages, so there's no tag to put a prop on. Changes still go through App's own methods (`saveToRoster`, `deleteFromRoster`) | A shared global roster object; Pinia (B-31) |
| A lookup table `characterTypes`, not a factory | Turns `'npc'` into the Npc class for the radio and the samples. Factories are next week's topic | A `createCharacter` factory now |
| Colours stay in the views (`typeBadges`, `vitalBadges`) | MVVM: the model knows facts, the view knows looks | Bootstrap classes in the models |

---

## 10. Honest exceptions

These places touch an element directly, and each has a reason. Better to
name them than have them found.

| Where | What | Why it's there |
|---|---|---|
| `RangeSlider.onInput` | `event.target.value = wanted` | When the parent's value is already at the cap, asking for it again changes nothing, so Vue has nothing to redraw, and the thumb would stay past the cap. This puts it back. It's the element that sent the event, not a page search. |
| `AppModal.mounted` | `new Modal(this.$refs.modal)` | Handing its own element to a third-party library is the case the Vue docs name. The teacher's AppModal does the same. |
| `AppModal.mounted` | `addEventListener('show.bs.modal' / 'hide.bs.modal' / 'hidden.bs.modal')` | Vue's `@` can't hear event names with dots. It listens on its own ref only, and is removed in `beforeUnmount`. |
| `v-tooltip` | `new Tooltip(el, ...)` / `dispose()` | The element Vue hands the directive, given to a third-party library and cleaned up when the element goes. Same case as AppModal. |
| `ForgeView.scrollToStep` | `this.$refs.tracker.scrollIntoView(...)` | The page's own element, reached through its own ref. Scrolling is something data can't do. |
| `RosterView.downloadCharacter` | `document.createElement('a')` | Creates a temporary download link that is never added to the page. **Question for the teacher (B-18).** It is the only `document.` left in `src/`. |

**Removed in 3.0 - SFC:**
- **The `bootstrap` global.** Bootstrap comes from npm, and each file imports
  the part it uses (`import { Modal } from 'bootstrap'`).
- **`AppNavbar.onClick`'s `event.preventDefault()`.** RouterLink handles it.
- **`scrollToStep`'s `document.querySelector('.step-tracker')`,** the last
  page search. It's a ref now.

**Removed in 2.0:** `startTooltips` (`document.querySelectorAll` on every
redraw, never cleaned up), now replaced by `v-tooltip`.

---

## 11. Where the assignment stands

### Vue App 4.0 - Models & Collections (this assignment)

| The assignment asks for | Where it is |
|---|---|
| Models for the primary data types | `Player` and `Npc` (extend `Character`); `Skill`, `Spell`, `Item`, `Feat`, `Effect` (extend `Entry`); `Stat`. All in `src/models/` (section 17) |
| Different types have different properties or methods | Player has `userId`, Npc has `npcType`; each has its own `tagLabel` and `isComplete`. Spell has `levelLabel`, Item has `takeOne` / `returnOne`, Skill has `abilities`... |
| Inheritance, composition or decorators | Inheritance: Entry → 5 types, Collection → 4 collections, Character → Player / Npc. Composition: a Character *has* its collections; a Collection *has* its array. Decorators: assessed, not used (section 9) |
| Collections move list code out of the components | `Collection` (add, remove, contains, find, count, items, filter, missingFrom), plus `Roster` (save, ids, search, sort), `Inventory` (equip, worn, remove-unequips), `FeatList` (earned / bonus), `EntryGroup` |
| DocBlocks on the new classes and functions | Every class, constructor, getter and method in `src/models/`, plus `helpers/lists.js` and `helpers/seed.js` |
| Comment out local storage | `helpers/storage.js` is commented out with the teacher's note; the roster lives in App.vue |
| Cloning keeps the models | `Character.clone()` / `convertTo()` (section 17) |
| Improvements listed in CHANGELOG.md | `## [4.0.0]` |

**By the numbers:** ForgeView 1,304 → 920 lines (about 40 methods moved into the
models). `builders.js` and `labels.js` deleted. RosterView's 40-line
search-and-sort became one `roster.search(...)` call.

### Vue App 3.0 - SFC (the assignment before this one)

| The assignment asks for | Where it is |
|---|---|
| Create a new Vue app via the CLI | `npm create vue@latest` (Vite + Vue Router), in this repo. `npm install`, then `npm run dev` |
| Install dependencies like Sass, Bootstrap | `package.json`: bootstrap, bootstrap-icons, sass, vue, vue-router (local only, no global installs) |
| Models/helpers in exportable `.js` files | `src/data/` (9 files), `src/helpers/` (7 files), `src/models/Character.js` (section 15) |
| Components in `.vue` files, with imports | 18 components in `src/components/{atoms,molecules,organisms}`, 4 views in `src/views/` |
| CSS in each component's `<style>`, scoped where possible | 10 components and views have `<style scoped>` (the rest use Bootstrap classes only). `app.scss` keeps only the app-wide rules (761 → 171 lines) |
| Polish from class feedback | **Feats** no longer scrolls in a box; it collapses like the rest (AccordionPanel) |
| Turn in without `node_modules` | `.gitignore` covers `node_modules/` and `dist/` |

**Also done:**
- `app.js` (2,520 lines) is broken up and deleted.
- The browser's Back button now asks before leaving the forge.
- The last page search is gone.
- A `/gallery` page, and the put-off atoms.
- Saving an edit clears `?id=` from the address.

### Vue App 3.0: 3–5 improvements + CHANGELOG.md (the assignment before this one)

| Improvement | Status |
|---|---|
| 1. Squash bugs | ✅ buffs/debuffs not saved · duplicate on save after a rename · form not fully cleared after a save · Chrome focus warning on the leave and delete modals |
| 2. More reusable components | ✅ ConfirmModal runs all 3 modals (the leave modal went from 2 copies to 1, with `:href`) · ActionMenu runs the + menus (headers, dividers, notes, empty text) and now every + and ⋮ menu in the app (the last 5 hand-written ones moved over) |
| 3. Organisms (teacher's feedback) | ✅ AppNavbar (6 navbars → 1) · EntryPanel + EntryRow (4 lists → 1). StepTracker if time allows |
| 4. Redesigned character IDs (my own idea) | ✅ number IDs from a counter, NPC creature types, names can repeat, roster search by Name / User ID with a creature filter and a Newest sort |
| CHANGELOG.md | ✅ `## [3.0.0] - 2026-10-21` |

**Removed from app.js in 3.0:** `characterKey`, `nameTaken`, `npcIdTaken`,
`otherCharacters`, `activeId`, the `lookupId` workaround, and the duplicate
reset lines in `saveCharacter`.

**Removed in 2.0:** `levelBar`, `setVital`, `setStatValue`, `fillPercent`,
`affordableMax`, `releaseModalFocus`, `startTooltips`, the root `updated`
hook, and the old `getElementById('confirmSaveModal')`.

**Next (in BACKLOG.md):** StepTracker (B-06), CharacterCard (B-07), the gear
menu at phone width (B-13), and one component per forge step with a shared
store (B-31).

---

## 12. Questions I might be asked

**"What's the difference between a molecule and an organism?"**
Size and job. A molecule is a small unit, like a slider with its label and
badge. An organism is a whole section of the page built from smaller pieces,
like the navbar. Both are components; the organism removes more repeated
markup at once.

**"Why don't deleted IDs get reused?"**
Other things remember IDs: the Edit link (`?id=3`), a downloaded JSON file,
the locked list. If 3 were deleted and handed out again, those would point at
a different character. The counter only goes up, the same way a database's
auto-number works. Gaps in the numbers cost nothing.

**"Why is the counter stored separately from the roster?"**
If the next ID were worked out from the roster (highest + 1), deleting the
newest character would make its number come back. The roster forgets deleted
characters; the counter doesn't.

**"Why does EntryPanel take a function instead of a list of badges?"**
The badges are different for every row, and different for every list. The
page knows how to work them out (a buff's duration, a feat's source), so it
hands the panel the function and the panel calls it once per row. The panel
stays the same for all four lists.

**"What is a scoped slot?"**
A slot that sends data back to the page. EntryPanel puts the page's `#extra`
content inside every row and hands it that row's `entry`, so the quantity box
knows which item it belongs to.

**"How does the forge ask before you leave?"**
The router asks the forge first, with `beforeRouteLeave`. The forge opens the
pop-up and says "not yet" (`return false`). If the player says Leave, the forge
waits until the pop-up has finished closing, then moves on itself
(walkthrough E). Because the router asks before *every* move, the browser's
Back button is caught too. The navbar doesn't know any of this; its job is
only navigation.

**"Why doesn't the child just change the value? Your demo did."**
The Vue docs say a child should emit and let the parent change it. If only
the owner changes data, a wrong value can only come from one place. The
demo's way is shorter, but if a dozen components can all edit the same
character, finding a bug means checking all of them.

**"Isn't `v-model` two-way binding? Doesn't that break one-way flow?"**
On a component, `v-model` is shorthand for a prop going down plus an event
coming up. The parent still makes the assignment. It's one-way flow with less
typing.

**"Why does StatCard pass the slider's event up instead of handling it?"**
StatCard doesn't own the stat, the page does. Events only go up one level, so
StatCard relays it. StatCard's own job is the limit (`affordableMax`), and it
does handle that.

**"Why are there both StatCard and SkillCard? Isn't that duplication?"**
They share everything that's the same through AppCard and RangeSlider. What's
left is different: StatCard enforces the points pool, and SkillCard has a menu
and can be removed. Merging them would mean one component full of "if this is
a stat..." checks.

**"Why is ActionMenu one component for buttons, ⋮ menus and + menus?"**
They are all a button that opens a list of choices. The differences are looks
(variants) and item extras (icons, red text), which are data. One component
means one place to fix a bug or change behaviour.

**"Where did you use refs instead of IDs?"**
AppModal hands `this.$refs.modal` to Bootstrap, and the page opens the save
modal with `this.$refs.saveModal.open()`. The old code used
`document.getElementById`. IDs that remain exist only because HTML needs them
(a label's `for`, `aria-labelledby`, Bootstrap's `data-bs-target`), and they
come from data, never hard-coded inside a component.

**"Why `function ()` instead of arrow functions?"**
Vue sets `this` to the component when it calls `data`, `computed`, `methods`
and the hooks, and only a regular function receives that `this`. Arrows don't
have their own `this`. Inside methods, arrows *are* used for callbacks like
`.filter(...)`, because there they borrow the method's `this`. See
[section 8](#function--vs--why-both-appear-and-where-each-one-goes).

**"What's the colon for?"**
`:` means "the value in the quotes is JavaScript." Without it, it's plain
text. `:min="stat.min"` passes the number; `min="stat.min"` would pass the
words "stat.min".

**"What does `$event` mean in the relay?"**
It's whatever the child emitted. When RangeSlider emits
`update:modelValue` with 12, `$event` is 12.

**"How do you handle a modal without `getElementById`?"**
The modal is a component with `ref="modal"` on its own element. It gives that
element to Bootstrap in `mounted` and disposes of it in `beforeUnmount`. The
page reaches the component through its own ref and calls `open()`.

**"What's `inert` doing in AppModal?"**
It fixes a Chrome accessibility warning. Bootstrap hides a closing modal from
screen readers while its button still has focus. `inert` tells the browser
to drop focus from inside first. It's driven by a data value (`closing`), so
the template sets it, not hand-written element code.

**"Why are the menu items in SkillCard and not in the page?"**
Only SkillCard uses them. The assignment's own example of data that belongs in
a component is a select menu's options.

**"How did you fix the tooltips that stayed on screen?"**
The old code found every tooltip with `querySelectorAll` and never cleaned
up. Bootstrap draws the box at the end of the page, so deleting the row left
it behind. I wrote a custom directive, `v-tooltip`. Vue hands it the element
when it appears (create the tooltip), when the page redraws (update the text),
and just before it's removed (`dispose()`, which takes the box away). The Vue
docs say directives are for exactly this: low-level element work on plain
elements.

**"Is v-tooltip a component?"**
No. A component brings its own HTML. A directive adds behaviour to an element
that already exists, like `v-if` or `v-model` do. It doesn't count toward the
five, but it fixed a bug from class and replaced every tooltip setup with one
file.

**"Why Single File Components?"**
One file per component, with its HTML, code and CSS together, and the CSS
scoped so it can't leak. Vite compiles them, so the templates get checked
before the browser sees them, and npm packages can be imported by name. The
cost is a build step: the app runs through `npm run dev`, not by opening a
file (section 14 has the pros and cons).

**"What does `scoped` do?"**
Vite stamps the component's elements with an attribute like `data-v-7ba5bd90`
and adds it to each rule, so the rule only matches this component's own HTML.

**"Why is there a `_tools.scss`?"**
A `<style scoped>` block is compiled on its own, so it can't see `app.scss`'s
variables. `_tools.scss` holds only the variables and mixins, which make no
CSS, so every block can pull it in without repeating any CSS.

**"Is this the Options API or the Composition API?"**
Options API. Each component is one `export default { data, props, computed,
methods }` object. Even the router hooks (`beforeRouteLeave`) are options in
that object. No file uses `<script setup>`.

**"Why a router instead of three pages?"**
Changing page doesn't reload the app, the navbar doesn't need to be told
where it is, and the forge can ask before *any* move, Back included. It also
let `app.js` split into one view per page (SRP).

**"What would you do next?"**
StepTracker as an organism (about 60 lines out of ForgeView), a CharacterCard
for the roster, and then one component per forge step. That last one needs
a shared store such as Pinia, so the steps don't have to pass every change up
through the page (BACKLOG.md, B-31).

---

## 13. Code smells I found, and the refactoring for each

Names from sourcemaking.com (Code Smells and Refactoring Techniques). The
numbers are from `scripts/app.js` at C0014: 2,520 lines in all, with `data`
about 860 of them, `methods` about 1,200, and `computed` about 365. **All of
these refactorings are now done:** `app.js` was emptied step by step, every
step checked against the old code, and then deleted.

| Smell (group) | Where | Refactoring | Where it goes |
|---|---|---|---|
| **Large Class** (Bloaters) | `app.js` is one root app doing the jobs of three pages | Extract Class | Home / Forge / Roster views, plus components |
| **Divergent Change** (Change Preventers) | `app.js` changes for home reasons, forge reasons and roster reasons | Extract Class, Move Method | the three views |
| **Long Method** (Bloaters) | `buildSampleCharacter`, about 120 lines | Extract Method: one small builder each for skills, feats, spells, items | `helpers/samples.js` |
| **Duplicate Code** (Dispensables) | `.find((entry) => entry.id === x)` about 20 times; `indexOf` + `splice` about 10 times; `statPointsBadge`, `featsBadgeClass` and `spellsBadgeClass` are the same code; 3 `panelId` / `panelTarget` pairs | Extract Method; Extract Class | `helpers/lists.js`, a BudgetBadge atom, an AccordionPanel molecule |
| **Dead Code** (Dispensables) | `lockLabel` (never called); CSS nothing uses (`.btn-expand`, `.stat-label`, `.stat-score`, `.sheet-bar`, `.btn-icon`, `.fixed-top .btn-close`); Bootstrap's CSS loaded twice (the CDN link + inside `forge.css`); a second Popper script | Remove it | — |
| **Comments** (Dispensables) | comments that are no longer true: `spellsKnown` says "Nothing reads this yet"; the `nextStep` comment written twice; the watch comment sitting above the wrong lines; "character-form.js" in the scss (no such file) | Fix or remove | — |
| **Feature Envy** (Couplers) | about 12 `characterX(character)` methods on the roster that only read the character they are given | Move Method | a `Character` model class (`models/Character.js`) |
| **Data Clumps** (Bloaters) | copying a catalog entry onto a character field by field (`id`, `name`, `description`...) in several places | Extract Method | builder helpers |
| **Long Parameter List** (Bloaters) | AppNavbar needs `active`, `guard` and a `leave` event, only because it can't see which page it is on | Remove Parameter: Vue Router knows the page, and the forge's "are you sure?" moves into the forge itself (`beforeRouteLeave`) | AppNavbar, ForgeView |

**How I'll avoid it next time:** apply the "is it a component?" test from
section 4 before code piles up, and give each file one reason to change (SRP,
section 14). With SFC, a file that grows past a few hundred lines is a sign
something wants to be extracted.

---

## 14. Design principles in The Forge

The unit's principles, each with a real example from this code.

| Principle | What it means | In The Forge |
|---|---|---|
| **DRY** (Don't Repeat Yourself) | each piece of knowledge is written once | One ActionMenu runs every dropdown. One `addMenu` builds every + menu. The HP / MP / SP formulas are written once (`maxHpFor`...) and used by the forge and the roster, so the two can't disagree |
| **SRP** (Single Responsibility) | one class, one reason to change | Each component has one job: RangeSlider slides, ActionMenu lists choices, ConfirmModal asks "are you sure?". Each view has one page's job. `app.js` broke this rule (three pages' jobs), which is why it was split up and deleted (section 13) |
| **Composite** | build a tree where the parts and the whole are used the same way | The atomic design tree: EntryPanel holds EntryRows, each EntryRow holds an ActionMenu. The page treats an organism the same as a molecule: props in, events out |
| **Decorator** | wrap something to add behaviour without changing it | ConfirmModal wraps AppModal and adds confirm / cancel. StatCard wraps RangeSlider and adds the points cap. `v-tooltip` adds a tooltip to any element without changing it |
| **Composition over inheritance** | build from parts instead of extending a parent class | SkillCard = AppCard + RangeSlider + ActionMenu. Nothing uses `extends`. The planned Character model has one `type` field, not Player and NPC subclasses, because they only differ in one badge |
| **MVVM** (Model-View-ViewModel) | keep the data, the screen, and the code that connects them apart | Model: the catalogs and saved characters (after SFC: `src/data/`, `src/models/`). View: the `<template>`. ViewModel: a component's `data`, `computed` and `methods`. A Vue component does all three in one file; moving the catalogs out is the "break it apart" step |

### Single File Components: pros and cons

| Pros | Cons |
|---|---|
| One file per component: template, script and style together | Needs Node and a build step (Vite); the browser can't open a `.vue` file |
| `<style scoped>` keeps a component's CSS from leaking into others | One more tool to learn and set up |
| The template is compiled ahead of time, so the in-DOM rules (section 7) no longer apply | Errors can come from the build, not only the browser |
| Real `import` of npm packages (`import { Modal } from 'bootstrap'`), so no globals | The project must be run with `npm run dev`, not opened directly |

---

## 15. Data, helpers and the Character model

> **Updated in 4.0.** This section is how it was in 3.0 - SFC. Since then:
> `builders.js` and `labels.js` are gone (their jobs moved into the models),
> `notOwned` and `deepCopy` left `lists.js`, `storage.js` is commented out,
> `seed.js` builds a `Roster`, and the one Character class became
> Character + Player + Npc. Section 17 has the current picture.

The project is now a Vite app (`npm create vue@latest`, then `npm install`,
then `npm run dev`). Before any component moved, everything in `app.js` that
was **not page code** moved out into plain `.js` modules. `app.js` went from
**2,520 to 1,447 lines**, and every step was checked against the old code
(the same 14 sample characters, field for field).

### Where things live now

(Out of date since the final project: the Fantasy lists are one file now,
`data/packs/fantasy.js`, and the formulas are on Character. See §19,
Starter packs.)

```
src/
├── data/        the world: what exists. Never changed while the app runs
│   ├── character.js   startingStats, npcTypes, levelRange, stat point rules
│   ├── skills.js      skillCatalog, skillRange
│   ├── abilities.js   abilityCatalog
│   ├── spells.js      spellCatalog, startingSpellSchools
│   ├── effects.js     effectCatalog
│   ├── feats.js       featCatalog, featKinds, featSources, featsPerLevel
│   ├── items.js       itemCatalog, itemSlots, startingGearSlots, itemQtyRange
│   ├── forges.js      the home page's design area cards
│   └── samples.js     sampleRoster (the 14 sample specs)
├── helpers/     small tools with no "this": arguments in, answer out
│   ├── lists.js       findById, removeFrom, notOwned, deepCopy
│   ├── formulas.js    maxHpFor / MpFor / SpFor, vitalFormulas, spellsKnownFor, featsEarnedFor, statPointsFor
│   ├── builders.js    makeCategory, makeSkill, makeFeat, makeSpell, makeItem, makeEffect
│   ├── storage.js     everything that touches localStorage
│   ├── seed.js        buildSampleCharacter, seedRoster
│   ├── menus.js       addMenu
│   └── labels.js      spellLevelLabel, spellCostLabel, itemSlotLabel
└── models/
    └── Character.js   a saved character, as a class
```

**The sorting test.** World data (the same for everyone, never edited) goes in
`data/`. One page's working state or wording (`vitals`, the modal texts, the
roster's filters) stays with that page's view. Data only one component uses
stays in that component (rule 7). Splitting everything into files would be a
smell too (Shotgun Surgery: one change, five files).

### Named exports vs default exports

```js
// named: many per file, marked where they are made. Braces on import, exact names
export const skillCatalog = [ ... ];
export const skillRange = { min: 1, max: 100 };
import { skillCatalog, skillRange } from '@/data/skills.js';

// default: one main thing per file. No braces, any name
export default class Character { ... }
import Character from '@/models/Character.js';
```
Data and helper files hold many things, so they use named exports. A
component or a model is one thing, so it uses a default export. A misspelled
name in the braces stops Vite with an error naming the missing export, rather
than quietly giving `undefined`. **`@/` means `src/`** (set up in
`vite.config.js`), so the path is the same from any folder.

**A module runs once.** Every file that imports `startingStats` gets the
*same* array. So a view never edits an imported array; it copies it into its
own `data()` first. That's why the files say `startingStats` and
`startingGearSlots`, and why lists the player fills (`skillCategories`,
`effects`, `feats`, `inventory`) stayed with the page.

### Helpers: functions with no `this`

```js
maxHpFor: function (constitution, level) { ... },   // a method: inside the component, has "this"
export function maxHpFor(constitution, level) { ... } // a helper: on its own, no "this"
```
A helper can't reach into any component's data. Everything comes in as an
argument, so one helper serves the forge, the roster and the samples without
depending on any of them.

**Private by not exporting.** `storage.js` keeps its three key names as plain
`const`s with no `export`. Nothing outside the file can see them, so nothing
outside can mistype them. That's encapsulation, done with a module.

**The spread `...`** copies an object's fields into a new one:
`{ ...stat, value: 16 }` is a new object with all of `stat`'s fields and
`value` set to 16. `stat` itself is not changed.

**Long Method, fixed.** `buildSampleCharacter` was one 120-line method. It's
now six small builders in `seed.js` (stats, skills, feats, spells, items,
gear), plus a short function that puts them together. The builders aren't
exported: they're the file's own working parts.

### The Character model (a class)

The roster had about 12 methods like `characterLevel(character)` that only
dug into the character they were handed (**Feature Envy**). They moved onto
the character itself (**Move Method**):

```js
const thorin = new Character(saved);   // the constructor runs once
thorin.level;                          // a getter: read like a field, like computed
thorin.statValue('strength');          // a method: takes an argument, like methods
```

| In the class | Like Vue's | Example |
|---|---|---|
| `constructor(saved)` | `data()` | copies the saved fields, and fills in anything an older save is missing |
| `get level()` | `computed` | `level`, `isNpc`, `typeLabel`, `tagLabel`, `vitalBars`, `abilities`, `spellbook`, `gear` |
| `statValue(id)` | `methods` | anything that needs an argument |

**Missing fields are fixed once, in the constructor**
(`this.stats = saved.stats || []`), instead of in every method.

**The prototype underneath.** The fields live on each character. The getters
and methods live *once*, on `Character.prototype`, and all characters share
them (`thorin.statValue === lyra.statValue` is `true`). That's also why
`JSON.stringify(thorin)` writes only the fields: Download JSON still saves
plain data.

**The model knows facts, not looks (MVVM).** It gives `isNpc` and the HP
numbers, never `bg-primary` or `text-bg-health`. Colours stay in the view.

**One class, no subclasses (3.0; changed in 4.0).** Players and NPCs differed
in one field (`type`), so there was no Player/NPC inheritance. In 4.0 they
differ in fields and in answers, so they became subclasses (section 17).

### Questions I might be asked

**"Why is the data in separate files?"** It's the world's reference data, the
MVVM Model, not one page's working state. It made `app.js` a Large Class
doing three pages' jobs. Now each file holds one area (skills, spells,
items...), and any page can import just what it needs.

**"Why named exports here but default exports for components?"** A data file
has several things in it. A component or a class is one thing.

**"Why a class, when Vue components already have computed?"** The roster
needs these answers for *saved* characters, many at once, and not inside one
component. A class puts the logic with the data it's about, and each
character answers for itself.

---

## 16. Single File Components, Vite and the router

### How the project was made a Vue CLI project

The teacher's steps: `npm create vue@latest`, `npm install`, `npm run dev`.

1. The old CDN version was copied to `legacy/` (ignored by git) to keep it
   running for side-by-side checks. It was deleted before turning in.
2. `npm create vue@latest forge-scaffold` ran in a folder **outside** the
   repo, with Router picked, TypeScript off and the example code skipped. In a
   folder that already has files, the CLI offers to delete them all, so it
   never ran in the project. It's a one-off download, **not a global install**.
3. `vite.config.js`, `jsconfig.json`, `src/main.js`, `src/App.vue` and
   `src/router/` came in from the scaffold. `package.json` was merged: it
   became `"type": "module"`, got the `dev` / `build` / `preview` scripts,
   and lost the old `sass` watcher (Vite compiles SCSS itself).
4. `git mv` moved the files that carried over (`forge.scss` → `src/sass/app.scss`,
   the anvil image → `public/images/`, each component → its `.vue` file), so
   their history follows them.

| Command | What it does |
|---|---|
| `npm install` | reads `package.json` and downloads everything into `node_modules/` |
| `npm run dev` | runs the app at `http://localhost:5173`; every save reloads the page |
| `npm run build` | makes the finished site in `dist/` |

**Why `node_modules` and `dist` aren't turned in:** both can be made again
from `package.json` (and `package-lock.json`, which pins the exact versions).

### main.js, line by line

```js
import './sass/app.scss';                          // 1. styles first
import 'bootstrap-icons/font/bootstrap-icons.css';
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import 'bootstrap';                                // 2. Bootstrap's JS, once
const app = createApp(App);
app.use(router);                                   // 3. plug in the router
app.mount('#app');                                 // 4. draw it into index.html
```

1. **Styles first,** so every component's scoped CSS lands after Bootstrap's
   and builds on it. The other way round, Bootstrap would win any tie.
2. **`import 'bootstrap'`** turns on the `data-bs-` attributes the dropdowns
   and accordions use. It's the *same* copy that AppModal and the tooltip
   import parts from, so there is one Modal object per modal. The teacher's
   "global" option (`'bootstrap/dist/js/bootstrap'`) would load a second copy,
   and the modal's ✕ would stop working.
3. **`app.use(router)`** also registers `<RouterView>` and `<RouterLink>` for
   every component.

### The router (`src/router/index.js`)

```js
routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/forge', name: 'forge', component: ForgeView },
    { path: '/roster', name: 'roster', component: RosterView },
    { path: '/gallery', name: 'gallery', component: GalleryView },
    { path: '/:pathMatch(.*)*', redirect: '/' },   // anything else goes home
],
```
- **`path`** is what the address bar shows. **`name`** is what the code uses
  (`{ name: 'forge' }`), so a path can change without touching any link.
- **`<RouterLink :to="...">`** draws a normal `<a>`, but changing page doesn't
  reload the app.
- **`this.$route`** is where you are now (`this.$route.query.id` reads `?id=3`).
  **`this.$router`** moves you (`push`, `replace`).
- **Route guards** are Options API hooks a view can have:
  `beforeRouteLeave(to)` (leaving this page) and `beforeRouteUpdate(to)`
  (same page, new address). Returning `false` cancels the move (walkthrough E).

### What moved where (the big picture)

| 3.0 (CDN, three pages) | 3.0 - SFC |
|---|---|
| `index.html`, `creation-character.html`, `view-characters.html` | `HomeView`, `ForgeView`, `RosterView` (+ `GalleryView`), one `index.html` |
| `scripts/app.js`, 2,520 lines | data → `src/data/`, tools → `src/helpers/`, the roster's methods → `Character`, each page's code → its view; then deleted |
| `scripts/components/*.js` with `template:` strings | `src/components/{atoms,molecules,organisms}/*.vue` |
| `scss/forge.scss` → `css/forge.css` (watcher) | `src/sass/app.scss` + `_tools.scss` + each component's `<style scoped>`, compiled by Vite |
| Bootstrap from a CDN `<script>` (a global) | Bootstrap from npm, imported by the files that use it |
| Live Server | `npm run dev` |

---

## 17. Models and collections (4.0)

The assignment: build classes for the main kinds of data, use inheritance or
composition to cut repeated code, move list code (add, remove, sort, search)
out of the components and into **collections**, and turn off local storage.

### The classes at a glance

```
ENTRIES (things a character copies out of a catalog)
Entry            id, name, description        ← written once, shared by all five
 ├─ Skill        + min, max, value             · abilities
 ├─ Spell        + level, cost                 · levelLabel, costLabel
 ├─ Item         + slot, qty                   · slotLabel, takeOne(), returnOne()
 ├─ Feat         + kind, source                · isEarned
 └─ Effect       + kind, duration              · isBuff
Stat             id, label, min, max, value    · spent     (not an Entry: no name, no catalog)

COLLECTIONS (lists that manage themselves)
Collection       add, remove, contains, find, count, items, filter, missingFrom
 ├─ EntryGroup   + id, name     a skill category (of Skills) or a spell school (of Spells)
 ├─ FeatList     + earnedCount, addFeat(entry, earnedSlots)
 ├─ Inventory    + gearSlots, gear, equip, equippableIn, wornCount, remove (unequips first)
 └─ Roster       + save (hands out ids), search (filters + sort)

CHARACTERS
Character        stats, vitals, and HAS: skillCategories, effects, feats,
 │               spellSchools, inventory · every rule (maxHp, statPointsLeft,
 │               toggleSpell, abilityBlockers...) · clone(), convertTo()
 ├─ Player       + userId    · tagLabel = the User ID · isComplete needs a User ID
 └─ Npc          + npcType   · tagLabel = "Beast"     · isComplete needs a creature type
```

### Reading a class (the syntax)

```js
export default class Player extends Character {   // extends: a Player IS a Character, plus more
    static type = 'player';                        // static: belongs to the class, not each object
                                                   //   Player.type → 'player'
    constructor(saved = {}) {                      // runs once per "new Player(...)"
        super(saved);                              // run Character's constructor first
        this.userId = saved.userId || '';          // then add what only a Player has
    }

    get isComplete() {                             // a getter: read like a field, worked out fresh
        return super.isComplete && this.userId.trim() !== '';
    }                                              // super.isComplete = Character's own check
}
```
- **`extends`** gives Player everything Character has (fields, getters,
  methods). Player only writes what is different.
- **`super(...)`** in a constructor runs the parent's constructor. It has to
  come before `this` is used.
- **`super.isComplete`** calls the parent's version of something the child
  replaces, so the child adds to it instead of copying it (**overriding**).
- **`static`** is for things that are the same for every object of the class:
  `Player.type`, `Roster.sorts`. The teacher's `Book.type` is the same idea.
- **`this.constructor`** is the class an object was made from. Character's
  `get type()` reads `this.constructor.type`, so it works for both subclasses
  without each one writing it again.
- **`??`** ("if missing"): `source.value ?? skillRange.min` uses the saved value,
  or the minimum if there isn't one. Unlike `||`, it keeps a real `0`
  (a level-0 spell, character id 0).

### Inheritance vs composition: where each one is used

| | Means | In The Forge |
|---|---|---|
| **Inheritance** ("is a") | A Skill *is an* Entry | Entry → Skill, Spell, Item, Feat, Effect · Collection → EntryGroup, FeatList, Inventory, Roster · Character → Player, Npc |
| **Composition** ("has a") | A Character *has an* Inventory | A Character has its collections · a Collection has its array (`_arr`), like the teacher's PublicationCollection |
| **Decorators** | Wrapping an object to add behaviour | Not used. Nothing needed wrapping while the app runs, and Vue already wraps every object for reactivity. Assessed and left out (the assignment allows that) |

**The test for a subclass:** do the two have different fields or methods?
Player and Npc do (User ID vs creature type, different `tagLabel`), so they're
subclasses. A skill category and a spell school don't (both are a name and a
list), so they share one class, `EntryGroup`.

### What a collection does for a view

```js
// 3.0: the list code was written in the view, again for every list
this.effects.push(makeEffect(catalogEffect));
removeFrom(this.effects, effect);
notOwned(effectCatalog, this.effects);

// 4.0: the list looks after itself
this.effects.add(new Effect(catalogEffect));
this.effects.remove(effect);
this.effects.missingFrom(effectCatalog);
```
- **`items`** hands out a *copy* of the list (`[...this._arr]`), for `v-for` and
  for props. Nothing outside can push into the real list behind the
  collection's back. The entries in the copy are the real ones, so
  `v-model="skill.value"` still edits the skill.
- **`count`** replaces `.length`, **`find(id)`** replaces `findById(list, id)`.
- **`toJSON()`** is what `JSON.stringify` writes for a collection: just the
  entries. Without it a saved list would come out as `{ "_arr": [...] }`.
- **`_arr`** has an underscore to say "don't touch from outside". Not a real
  `#private` field, because those break inside Vue's Proxy.

### Copying a character (`clone` and `convertTo`)

The teacher's hint is `Object.assign(new Book(), oldBook)`. It makes a real
Book, but copies only **one level**: a character's lists would still be the
*same* lists in both copies. So:

```js
clone() {
    return this.convertTo(this.constructor);           // same class as this one
}
convertTo(CharacterClass) {
    return new CharacterClass(JSON.parse(JSON.stringify(this)));
}
```
1. `JSON.stringify(this)` writes the character as plain text (through each
   `toJSON`).
2. `JSON.parse` turns it back into plain objects: no classes, nothing shared.
3. `new CharacterClass(...)` rebuilds it, and **each constructor rebuilds its
   own parts** as models (Stats, Skills, an Inventory...).

That's why every constructor accepts saved data *or* a catalog entry: there is
only one way to build anything. `convertTo(Npc)` is the forge's Player / NPC
radio: everything shared comes across, and the User ID is left behind.

### Where the roster lives now (storage off)

> **Replaced in Lesson 12:** characters are saved in Firestore inside their
> World now. See "Characters inside a World" in section 19. This is how 4.0
> worked.

```
App.vue   data: roster = buildSampleRoster()      ← owns it
          provide: roster, saveToRoster, deleteFromRoster
             │
     ┌───────┴────────┐
ForgeView          RosterView
inject: roster,    inject: roster,
  saveToRoster       deleteFromRoster
```
- **`provide` / `inject`** hands something from a component to any component
  below it, without a prop on every level. App can't put props on the pages,
  because the router draws them, so this is the way through.
- **The owner still makes every change.** The pages read the roster, but
  saving and deleting go through App's own methods. The same idea as props
  down, events up.
- **Storage is commented out** (`helpers/storage.js`), as the teacher said:
  left in, it would load the old plain data instead of the models. It comes
  back with factories. Until then a reload starts over with the 14 samples.

### What moved where

| Was (3.0 - SFC) | Now (4.0) |
|---|---|
| 12 loose keys in ForgeView's `data()` (`vitals`, `stats`, `feats`...) | one `character: new Player()` |
| ~40 forge methods (`statPointsLeft`, `addFeat`, `equipItem`, `abilityBlockers`...) | methods and getters on Character, Inventory, FeatList |
| `collectCharacter`, `applyCharacter`, `blankCharacter` | `clone()`, `new Player()` |
| `helpers/builders.js` (`makeSkill`...) | `new Skill(...)` and the other constructors |
| `helpers/labels.js` | `spell.levelLabel`, `spell.costLabel`, `item.slotLabel` |
| `notOwned` / `deepCopy` in `lists.js` | `Collection.missingFrom` / `Character.clone` |
| RosterView's 40-line filter + sort | `roster.search({ type, creature, field, term, exclude, sort })` |
| `takeNextId` in storage | `Roster.save` |
| `seedRoster` writing to storage once | `buildSampleRoster()` every start |
| `isNpc ? ... : ...` | Player and Npc each answer (`tagLabel`, `isComplete`) |

### Code smells fixed in 4.0

| Smell | Where it was | Refactoring |
|---|---|---|
| Large Class | ForgeView: 1,304 lines, the character's state and every rule | Move Method into the models (now 920 lines) |
| Feature Envy | Forge methods digging into `this.inventory` and `this.gearSlots` | Move Method → Inventory |
| Data Clumps | The 12 loose keys always saved and loaded together | Introduce Object → Character |
| Switch Statements | `isNpc ? ... : ...` | Replace Conditional with Polymorphism → Player / Npc |
| Duplicate Code | push / splice / notOwned for every list; id, name, description in every builder | Extract Superclass → Collection, Entry |
| Primitive Obsession | `'player'` / `'npc'` typed across files | `static type` on the classes |

### Questions I might be asked

**"Why classes instead of plain objects?"** The rules belong with the data
they're about. A plain object can't tell you its own `maxHp`; a Character can.
The forge used to work everything out *for* the character; now it asks.

**"Why are Player and Npc subclasses, when last time you said one class was
better?"** Last time they differed in one field. Now each answers questions
differently (`tagLabel`, `isComplete`) and has its own field. When two types
behave differently, subclasses beat if-statements.

**"Why didn't you use `Object.assign` like the hint?"** It copies one level.
A character has lists inside lists, so the copy would share them with the
original. The JSON round trip copies everything, and the constructors rebuild
the models.

**"Why didn't you use decorators?"** I looked for a place where an object
needed extra behaviour added while the app runs and didn't find one.
Inheritance and composition covered the repeated code. Adding one just to tick
the box would be over-engineering.

**"Where does the roster live with storage off?"** In App.vue, the one
component that never goes away. It's shared with `provide` / `inject`, and
only App changes it.

**"What's the difference between Collection and Roster?"** Collection is
any list (add, remove, find). Roster is a Collection that also knows the
roster's rules: handing out ids, replacing an edited character, search and sort.
---

## 18. Firebase setup

**What's there now:** The Forge connects to its own Firebase project
(`the-forge-94c70`), which has a Firestore database and email + password
login. Users, Worlds, join requests, and each World's Library are saved
there (section 19), and the site itself is hosted there (see "Putting it
online" below). Characters come next (B-71).

### The one file: `src/firebase/index.js`

It builds the connection once and hands out two things:

| Export | What it is | Who will use it |
|---|---|---|
| `db` | The Firestore database | The `*Collection.js` classes (UserCollection, WorldCollection...) |
| `auth` | Firebase login | Login, Sign Up, log out, and App.vue watching who is logged in |

Every other file imports from here (`import { db } from '@/firebase/index.js'`),
so the app never connects twice. It's the same place the teacher's
count-it demo keeps it.

### Where the settings live: `.env.local`

The six settings Firebase gives you (apiKey, projectId...) are in a file
called `.env.local` in the project folder, next to `package.json`.

- **Git ignores it.** `.gitignore` has `*.local`, so it never goes to GitHub.
- **`.env.example` is committed.** It lists the same six names with no
  values, so anyone (or another computer of mine) knows what to fill in.
- **The names start with `VITE_`** because Vite only hands those to the page.
  The code reads one with `import.meta.env.VITE_FIREBASE_API_KEY`.
- **Vite reads the file when `npm run dev` starts.** Change it, and you have
  to restart the dev server.

### "Isn't the apiKey a password?"

No. Google's own docs say a Firebase web key doesn't need to be kept secret.
It's built into the site anyway, so anyone could find it in their browser.
It only says *which* project to talk to. What stops a stranger is the
**Firestore rules**: the database decides who can read and write what.
Keeping the settings out of the repo is about tidiness (and keeping GitHub's
key scanner quiet), not safety.

### The console choices, and why

| Choice | Why |
|---|---|
| Google Analytics off | Not needed, and it would add more code |
| Email/Password login | It's what the proposal and wireframes show. Google login was added later, before peer testing (see Log in with Google, below) |
| Firestore **Standard** edition | The normal one. Enterprise is for something else |
| Location **nam5 (United States)** | Close to us. It can never be changed |
| **Production mode** (all locked) | Safer than test mode, which lets anyone write for 30 days. The real rules come in B-65 |

### How I proved it worked

A test document (`test/hello` with a `message` field) and a temporary rule
that let anyone read just that one document. App.vue read it with
`getDoc(doc(db, 'test', 'hello'))` and printed the message in the console.
`doc()` is the *address* (collection, then document id), and `getDoc()` goes
and gets it. It returns a Promise, because the answer comes over the
internet. After it worked, the test code, the test document and the rule were
all removed, and the rules went back to locked.

### Users: `models/User.js` and `firebase/UserCollection.js`

A user is saved at `users/{uid}`. The `uid` is the ID Firebase Auth gives an
account when it signs up, and it doubles as the document's id, so a user's
document is always found straight away, with no search.

| File | Job |
|---|---|
| `User.js` | What a user is: `id`, `displayName`, `email`, `createdAt`. `toFirestore()` gives the plain data to save (no `id`: the document's id holds it). `static fromFirestore()` builds a User back, and turns Firestore's Timestamp into a normal Date |
| `UserCollection.js` | Every Firestore call for `users/`: `getUser(uid)` and `setUser(user)`. The pages ask this class and never call Firestore themselves (the teacher's Collection-class pattern) |

`getUser` reads with `.withConverter(User)`, which tells Firestore to hand
back a User built by `User.fromFirestore` instead of plain data. `async` /
`await` is the same as `.then()`, written top to bottom.

**The rule:**

```
match /users/{uid} {
  allow read, write: if request.auth != null && request.auth.uid == uid;
}
```

`{uid}` matches any user document and holds its id. `request.auth` is who is
asking (`null` when nobody is logged in). So: you have to be logged in, and
it has to be your own document. Anything without an `allow` is refused, so
the rest of the database stays locked. I tested it in the console's Rules
Playground (signed out: denied, own uid: allowed, someone else: denied), and
a real read from the app while signed out came back `permission-denied`.

### Who is logged in: App.vue

App.vue owns who is logged in, the same way it owns the roster: it's the
one component that never goes away. It hands two things down with `provide`:

| Provided | What it is |
|---|---|
| `authUser` | The logged-in User. A blank User (no id) means nobody: `authUser.isSignedIn` |
| `authChecked` | `false` until Firebase has answered, so no page shows too early |

**How it finds out:**

1. `created()` calls `onAuthStateChanged(auth, this.whenAuthChanges)`.
   Firebase calls `whenAuthChanges` once at start-up (with whoever was logged
   in last time, because Firebase remembers the login in the browser), then
   on every log in and log out.
2. Nobody logged in: `authUser` becomes a blank User.
3. Someone logged in: `UserCollection.watchUser(uid, ...)` watches their
   user document with `onSnapshot`, which calls back right away and again
   every time the document changes. Until the document exists (the moment
   right after sign up), the User is built from what Firebase Auth knows.
4. Before watching someone new, it stops watching the last person, with the
   function `watchUser` handed back (`stopWatchingUser`).

**Why `computed()` in `provide`:** `provide` runs once. `authUser` is
*replaced* on every log in and log out, so handing it down as it is would
give every page the blank User from start-up forever.
`computed(() => this.authUser)` hands down a live link to whatever it is
now. The roster is only ever changed, never replaced, so it goes down as it is.

**Three things fixed from the count-it demo:** its loading check could never be
true (ours flips `authChecked`). It never stopped watching the old user (ours
does). And it created the user document in App.vue (ours does it in Sign Up).

### Sign Up: who does what

| File | Kind | Job |
|---|---|---|
| `firebase/Auth.js` | Firebase class | Every login call to Firebase (`signUp` now, `logIn` and `logOut` next). Turns Firebase's error codes into words with `Auth.MESSAGES`, keyed by code like `Feat.KINDS` |
| `organisms/SignupForm.vue` | Organism | The four boxes and the checks it can do alone (all filled in, passwords match). Emits `sign-up` with `{ displayName, email, password }`. Never talks to Firebase |
| `views/SignupView.vue` | Page | Catches `sign-up`, calls `Auth.signUp`, then goes Home or passes `errorMessage` back down to the form |

**Why `Auth.js` and not UserCollection:** UserCollection is the `users/`
*database* collection. Making an account is Firebase *Authentication*, a
different service, so it gets its own class. The pages never call Firebase.

**What signing up does, in order:**

1. `createUserWithEmailAndPassword` makes the account. Firebase logs the
   person in straight away, so App.vue's `whenAuthChanges` runs and starts
   watching `users/{uid}`. The document isn't there yet, so for a moment the
   User has no name.
2. `UserCollection.setUser` saves `users/{uid}`. The rule allows it because
   it's their own document.
3. `watchUser` sees the new document and App.vue fills in the name by itself.

**Syntax:** `@submit.prevent` runs `send` instead of the browser's old
reload-the-page submit (Enter works too). The emit is `sign-up`, not
`submit`, so it can't be mixed up with the browser's own event. `.finally()`
runs after `.then` or `.catch`, so the button always comes back.
`autocomplete="new-password"` lets the browser offer to make up and save a
password.

**A red line in the console is normal on a failed sign up:**
`400 ... accounts:signUp` is Firebase saying no (a short password, an email
already used). The browser logs every refused request, even when the page
handles it. The `.catch` turns it into the alert.

### Log in, log out, and the route guard

**Log in** is the same pattern as Sign Up: `LoginForm` emits `log-in`,
`LoginView` calls `Auth.logIn`, and App.vue hears about it on its own through
`onAuthStateChanged`. A wrong password and an unknown email get the same
message ("The email or password is wrong."). Firebase won't say which, on
purpose, so a stranger can't find out which emails have accounts.

**The navbar** gets `authUser` and `logOut` from App.vue by `inject`.
`visibleLinks` hides Forge and Roster when nobody is logged in
(`signedInOnly` on those links). `UserMenu` (a molecule) shows Log In / Sign Up
when signed out, and the person's name ▾ → Log out when signed in. It emits
`log-out` and never logs anyone out itself. It reuses ActionMenu with a new
`navbar` look, plus `data-bs-theme="light"` so the menu is light on the dark
bar. That attribute isn't a prop, so Vue puts it on ActionMenu's outer
`<div>` (*fallthrough*).

**Logging out** is App.vue's `logOut`: it goes Home first, then calls
`Auth.logOut()`. If the move is *aborted* (the forge's "Leave Character
Design?" answered No), nobody is logged out, so unsaved work isn't lost by
surprise. If you're already Home, that's a *duplicated* move, not an aborted
one, so it still logs out. `isNavigationFailure(failure, NavigationFailureType.aborted)`
tells the two apart.

**The route guard** (`router/index.js`):

| Route `meta` | Pages | Logged out | Logged in |
|---|---|---|---|
| `requiresAuth` | Forge, Roster | Sent to Login with `?redirect=` the page they wanted | Let through |
| `guestOnly` | Login, Sign Up | Let through | Sent Home |
| none | Home, Gallery | Let through | Let through |

`router.beforeEach` runs before every page change, including the first one.
It asks `Auth.isSignedIn()`, which waits for `auth.authStateReady()` first,
because on a reload Firebase still has to look up the remembered login. Then
LoginView sends them to `$route.query.redirect`, or Home.

### Log in with Google

Login and Sign Up both have a **Log in with Google** button under the form
(`SignInWithGoogleButton`, an atom, the same name as the teacher's demo). It
looks like Google's own button (white, a grey edge, the coloured G), because
Google asks for that, so it doesn't use the app's purple.

- `firebase/index.js` makes the Google *provider* once, `authProvider`
  (the teacher's name). `prompt: 'select_account'` makes Google ask which
  account every time, so a shared computer doesn't log you in as the last
  person.
- `Auth.logInWithGoogle()` opens Google's pop-up (`signInWithPopup`). Then
  it looks for the person's `users/{uid}` document. If there is one, that's
  a normal log in. If not, it's a new account: it makes the document with
  the name on the Google account, and joins Test World.
- **One place for new accounts.** Making the user document and joining
  Test World used to be split between `Auth.signUp` and SignupView. Now
  both ways of making an account call `Auth.setUpNewAccount(user)`, so a
  Google account and an email account start out the same.
- **Both ways in end the same.** LoginView's `logIn` and `logInWithGoogle`
  each hand a promise of the new id to `goIn`, which waits for App.vue
  (`untilAppKnows`), then goes to the page they wanted. The busy flag and
  the error message are written once.
- Closing the Google window, or a browser that blocks pop-ups, gets a
  message in words (`Auth.MESSAGES`), not Firebase's code.
- **Turned on in the Firebase console:** Authentication → Sign-in method →
  Google. `localhost` and the live site are already on its list of allowed
  addresses.
- **Same email, two ways.** Firebase keeps one account per email. If
  someone made an account with a Gmail address and a password, then uses
  Google with the same address, Google wins: it's the same account (same
  uid, same Worlds), but the password may stop working, because Firebase
  trusts Google more than an email it never checked.

**The guard is the page-level lock, not the real one.** It decides which page
people see. What they can read and write is decided by the Firestore rules,
which can't be got around from the browser.

### Setting up on a new computer

1. `npm install` (Firebase comes with it, from `package.json`).
2. Copy `.env.example` to `.env.local`.
3. Fill in the six values from the Firebase console: ⚙ Project settings →
   General → Your apps → TheForgeApp → **Config**.
4. `npm run dev`.

### Putting it online: `npm run deploy`

The Forge is live at **https://the-forge-94c70.web.app**, on Firebase
Hosting. It follows the teacher's "Deploying Vue Applications" demo:

- **`vite.config.js` → `base: '/'`** says where the site lives on its web
  address. Firebase serves it from the root, so `'/'` (Vite's default,
  written out so it's easy to find). A site in a folder, like
  `github.io/TheForgeApp/`, would need that folder here.
- **`.firebaserc`** names the Firebase project, and **`firebase.json`** says
  what to send: the website from `dist/`, plus the database rules
  (`firestore.rules`) and the index (`firestore.indexes.json`).
- **The rewrite** in `firebase.json` (`"**"` → `/index.html`) is why typing
  in or reloading an address like `/worlds/abc/library` works. No file by
  that name exists, so Firebase sends `index.html` and Vue Router picks
  the page. Without it, every page but Home would 404 on a reload.
- **The header** in `firebase.json` (`Cache-Control: no-cache`) makes a
  browser ask Firebase "is this still the newest?" every time it opens a
  page. Without it, Firebase let browsers keep a page for an hour, so
  after a deploy anyone who had visited in that hour still got the old
  page (I hit this with the Google button: there on localhost, missing on
  the live site until a hard refresh, Ctrl+Shift+R). If nothing changed,
  Firebase answers "yes, still the newest" and the browser uses what it
  already has, so it isn't slower.
- **`package.json` → `"deploy": "npm run build && firebase deploy"`**.
  `npm run build` makes the finished site in `dist/`, and `&&` means
  `firebase deploy` only runs if the build worked, so a broken build never
  goes live. Inside a script, npm finds `firebase` in the project's own
  `node_modules`, so no `npx`. (package.json can't hold comments, so the
  note lives here.)

To redeploy, run `npm run deploy` again. Things to know:

- It sends what's on the disk, not what's committed, including the rules.
  Deploy when the app works on localhost.
- It never touches the data in Firestore.
- A bad deploy can be undone: console → Hosting → Release history →
  ⋮ → Roll back.
- Build on a computer that has `.env.local`: the build bakes its values in.
- If it ever asks to delete an index, answer No.

---

## 19. Worlds (final project)

The final project adds accounts and **Worlds**. This part was built on the
`worlds` branch on the laptop while the login work (Firebase, Sign Up, Log
In) was on the home computer, so nothing here touches Firebase or the login
files. The two meet at the merge.

### The World model

```
World        id, name, description, genre, terms, ownerId, memberIds
             · roleFor(uid) → 'creator' | 'player' | null
             · isCreator(uid), isMember(uid), memberCount
             · addMember(uid), removeMember(uid)
             · term(key)          this World's word for spells, items, ...
             · applyGenre(genre)  the new genre's words, renames kept
             · toData() / World.fromData(id, data)   to and from Firestore
genres.js    fantasy, cyberpunk, custom → each one's words for the six terms
```

- **Roles belong to the World, not the account.** `ownerId` is the Creator.
  `memberIds` is the Players only. "What am I here?" is a question for the
  World: `world.roleFor(uid)`. The same person can be Creator on one card
  and Player on the next.
- **Two lists, two simple queries.** The Creator isn't in `memberIds`, so My
  Worlds is just `ownerId == uid` plus `memberIds contains uid`.
- **`term(key)` never comes back blank.** A box left empty falls back to the
  app's own word.
- **`applyGenre` keeps renames.** A term still using the old genre's word
  takes the new one, and a renamed term stays. The first plan was a "replace
  them all?" pop-up, but cancelling it left ChoiceGroup showing the wrong
  pick, and keeping the renames is kinder anyway.
- **No Vue, no Firebase.** Firestore can't save a class, so `toData()` hands
  it plain data and `fromData()` builds the World again. It's the same idea
  as the Character's clone.

### The Worlds components (11 new, 29 in all)

| Component | Level | Props | Emits | Built on / reuses |
|---|---|---|---|---|
| RoleBadge ✅ | atom | `role` (with a `validator`) | | |
| GenreBadge ✅ | atom | `genre` | | `genres.js` for the name, SCSS `@each` for the colours |
| SkeletonCard ✅ | atom | `lines` | | Bootstrap placeholders, `placeholder-glow` |
| TermEditor ✅ | molecule | `id`, `label`, `modelValue` | `update:modelValue` | component `v-model`, like ChoiceGroup |
| WorldCard ✅ | molecule | `world`, `role`, `ownerName`, `requestCount` · slot `action` (Open World is the fallback) | `open` (the World's id) | AppCard, GenreBadge, RoleBadge |
| JoinRequestRow ✅ | molecule | `name` | `approve`, `decline` | |
| MemberList ✅ | organism | `members`, `requests`, `showRequests`, `limit` | `approve`, `decline` (with the request) | AppCard, RoleBadge, JoinRequestRow |
| WorldForm ✅ | organism | `world` | `save` (the edited copy), `cancel`, `delete` | ChoiceGroup, TermEditor ×6, ConfirmModal |
| SkeletonRow ✅ | atom | `columns` | | Bootstrap placeholders, like SkeletonCard |
| LibraryTable ✅ | organism | `entries`, `kind`, `creator`, `loading`, `emptyText` | `toggle-hidden`, `edit`, `duplicate`, `remove` (each with the entry) | SkeletonRow, ToggleButton, ActionMenu |
| EntryForm ✅ | organism | `entry`, `noun`, `costTerm` | `save` (the edited copy), `cancel`, `delete` | SpellCard (preview), AppCard, ConfirmModal |

- **WorldForm edits a copy** (`draft: new World(this.world)`). Cancel leaves
  the real World alone, and Save hands the copy up. It's the same rule the
  forge follows with a character.
- **WorldCard emits `open` instead of linking.** The page decides where Open
  goes, the same split as ActionMenu's `action`.
- **MemberList sorts a copy.** `sort()` changes the array it runs on, and
  `members` is the page's prop (rule 1), so it sorts `[...this.members]`.
- **SkeletonCard is `aria-hidden`.** The list it sits in gets
  `aria-busy="true"` while loading instead.

### WorldsApi: the one place Worlds come from

```
a page ──▶ WorldsApi.getWorld(id) ──today────────▶ data/sampleWorlds.js
                                   └─after merge──▶ Firestore
```

| Method | Gives back |
|---|---|
| `worldsCreatedBy(uid)` / `worldsPlayedBy(uid)` | Worlds (the two My Worlds lists) |
| `getWorld(id)` | a World, or `null` |
| `saveWorld(world)` | the id it was saved under (a new World gets one) |
| `deleteWorld(id)` | nothing; its join requests go too |
| `pendingRequests(worldId)` | `[{ uid, status, sentAt }]`, oldest first |
| `approveRequest(worldId, uid)` / `declineRequest(worldId, uid)` | nothing |
| `worldsToFind(uid)` | every World this user didn't make (Find a World) |
| `worldsRequestedBy(uid)` | the Worlds this user is waiting to join |
| `sendRequest(worldId, uid)` / `cancelRequest(worldId, uid)` | nothing |
| `displayNames(uids)` | `{ uid: displayName }` |

- **Pages only call WorldsApi.** At the merge, each method's body becomes a
  Firestore call. The names, arguments, and results stay the same, so no
  page changes.
- **Every method is `async` and waits 600 ms**, so the pages are built to
  wait, and the skeleton loaders show, before Firebase is even plugged in.
- **Reads hand back copies.** A page can change the World it got, and nothing
  is saved until `saveWorld`. A stand-in has to keep the rules the real
  database keeps, or the pages work here and break at the merge.
- **`approveRequest` uses `World.addMember`,** so the model's rule (the
  Creator is never added as a Player) holds in the data layer too.
- **`static` methods:** there is one database, so there is nothing to keep
  per object. Call them on the class: `WorldsApi.getWorld(id)`.
- **`currentUserId()`** (`helpers/currentUser.js`) stands in for the
  signed-in user until the merge. It already returns the real account's id.
- **The sample users are shaped like Firestore's `users` documents**
  (`displayName`, `email`, `createdAt`, keyed by user id). The real account
  owns the sample Worlds, and the seed roster's User IDs (`hagrid`,
  `unborn`...) are fake users with `seed-` ids. None of them is ever written
  to Firebase.
- **The live rules only let a person read their own `users` document.** The
  member list needs other people's names, so the rule has to open reads to
  signed-in users before the merge works (B-65).

### Reading the async code

```js
static async getWorld(id) {          // async: this function hands back a Promise
    await wait();                    // await: pause here until the wait is over
    const data = findWorldData(id);
    return data === undefined ? null : World.fromData(data.id, data);
}

// On a page:
const world = await WorldsApi.getWorld('ashen-realms');   // a World, not a Promise
```
- **`async` / `await`** let code that waits read top to bottom. Without them
  it would be `.then(...)` callbacks.
- **`Promise.all([...])`** starts several calls at once and waits for all of
  them, instead of one after the other.
- **`structuredClone`** makes a deep copy (lists inside lists too), so the
  sample file never changes while the app runs.

### The Worlds pages and routes

| Address | Name | Page | Who |
|---|---|---|---|
| `/worlds` | `worlds` | MyWorldsView | signed in |
| `/worlds/new` | `newWorld` | WorldFormView | signed in |
| `/worlds/find` | `findWorld` | FindWorldView | signed in |
| `/worlds/:worldId` | `world` | WorldView | members |
| `/worlds/:worldId/edit` | `editWorld` | WorldFormView | Creator (`meta: { creatorOnly: true }`) |
| `/worlds/:worldId/library?kind=spell` | `library` | LibraryView | members |
| `/worlds/:worldId/library/:kind/new` | `newEntry` | EntryDesignerView | Creator |
| `/worlds/:worldId/library/:kind/:entryId/edit` | `editEntry` | EntryDesignerView | Creator |

There's no navbar link yet (AppNavbar changed at home for login, B-67), so
go to `/worlds` by hand.

```
My Worlds ──Open World──▶ World page ──Edit World (Creator)──▶ Edit World
    │                        │  Approve / Turn down            │ Save ──▶ World page
    ├──New World──▶ New World ──Create──▶ World page           └ Delete ──▶ My Worlds
    └──Find a World──▶ Find a World ──Ask to join──▶ "Requested"
                                                     └ shows on My Worlds under
                                                       Requests sent (Cancel request)
```

**`/worlds/find` vs `/worlds/:worldId`:** "find" looks like it could be a
World's id. Vue Router always ranks a fixed word above a `:param`, so
`/worlds/find` goes to Find a World. It's listed first anyway, so that's
obvious when reading the file.

### Find a World and join requests (B-66)

```
Player: Find a World ── Ask to join ──▶ WorldsApi.sendRequest ──▶ request: pending
                                                                     │
Creator: World page ── Approve ──▶ approveRequest ── addMember ──▶ Player sees it
                    └─ Turn down ─▶ declineRequest ── removed ──▶ can ask again
Player: My Worlds ── Cancel request ──▶ cancelRequest ── removed
```

- **The button says where you stand.** `standing(world)` gives `'member'`
  (You're in · Open), `'requested'` (Requested, disabled), or `'open'` (Ask to
  join). While a request is being sent the button says "Asking…" and is
  disabled, so it can't go twice.
- **WorldCard got an `action` slot.** Open World is now the slot's fallback
  content, so My Worlds didn't change, while Find a World and Requests sent
  put their own buttons there. That's one card instead of three copies.
- **One request per person.** `sendRequest` does nothing for a member, the
  Creator, or someone already waiting. In Firestore the request's id will be
  the asker's uid, so the database can't hold two either.
- **Turn down and Cancel both remove the request** (one `removeRequest`
  helper), but they stay two methods. Different people do them (the Creator
  vs the asker), and the Firestore rules need to tell them apart.
- **Search and genre are computed.** `shownWorlds` filters the loaded list,
  so typing never calls WorldsApi again. The search matches the World's name
  or its Creator's name; the genre buttons reuse ChoiceGroup.
- **Firestore later:** `worldsRequestedBy` becomes one *collection group*
  query across every World's `requests` for `uid == me`.

Every page follows the same shape:

```js
data:    { loading: true, error: '', ...what it shows }
created: this.load()                    // start loading at once
load:    async; try { await WorldsApi... } catch { error } finally { loading = false }
template: v-if="loading" → SkeletonCard · v-else-if="error" → alert + Try again · v-else → the page
```

- **`props: true` on a route** hands `:worldId` to the page as a prop, so the
  page reads `this.worldId` instead of digging in `$route`.
- **`watch: { worldId }`.** The router **reuses** a page when only the
  `:worldId` changes (`/worlds/iron-coast` → `/worlds/star-drift`, or the
  Back button), so `created()` doesn't run again. Without the watch, the page
  kept showing the old World. Found in the browser check.
- **`:key` on WorldForm.** The form copies its World once, when it's made.
  Going from Edit World straight to New World reused the form and kept the old
  name, so a new key makes a fresh form for each World. Also found in the
  browser check.
- **Optimistic Approve / Turn down.** The page changes at once, then saves.
  If the save fails, `load()` puts it back to what was really saved.
- **`<fieldset :disabled="saving">`** disables every input and button inside
  it, even inside WorldForm, so Save can't be clicked twice.
- **Delete waits for `closed`.** WorldForm sends `delete` only after the
  pop-up has finished closing, so the page can leave without leaving
  Bootstrap's grey backdrop behind. It's the same reason the forge's leave
  pop-up waits.
- **Members only, Creator only, for now.** WorldView says "You are not in
  this World yet" to non-members, and WorldFormView says "Only this World's
  Creator can change it." After the merge, the router check (B-64) and the
  Firestore rules (B-65) do the real blocking. The page messages stay as the
  friendly part.
- **The Library card uses the World's terms.** Star Drift says "psionics,
  cargo".

### The Library and the Entry Designer (B-69, B-70)

```
World page ──Open library──▶ Library (?kind=spell)  ── tabs: Spells · Items · Feats · Skills · Effects
                                │  (named with the World's terms: Programs · Gear · Perks ...)
                                ├─ Creator: Hidden switch · ⋮ Edit / Duplicate / Delete · + New Spell
                                │     └──▶ Entry Designer ──Save / Delete──▶ back to the same tab
                                └─ Player: read-only, hidden entries never sent
```

**Five kinds, one form, one table.** A spell, item, feat, skill, and effect
all have a name, a description, and the hidden switch. What differs is a few
extra fields, so those are written down once, as data:

```js
// data/entryKinds.js
spell: { termKey: 'spells', fields: [
    { id: 'school', label: 'School', type: 'select', options: [...], default: 'abjuration' },
    { id: 'level',  label: 'Level',  type: 'number', min: 0, max: 9, default: 1 },
    { id: 'cost',   label: 'Cost',   type: 'number', min: 0, max: 100, default: 5 },
] },
item: { termKey: 'items', fields: [{ id: 'slot', type: 'select', ... }] },
```
- **EntryForm** loops over `fields` and draws a `<select>`, a number box, or a
  text box for each. **LibraryTable** loops over the same `fields` for its
  columns. Adding a field to a kind is one line in `entryKinds.js`, and both
  pick it up. Five hand-written forms would be five copies of the same form.
- **`LibraryEntry`** (model, no Vue): `id, kind, name, description, hidden,
  details`. `details` holds the kind's extra fields, filled from the
  defaults, then what was saved. It has `detailText(field)` (a select shows
  "Evocation", not `evocation`), `badFields` (numbers out of range, which
  blocks Save), `copy()` (Duplicate), and `toData()` / `fromData()`. It isn't
  `Entry`: an Entry is a character's own copy, and a LibraryEntry is what the
  World offers. B-71 makes the forge copy from these.
- **`LibraryApi`** works like WorldsApi: async, a 600 ms wait, copies out,
  and a Firestore twin in `docs/firebase/`. `entries(worldId, includeHidden)`
  only gives the Creator hidden ones. On Firestore, a Player's query has to
  say `hidden == false`, or the rules refuse the whole query.
- **The starter library** (`data/starterLibrary.js`) turns the app's own
  catalogs into entries. Every sample World starts with it. A new World
  starts empty, and its Library offers "Add the starter entries", so a
  Creator doesn't start from nothing (the proposal's motivation concern).
- **`world.termOne('spells')`** gives one of a term, for buttons: "New
  Program", "Save Status effect".
- **The tab is in the address** (`?kind=item`). The route's `props` is a
  function that hands the page `kind` from the query, so Back and a refresh
  return to the same tab, and switching tabs uses `router.replace` so it
  doesn't fill up the Back button.
- **Reuse:** SpellCard is the Entry Designer's spell preview (exactly what
  the forge shows), ToggleButton is the Hidden switch, ActionMenu is the ⋮,
  ConfirmModal asks before Delete, and the Designer waits for the pop-up's
  `closed` like WorldForm.
- **Found in the browser check:** while loading, every tab said 0, which
  looked like empty shelves. The counts now wait for the data. A very fast
  Delete click (under half a second) lands while Bootstrap is still opening
  the pop-up and is ignored, so the pop-up stays open (B-73, an AppModal fix
  for later).

### Firebase, prepared for the merge (`docs/firebase/`)

The Firebase setup is in the home commits, so the Firestore side was written
here, in a folder nothing in the app reads, and gets copied into place at home
(the steps are in `docs/firebase/README.md`).

```
users/{uid}                          displayName, email, createdAt
worlds/{worldId}                     name, description, genre, terms, ownerId, memberIds, createdAt
worlds/{worldId}/requests/{uid}      uid, status, sentAt
worlds/{worldId}/characters/{id}     ownerId, type, ...        (B-71)
worlds/{worldId}/entries/{id}        kind, name, hidden, ...   (B-69)
```

**The rules (`firestore.rules`) in one table:**

| | Read | Create | Update | Delete |
|---|---|---|---|---|
| `users/{uid}` | anyone signed in | yourself | yourself | nobody |
| `worlds/{id}` | anyone signed in (Find a World) | you, as owner, with no Players | the Creator, never `ownerId` | the Creator |
| `.../requests/{uid}` | the asker, the Creator | the asker, pending, not already in | the Creator: pending → approved | the asker (Cancel), the Creator (Turn down) |
| `.../characters/{id}` | the Creator; a Player their own, and others' only `hidden == false` (B-102) | a member, as owner; NPCs Creator only | the owner; the Creator only `hidden` | the owner, the Creator |
| `.../entries/{id}` | the Creator; Players only `hidden == false` | the Creator | the Creator | the Creator |

- **The rules repeat the model's rules in the database.** `World.addMember`
  won't add the Creator, `sendRequest` won't ask twice, and only the Creator
  edits. Now Firestore refuses those too, so hiding a button isn't the only
  thing stopping someone.
- **`onlyChanges([...])`** compares the new document with the old one
  (`diff(...).affectedKeys()`), which is how a Creator can't change
  `ownerId` and a Player can't flip their own request to approved.
- **`get(...)` in a rule** reads the World a request or character belongs to,
  so "is this the Creator?" is answered from the database, not from what the
  page sent.
- **A collection group rule** (`/{path=**}/requests/{uid}`) lets one query
  find every request a person sent, across all Worlds (Requests sent).

**`WorldsApi.firestore.js`** has the same methods and results as the sample
version, so no page changes:
- **`writeBatch`** makes two writes all-or-nothing: approve plus add-member,
  and delete a World plus its requests. Firestore doesn't delete
  subcollections with their document.
- **`arrayUnion(uid)`** adds a member only if they aren't there already.
- **`serverTimestamp()`** lets Firestore stamp `createdAt` / `sentAt`, and
  `toDate().toISOString()` turns the Timestamp back into the ISO date the
  pages expect.
- **Sorting and the "not mine" filter happen in JavaScript,** so no extra
  composite indexes are needed. The one index it does need (`requests.uid`
  for the collection group query) is in the README.
- **An edit writes only name, description, genre, and terms.** Found while
  writing this: saving an old copy of a World used to overwrite `memberIds`,
  so approving someone while the Creator had Edit World open would have been
  undone by the save. The sample WorldsApi now works the same way (and a
  test proves the approved Player stays).

### Characters inside a World (Lesson 12, B-71)

```
World page ──Forge a character──▶ /worlds/:worldId/forge   (?id= to edit one)
           ──View roster───────▶ /worlds/:worldId/roster
```

Both pages load the same way the Library does, one step at a time:

1. **The World** (`WorldCollection.getWorld`). Not in it? The page says so
   and stops.
2. **Its Library** (`LibraryCollection.entries`), handed to
   `CharacterLibrary.use(entries, world.pack)`. From then on every name,
   + menu, school and creature type comes from this World.
3. **The characters**: the Forge reads one (`getCharacter`) if the address
   has `?id=`, and the Roster reads all I'm allowed to see (`charactersFor`).

- **Saving.** A new character gets `ownerId = me` and `savedAt = now`, then
  `CharacterCollection.saveCharacter`. No id yet means `addDoc` (Firestore
  makes the id), and an id means `updateDoc` on the same document (every
  field but `hidden`, see B-102 below). I don't
  `clone()` the form anymore: that was so the in-memory roster never shared
  an object with the form, and Firestore saves plain data (`toFirestore()`),
  so nothing is shared.
- **Who sees what.** The Creator sees every character. A Player sees their
  own and the party's shown ones (B-102, below). Only the
  Creator sees the Player / NPC choice. Only the owner gets **Edit**, because
  the rules only let the owner change a character. The Creator can still
  delete any of them.
- **The typed User ID is gone.** It stood in for accounts. Now every
  character has its owner's account id, and the Roster shows that person's
  display name (`UserCollection.displayNames`) and can search by Owner.
- **The Roster model** kept its search and sort, but not `save()`: Firestore
  hands out the ids now. **Newest** sorts by `savedAt`, because an ISO date
  (`2026-12-05T21:14:00Z`) sorts correctly as plain text, and Firestore ids
  (`tQJIz4bC...`) don't count up.
- **App.vue** only hands down who is logged in now. The roster,
  `saveToRoster` and `deleteFromRoster` are gone.

### Starter packs: content for every genre (B-76)

Before this, every genre got the Fantasy content, and Cyberpunk only renamed
the tabs. Now each genre has its own **starter pack**, the same size as
Fantasy:

| Part | Fantasy | Cyberpunk | Post-Apocalyptic | Gothic Horror |
|---|---|---|---|---|
| spell groups (8 × 5) | schools | program types | mutation strains | occult traditions |
| skill categories (9, 39 skills) | Gathering, Weapons... | Street Skills, Hacking... | Scavenging, Survival... | Investigation, Occult Lore... |
| items, feats, effects | 17, 6, 8 | 17, 6, 8 | 17, 6, 8 | 17, 6, 8 |
| abilities | 10 skills × 2 | same | same | same |
| creature types | 15 | 15 | 15 | 15 |
| sample characters | 14 | 14 | 14 | 14 |

```
src/data/
├── packs/fantasy.js           the whole pack in one file (the old spells.js, skills.js... moved here)
├── packs/cyberpunk.js         the whole pack in one file
├── packs/postApocalyptic.js
├── packs/gothicHorror.js
├── starterPacks.js            every pack by id, starterPackFor(id), and flatAbilities()
├── genres.js                  each genre's words, and which pack it starts with
└── starterLibrary.js          starterEntries(packId): a whole pack as Library entries (8 kinds)
```

- **Templates in code, each World's copy in Firestore.** A new World copies
  its pack into its own Library (`addStarterEntries(worldId, world.pack)`),
  where the Creator can change it: the spells and their schools, the skills
  and their categories, the abilities, feats, items and effects (147
  entries). Only the creature types stay in code, read by the pack id.
  (Until B-84 the schools, categories and abilities stayed in code too;
  see *Groups and abilities in the Library* below.)
- **A World remembers its pack** (`World.pack`, saved with the World). It is
  picked from the genre when the World is made, and never changes after,
  even if the Creator switches genre in Edit World. Switching only changes
  the words. If the pack changed too, every spell's school would vanish,
  because the World's Library still has the old pack's spells. Worlds made
  before packs existed read as Fantasy (`fromFirestore`), which is what
  they got. The rules don't let an edit touch `pack` anyway (only name,
  description, genre, terms and members).
- **`CharacterLibrary.use(entries, world)`** fills every list the
  character classes read from the World's Library: `Spell.library`,
  `Spell.groups`, `Skill.library`, `Skill.groups`, `Skill.abilityLibrary`,
  `Item.library`, `Feat.library`, `Effect.library`, plus the creature types
  (`Npc.TYPES`) from the pack and the World's words (`World.current`). The
  Forge, the Roster, the Library page and the Entry Designer all call it
  after they load.
- **Menus that change.** In `entryKinds.js` the School and Category menus
  are **getters** (`get options() { ... }`): a getter runs every time it is
  read, so the menu lists whichever World is open, instead of the list from
  when the app started.
- **A new character** starts with every school the World has
  (`Spell.groups`), not Fantasy's.
- **Checked with a script.** Each pack ran through a small Node checker:
  the counts, every id unique across the five kinds (they become document
  ids), and every sample's skills, spells, items and gear really exist in
  its pack. All four packs pass.

### Groups and abilities in the Library (B-84)

Shawn's design: a skill that reaches enough points **unlocks** abilities
you can learn. Before this, the Creator had no way to make abilities, or
to add a spell school or a skill category: they were fixed in the pack.
Now they are three more kinds of Library entry, so the same table, form,
Hide switch, Duplicate and Delete work for them with no new page.

| Kind | Its fields (besides name and description) | Holds |
|---|---|---|
| `school` | none | the spells whose `school` is its id |
| `category` | none | the skills whose `category` is its id |
| `ability` | skill, Unlocks at (skill points), Needs attribute + At least, Level | |
| `skill` | category | the abilities whose `skill` is its id |

- **One flat list of abilities.** The packs still write abilities nested
  under their skill, because that's easier to write by hand.
  `flatAbilities()` (data/starterPacks.js) lays them flat, one record each,
  in the same shape the Library keeps:
  `{ id, name, description, skill, skillPoints, stat, statValue, level }`.
  `skill.abilities` is just "the abilities whose skill is me".
- **Can I learn it?** `character.abilityBlockers(skill, ability)` lists
  what's missing, in words: the skill's points, the attribute (only if
  the ability names one), the level, and a free ability point (B-85). An
  empty list means yes. The Forge shows the list as the toggle's tooltip.
- **A field that only sometimes counts** (`showIf`). "At least" only
  matters when an attribute is picked, and a feat's Points only for a
  points feat. A field can carry `showIf: (details) => ...`, and
  `LibraryEntry.shownFields` is the fields that count right now. The form
  shows only those, Save only checks those, and the table shows a dash for
  the rest.
- **No deleting a group that isn't empty.** `holds` in entryKinds says what
  a group is made of. `entry.usedBy(entries)` finds what is still in it,
  and the Library (and the Entry Designer) say so instead of deleting,
  because those spells would point at a school that's gone.
- **Old Worlds keep working.** A World made before this has no school,
  category or ability entries. `CharacterLibrary.use` sees that and reads
  the pack's instead. On each empty tab the Creator gets **Add the starter
  ...**, which adds only that kind, and only the ids the World doesn't have,
  so nothing the Creator changed is saved over.
- **Ids are still unique across every kind.** They are document ids in one
  collection. A checker script went over all four packs: 147 ids each, none
  shared.

### Ability points (B-85)

```
ability points = 2 + one more every 5 levels + each points feat's amount
```

`Character.ABILITY_POINTS = { base: 2, perLevels: 5 }`, and
`abilityPointsBudget` adds the feats (`feat.amount`, 0 for a special
feat). Each learned ability uses one (`abilityPointsLeft`). It works like
the stat points: a BudgetBadge on the Abilities step (blue = some left,
amber = all used, red = over), and Save won't move on while you're over.
You can end up over by lowering the level or taking away a points feat,
so unlearning is always allowed. All 56 sample characters fit.

### The World's own words everywhere (B-83)

Each World has 20 words now (`data/genres.js`), shown on Edit World in
three groups: the Library (spells, schools, skills, categories, abilities,
feats, items, effects, buffs, debuffs), the vitals (health, mana,
stamina), and the attributes (the word "attributes" and each of the six).

- **`World.current`** is the World that's open (set by
  `CharacterLibrary.use`; outside a World it's a plain Fantasy World). The
  models read their labels from it, so a page never has to pass the World
  into a stat or a spell:

| Model | What reads the World's words |
|---|---|
| Stat | `stat.label`: "Fortitude" instead of "Constitution" |
| Character | `vitalBars`: the label ("VT") and the formula |
| Spell | `costLabel`: "10 Bandwidth" |
| Feat | `Feat.KINDS.points.label`: "Discipline Points" |
| Effect | `Effect.KINDS`: "Blessing" / "Curse" |
| entryKinds | the column and field names: "Tradition", "RS cost" |

- **The short name is in brackets.** "Vitality (VT)": `termShort('health')`
  is VT for the bars and badges, and `termLong('mana')` is "Resolve" for a
  spell's cost. `termOne` makes one of a word: "Categories" → "Category".
- **The vital formulas are data now** (`Character.VITALS[id].recipe`):
  each attribute times its number, plus the level times its number.
  `vitalMax(id)` works out the number from it, and `vitalFormula(id)`
  writes the same recipe in words ("VT = Fortitude × 3 + Level × 2"), so
  the maths and the hover text can't disagree.
- **The pages** (Forge, Roster) have a small `t(key)` method that is
  `world.term(key)`, for the step names, headings, menus and buttons.
- **Old Worlds** get the new words for free: the World's constructor puts
  the genre's words first and the saved ones on top.

### The Home page and the loop (B-75)

Home is for people who don't have an account yet (peer testers), so it
says what The Forge is and has one button. The "What you can forge" cards
(`data/forges.js`) go back into the app: each one goes to
`My Worlds?open=library&kind=ability` (or `open=forge`, `open=editWorld`).
My Worlds reads `open` from the address. With just one World to pick it goes
straight there (`$router.replace`, so Back doesn't land on My Worlds
again). With more, a banner says "Pick a World", and each WorldCard's
button says where it goes (WorldCard got an `openLabel` prop). Only a
Creator can edit a World, so `open=editWorld` only offers your own.

A Library card goes to **New** in a World you made, so "Forge spells"
really starts a spell: `placeIn(worldId)` in MyWorldsView picks the page.
The button uses that World's word, so a Gothic Horror World's says "New
Discipline" (`world.termOne(...)`). Only the Creator can make entries, so
in a World you play in, the same card opens that tab of the Library.

### Add the sample characters (12f)

On an empty Roster, the Creator gets **Add the sample characters**.
`buildSampleCharacters(world.pack)` (helpers/seed.js) builds the pack's 14
samples with the same methods the forge uses, looking everything up in the
World's own Library, so anything the Creator deleted is skipped instead of
made up. Each one gets `ownerId = me`, and `CharacterCollection.addCharacters`
saves all 14 in one **batch**: all of them, or none. `doc()` with only the
collection makes a new document address with its own id, the same thing
`addDoc` does for one.

### Fixes from walking through the app (B-87 to B-98)

Before peer testing I clicked through the whole app as a new person would,
and made a list. These are the fixes.

**Waiting for the login (B-87).** After logging in, My Worlds said "Your
Worlds could not be loaded" the first time. The order things happen in:

1. `logIn()` finishes, and the Login page goes to My Worlds.
2. *Then* Firebase tells App.vue who logged in (`onAuthStateChanged`).
3. *Then* that person's user document arrives.

So My Worlds asked for "the Worlds made by (nobody)", and the rules said no.
Two changes: App.vue sets `authUser.id` as soon as step 2 happens, without
waiting for step 3. And Login and Sign Up wait for step 2 before they move
on: `untilAppKnows(uid)` gives back a promise that finishes once
`authUser.id` is the new account's id. It uses `this.$watch`, which is
`watch` written inside a method, so it can be stopped once it has done its
job.

**Every new account joins Test World (B-88).** Peer testers sign up and
should have something to look at. Every new account (an email one or a
Google one) goes through `Auth.setUpNewAccount`, which calls
`WorldCollection.joinTestWorld(uid)`. That adds the new id to Test World's
`memberIds` with `arrayUnion` (add it, unless it's already there). Its id is
`World.TEST_WORLD_ID`. Normally only the Creator can change a World, so
`firestore.rules` has one more rule for that World only: you may change
nothing but `memberIds`, and only by adding **yourself**, once. If the join
fails, Sign Up still works; the error only goes to the console.

**Character Design** (B-89). Inside a World, the place you build a character
is called Character Design, so it isn't confused with the app's name. The
address is still `/forge`.

**Saving on every step (B-93).** Each step's Save saves the character, so
a closed tab loses one step at most. The first save makes the document;
the page then puts `?id=` in the address, so a reload opens the same
character. To know if anything changed, the page keeps a copy of the
character's saved data as text (`snapshot()`, from `toFirestore()`) at
each save. `isDirty` compares it with now. Leaving only asks "Leave
Character Design?" when they're different. The saved-at time is left out
of the copy, or every save would count as a change.

**Library filters (B-94).** Each tab gets one drop-down for each choice
field its kind has in `data/entryKinds.js` (a spell's school, an item's
slot, an ability's skill), so a new choice field gets a filter with no new
code. `shownEntries` keeps an entry only if it matches the search *and*
every filter. A filter left on All is just missing from `filters`, so it
lets everything through. The Creator also gets **Players see**: All, Shown,
or Hidden. Switching tabs clears the filters, because each kind has its own.

**The data folder (B-90).** The Fantasy lists were seven files
(`spells.js`, `skills.js`...) while the other genres were one each. Now
Fantasy is one file too, `data/packs/fantasy.js`, and `data/` holds only
the four packs and the files that use them.

**Back links (B-92):** Back to Home, Back to My Worlds, and Back to the
Library, under each page's header.

**Seeing the controls (B-95 to B-98).** The Home words moved under the
video, where they're easy to read. Text boxes, drop-downs and check boxes
were the same lavender as the cards, so they're white now with a purple
edge (Bootstrap's own settings in `_tools.scss`: `$input-bg`,
`$input-border-color`, `$form-check-input-border`), and outline buttons get
a white background in `app.scss`. The anvil (`public/favicon.svg`) is the
browser tab's icon and takes the place of the words "The Forge" in the
navbar. Its square is the navbar's own purple, so on the bar only the white
anvil and the yellow spark show. `alt="The Forge"` is what a screen reader
says for it.

### The party's Roster: Shown and Hidden characters (B-102, B-103)

On peer-test day a Player's Roster was empty until they made a character,
because a Player could only read their own. Now:

| | Their own | Others' Shown | Others' Hidden |
|---|---|---|---|
| Player | yes | yes (read-only) | no |
| Creator | yes | yes | yes |

Every character starts **Shown**. The owner can hide their own, and the
Creator can hide any. Hidden means only the owner and the Creator see it.

**The model.** `Character.hidden` (false unless saved as true). It is
always saved, true or false, because of how a Player asks for characters
(next), the same reason as `LibraryEntry.hidden`.

**Two questions, put together.** Firestore rules don't skip what you can't
see: they refuse a whole query if it *could* return one thing you can't
read. "Give me every character" could, so a Player asks two questions the
rules can check on their own:

1. `where('ownerId', '==', me)`: mine, hidden ones too.
2. `where('hidden', '==', false)`: everyone's shown ones.

`charactersFor` runs both at once (`Promise.all`) and puts the answers in
a `Map` by id. One of my own shown characters is in both answers, and the
Map keeps it once. A document with no `hidden` field is skipped by
question 2, which is why the field is always saved.

**The rules.**
- Read: the Creator, or a member when it's theirs **or** `hidden == false`.
- The owner still changes their own character, `hidden` included.
- One new rule: the Creator may update anyone's character, but
  `onlyChanges(['hidden'])`. So the Creator can hide a Player's character
  without being able to change anything else on it.

**Saving an edit leaves `hidden` alone.** Character Design used `setDoc`,
which writes the whole document. If the Creator hid a character while its
owner had it open, the owner's next Save would have written the old
`hidden` back. Now an edit uses `updateDoc` with every field except
`hidden`, so only the Roster's switch changes it.

**Older characters.** Characters saved before today have no `hidden`
field, so Players wouldn't see them. When the Creator opens the Roster,
`fillMissingHidden` gives each of those `hidden: false` in one batch (the
Creator's new rule allows it).

**On the Roster.** The owner and the Creator get a **Shown / Hidden**
switch on each card (the same `ToggleButton` the Library uses), and a
hidden character gets a **Hidden from Players** badge. It flips at once
and saves after, like the Library's. Delete is only in the ⋮ menu for the
owner and the Creator, and Edit only for the owner. Character Design also
checks the owner: a Player can now *read* a shown teammate, so a typed
`?id=` for someone else's character gets "There is no character of yours
with that ID."

**Member names (B-103).** On the World page each name in Members is a link
to the Roster with `?owner=` that person's id. The route hands `owner` to
the page as a prop (a props function, like the Library's `?kind=`), and
`Roster.search` gets an `owner` filter. An **Owner:** chip shows it, and
its × takes `?owner=` out of the address. MemberList only shows a link when
the page gives a member a `to`; it still just takes props.

### The Body slot and the quiet video (B-104, B-105)

**Body slot.** Two lines in the models and two items in each pack:

- `Item.SLOTS` gets `body: { label: 'Body' }`. That list is where the
  Entry Designer's slot drop-down and the Library's slot filter come from
  (`entryKinds.js`), so both offer Body with no other change.
- `Inventory.STARTING_SLOTS` gets `{ id: 'gearBody', label: 'Body',
  accepts: 'body' }` after Head. Character Design and the Roster loop over
  the slots, so the new one shows up in both.
- A saved character only stores `{ id, equipped }` for each slot, and the
  `Inventory` constructor builds every starting slot and fills in what was
  saved. So an old character just gets an empty Body slot.
- The packs are the template for new Worlds. A World made before today
  has its own copy of the items in Firestore, so it has no body items
  until the Creator adds one in the Library.

**The video.** The Home banner is a YouTube embed, set by the address's
settings after the `?`. `cc_load_policy=0` asks for no captions and
`iv_load_policy=3` turns off the pop-up notes. A viewer who turned
captions on in their own YouTube settings may still see them.

### The Creator edits any character (B-106)

Three places used to say "only the owner". All three now say "the owner,
or the Creator":

1. **Roster** (`RosterView.cardMenu`): Edit goes in the ⋮ menu when
   `canEdit(character)` is true, a new method next to `canHide` that
   works the same way.
2. **Character Design** (`ForgeView.loadCharacter`): a typed `?id=` for
   someone else's character opens it for the Creator. A Player still gets
   "There is no character you can edit with that ID."
3. **The rules** (`firestore.rules`): the Creator's update rule used to be
   `onlyChanges(['hidden'])`. Now it allows any change except the owner:
   `request.resource.data.ownerId == resource.data.ownerId`. So when the
   Creator saves a Player's character, it still belongs to that Player.

A Player's own Edit didn't change. The page checks are only for show:
the rules are what actually stop someone from saving another person's
character.

### Peer feedback: long descriptions, the World form, Finish, buttons (B-107 to B-110)

**Was the description cut off? (B-107)** No: nothing in the app limits or
trims it, and the saved text stops mid-sentence ("…abound. When "). The
form was most likely saved while he was still writing (next part).

**Cards.** `WorldCard` no longer hands the description to `AppCard`. It shows
its own `<p class="description-preview">`, cut to three lines by CSS:
`-webkit-line-clamp: 3` with `overflow: hidden` puts the "…" in, and
`min-height` keeps the box three lines tall even when it's short, so the
cards match. `isLong` (over 90 characters, or more than one paragraph)
shows **Read more**, which opens an `AppModal` with the whole text. Each
card's pop-up gets its own id from the World's id.

**Paragraphs.** HTML joins the lines typed in a box into one block. CSS
`white-space: pre-line` keeps them. It's on the pop-up's text and on
`PageContentHeader`'s `.lead`, which shows the description on the World page.

**The limit.** `World.DESCRIPTION_MAX = 2000` lives in the model (the model
owns its rules). The form's box uses it for `maxlength` and the counter
under the box ("980 / 2000").

**No surprise saves (B-108).** In a `<form>`, pressing Enter in a one-line
box submits it. The World form had `@submit.prevent="save"`, so Enter in
the name or any term box saved the World. Now it is `@submit.prevent` with
no method (the submit is stopped and nothing runs), and Save is a plain
`type="button"` with `@click="save"`.

**Ask before leaving.** The same pattern as Character Design:
- `WorldForm` keeps `startState` (the World written out as text when the
  form opened). `isDirty` compares the draft with it, and a `watch`
  emits `dirty` whenever that flips. The form doesn't decide anything;
  it reports up (props down, events up).
- `WorldFormView` keeps `dirty`. `beforeRouteLeave` and
  `beforeRouteUpdate` call `guardLeave`, which opens the ConfirmModal and
  remembers where you were going. A yes sets `leaveApproved`, and
  `finishLeave` moves once the pop-up has finished closing.
- A successful save or delete sets `leaveApproved` first, so it never asks.

**Layout.** The name, description, and genre are one card. The terms are
three cards, one per `termSections` group, in two columns from lg up:
`termColumns` puts the Library (10 words) on the left and Vitals and
Attributes (3 + 7) on the right, so the columns are about the same height.

**Save bar on phones.** `.form-actions` below lg is `position: sticky`
with `bottom: $mobile-nav-height`, so it stays on screen just above the
bottom navbar while the form scrolls under it.

**Finish (B-109).** Finish now saves and goes to the World page instead
of starting a blank form. The Finish pop-up's yes only sets
`finishConfirmed`, and `afterSaveModal` (on `closed`) does the save,
because leaving the page while a pop-up is still sliding shut breaks
Bootstrap's clean-up. The character's name goes along as `?saved=`. The
World route hands it to the page as a `saved` prop (a props function, like
the Roster's `?owner=`), and the page shows a green banner. Its ✕ takes
`?saved=` out of the address.

**Buttons (B-110).** The phone sizes stay the same. From lg up:
- `_tools.scss` has the desktop sizes (`$btn-font-size-desktop` and the rest).
- `app.scss` sets them on `.btn` (not `.btn-sm`) and `.btn-lg` inside
  `media-breakpoint-up(lg)`. Only Bootstrap's `--bs-btn-*` size variables
  change, so the colours and states stay the same.
- ToggleButton and StepNav set their own sizes in scoped styles, which win
  over app.scss, so each has its own desktop rule using the same variables.
- ChoiceGroup lost `w-100`: it is full width on a phone (easy to tap) and
  only as wide as its words on a desktop.

### Turn-in arc, Phase 1: nothing to mark down (B-18, B-73, B-82, B-13)

**Download JSON is a real link (B-18).** Before, `downloadCharacter` made a
hidden `<a>` with `document.createElement`, clicked it, and threw it away.
That is changing the page by hand, which the rubric marks down. Now:
- ActionMenu's link item takes an optional `download` (the file name). The
  template is `<a :href="item.href" :download="item.download">`. When an item
  has no `download`, Vue leaves the attribute off, so the other links are the
  same as before.
- RosterView's menu item is `{ label: 'Download JSON', href, download, icon }`.
  `downloadHref` writes the character's JSON into the link's address
  (`data:application/json;charset=utf-8,` + the text, with
  `encodeURIComponent` so spaces and quotes are safe in an address).
  `downloadName` cleans the name for a file name.
- The browser does the rest: a link with `download` saves its address as a
  file instead of opening it.

**A pop-up closed while it was opening (B-73).** Bootstrap ignores `hide()`
while the pop-up is still sliding in. A fast click on Delete deleted the
entry, but the pop-up stayed open. AppModal now:
- sets `opening` on `show.bs.modal` and clears it on `shown.bs.modal`
  (one more listener, added in `mounted` and removed in `beforeUnmount`
  like the others);
- in `close()`, if it is still `opening`, sets `closeWhenShown` instead;
- in `onShown`, closes if `closeWhenShown` is set.

Cancel and ✕ used `data-bs-dismiss="modal"`, which talks to Bootstrap
directly and skips `close()`. Both are `@click` now (ConfirmModal's Cancel
calls `$refs.modal.close()`), so every way out goes through the same method.
Every pop-up in the app gets the fix, because they are all AppModal.

**Log out on My Worlds (B-82).** Already fixed: `logOut` in App.vue goes Home
first, so My Worlds is gone before the account is logged out and nothing
asks Firestore as nobody. Tested with the console open: no error.

**Gear menus on a phone (B-13).** Checked the Items step at 375px wide: the
equip selects and the + menu fit on the screen. Nothing to change.

### Turn-in arc, Phase 2: transitions (B-113)

**What Vue does.** `<Transition>` and `<TransitionGroup>` are built into Vue
(no import). When something inside them appears or goes (a `v-if` turns on,
a `v-for` gets a new item), Vue adds classes to it for a moment:
`name-enter-from` on the first frame, `name-enter-active` while it moves,
then takes them away. Leaving works the same with `name-leave-active` and
`name-leave-to`. Vue only adds the classes; the CSS says what they look like.

**Two names, styled once in app.scss:**
- `fade-slide`, for one thing that comes and goes: the World page's green
  "saved" banner and the Library's "can't delete" warning. It fades and
  slides in, and back out when its ✕ is clicked.
- `list`, for lists that a search, filter, or tab changes: Roster cards,
  Library rows, Find a World's cards, and My Worlds' Requests sent. New
  items fade and slide up into place. Removed items go at once (there is no
  `list-leave` style), so the rest of the list never waits behind a card
  that is fading away.

**`tag`.** A `<Transition>` wraps one thing and adds nothing to the page. A
`<TransitionGroup>` draws a real element around the list, so it took the
place of the `<ul>` (Roster), the `<tbody>` (LibraryTable), and the
`<div class="row">` (World cards): `tag="ul"` and the same classes as before.
Everything inside a TransitionGroup needs a `key`, so the "nothing here"
row and paragraph got one too (`key="empty"`, `key="none"`).

**Less motion.** The time (200ms) and distance (half a rem) are Sass
variables at the top of the block. The `transition` line goes through
Bootstrap's `transition()` mixin, which also writes
`@media (prefers-reduced-motion: reduce) { transition: none; }`. Anyone whose
device asks for less motion sees things appear without moving.

### Turn-in arc, Phase 2: the attribute chart (B-114)

**What a library is here.** Chart.js is someone else's code for drawing
charts, installed into the project (`npm install chart.js vue-chartjs`,
listed in `package.json`, never `-g`). `vue-chartjs` wraps each Chart.js
chart as a Vue component, so the template can say `<Radar :data :options />`.

**Why a radar.** Six values on the same 1 to 20 scale. A radar puts each
attribute on its own spoke, so the shape of the character shows at a glance:
a fighter leans toward Strength and Constitution, a wizard toward
Intelligence.

**AttributeChart (molecule).** Reused in three places (the Roster's sheet,
Character Design's attributes step, the Gallery).
- One prop, `stats`. Each Stat already has a `label` (the World's word for
  it), a `value`, and a `max`, the same things StatCard reads.
- `Chart.register(...)` names only the pieces a radar needs, so the app
  doesn't bring in every chart type.
- `chartData` and `chartOptions` are computed. When a slider moves, the
  value changes, the computed makes a new object, and vue-chartjs redraws.
  Nothing tells the chart to update by hand.
- `scaleMax` is the highest `max` of the stats (20), so the scale is the
  same for every character and two charts can be compared.
- Colours are written in the script (`PRIMARY` is `$primary`, #8034fc),
  because Chart.js draws on a `<canvas>` and takes colours from JavaScript,
  not from Sass.
- A screen reader can't read a canvas, so the box around it has
  `role="img"` and a label with the values in words ("Strength 15, ...").
- Animation is off when the device asks for less motion, the same rule as
  the transitions.

**Not DOM manipulation.** Chart.js draws inside its own `<canvas>`, which
vue-chartjs puts on the page. My code never touches the page; it only hands
the chart numbers through props.

**Two problems found while testing.**
- The Roster's sheet starts closed, and a hidden box is 0 wide. Chart.js
  watches its box's size, so it draws itself when the sheet opens. Nothing
  extra was needed.
- On Character Design the chart sits in a `.card`, which lays its insides
  out in a column (flex). There `margin-inline: auto` alone shrank the box
  to fit its contents, and its contents were a canvas waiting to learn the
  box's width, so both stayed 0. `width: 100%` with `max-width: 20rem`
  fixed it.

**Layout on Character Design.** From lg up the six StatCards are two
columns on the left (`col-lg-8`) and the chart is on the right
(`col-lg-4`), so it stays in view while the sliders move. On a phone it
comes after the cards.

### The proposal and the app (B-117)

The proposal (Claude Doc, 2026-11-17) was a plan, not a contract. Most of it
was built as written. Some of it changed once real people used the app, and
some things were added that it didn't plan.

**Built as proposed**

| Proposal | Where it is |
|---|---|
| Accounts: Sign Up, Login, data in Firebase | LoginView, SignupView, `firebase/Auth.js`, Firestore |
| My Worlds: Worlds I create, Worlds I play in | MyWorldsView, with Requests sent and New World too |
| Worlds: a genre, and renamed terms | WorldForm with TermEditor; `World.termsFor`; terms show everywhere in that World |
| Roles per World (Creator / Player), not per account | `world.roleFor(uid)`, RoleBadge |
| Join requests: ask, then approve or turn down | Find a World's Ask to join; JoinRequestRow in MemberList on the World page |
| Trigger: a new request shows on My Worlds | WorldCard's "2 join requests" (`requestCount`) |
| Library with add, edit, delete, and hide | LibraryView, LibraryTable, ToggleButton as the hide switch |
| Entry Designer | EntryDesignerView with EntryForm; the Library's Edit links go there |
| The Forge and Roster inside a World | `/worlds/:worldId/forge` and `/roster` |
| Skeleton loaders | SkeletonCard and SkeletonRow while Firebase answers |
| The 13 new components | All 13 built: RoleBadge, SkeletonCard, SkeletonRow, UserMenu, WorldCard, JoinRequestRow, TermEditor, LoginForm, SignupForm, WorldForm, MemberList, LibraryTable, EntryForm |
| Firebase rules | `firestore.rules`: users, worlds, requests, characters, entries |
| Saved inside the World | `worlds/{id}/requests`, `/characters`, `/entries`, as in the data table |
| Firebase Hosting, tools installed in the project | `firebase-tools` in devDependencies (never `-g`); `npm run deploy` uses the project's own copy |
| Laws of UX: Jakob's, Hick's, Miller's, Fitts's, Goal-Gradient | Same pages as planned: login and navbar, the steps, the Library tabs, big main buttons, the step bar |
| Humor: "No heroes forged yet. The anvil is cold." | The empty Roster, word for word, in the EmptyState molecule; My Worlds, Find a World, and the Library have their own lines (B-21) |
| A Not allowed page, and one router check for Creator-only pages | NotAllowedView, and `creatorCheck` in `router.beforeEach` reading `meta.creatorOnly`; the rules check the same thing on the database (B-64) |

**Changed, and why**

| Proposal said | The app does | Why |
|---|---|---|
| `WorldsApi`, `CharactersApi`, `LibraryApi` | `WorldCollection`, `CharacterCollection`, `LibraryCollection`, `RequestCollection`, `UserCollection` in `src/firebase/` | The teacher's Firebase demo names them that way, so I followed it |
| Players see only their own characters | Players see their own and the party's shown characters, read-only | Peer testing: a Player's Roster was empty, and a party wants to see each other |
| The Creator changes NPCs | The Creator can edit any character in their World, and hide one | Peer testing: the Creator runs the game and needed to fix characters |
| 3 genres (Fantasy, Cyberpunk, Custom) | 5: Fantasy, Cyberpunk, Post-Apocalyptic, Gothic Horror, Custom, each with a starter pack | Starter content made a new World usable right away |
| Library tabs: Spells, Items, Feats, Skills, Effects | 8 tabs: Schools, Categories, and Abilities added | Spells belong to schools and skills to categories, so the Creator needed to make those too (B-84) |
| "Forge" | "Character Design" in the app's words | Clearer for new users; the code still says forge |
| 31 components | 36 (GenreBadge, SignInWithGoogleButton, AppFooter, AttributeChart, EmptyState added) | |

**Added beyond the proposal**

- Log in with Google (B-100).
- Shown / Hidden characters, and member names that open their characters on the Roster (B-102, B-103).
- Starter packs, ability points, a Body gear slot, and the sample characters button.
- Asking before leaving Character Design or the World form with changes not saved.
- The Home page video, Read more for long World descriptions, and the green "saved" banner after Finish.
- From the proposal's "if there is time" list: transitions (+5, B-113) and the attribute chart (+10, B-114).

**From "if there is time", not built:** Pinia and a second outside API (the
D&D 5e API). The app's data needs were met by the models and Firebase, so
Pinia wasn't needed.

**One to check before presenting:** the interaction-design table says
"Defaults: genre presets and suggested choices in the Forge". Genre presets
are there; say what the suggested choices in Character Design are, or drop
that half.

### Turn-in arc, Phase 3: Not allowed, and empty lists (B-64, B-21)

**The router's Creator-only check (B-64).** The proposal promised one check
that runs before every page change. Edit World and the Entry Designer's two
routes have `meta: { creatorOnly: true }`. In `router.beforeEach`:
- `Auth.currentUid()` (new, next to `isSignedIn`) gives the logged-in
  user's id, after waiting for Firebase to remember who it is.
- If the page is `creatorOnly`, `creatorCheck(worldId, uid)` asks
  WorldCollection for the World. Not the Creator, or no such World →
  it hands back `{ name: 'notAllowed', params: { worldId } }`, and the
  router goes there instead.
- If Firebase can't be reached it lets the page open, because that is
  a connection problem, not a "no". The page still checks the Creator
  itself and shows its own error, and the Firebase rules refuse a
  Player's change either way.

So a Player is stopped three times: the router, the page, and the rules.
Hiding the Edit button was never the only thing in the way.

**NotAllowedView** (`/worlds/:worldId/not-allowed`). Says the page is for
the World's Creator, says what a Player can still do, and links back to
the World and to My Worlds, so it is never a dead end. It keeps
`:worldId` in its address so the link back knows where to go.

**EmptyState (B-21, molecule).** An empty list used to be a gray alert with
one plain sentence. EmptyState is one look for all of them: an icon, a
line with a bit of humor, a line saying what to do next, and a slot for a
button. Props: `icon`, `title`, `message`; the default slot is optional
(`v-if="$slots.default"`, so there is no empty gap without one).

| Where | Title | The slot |
|---|---|---|
| Roster, no characters | "No heroes forged yet. The anvil is cold." (from the proposal) | Add the sample characters, Creator only |
| Roster, search finds nothing | "No one by that name at this table." | |
| My Worlds, none made | "No Worlds yet. Every legend starts with a blank map." | |
| My Worlds, none joined | "No party yet. Adventure is a join request away." | Find a World |
| Find a World, nothing matches | "No Worlds by that name. Maybe it's still being forged." | |

The Library's empty row is inside the table (a `<td>`), so it keeps its
row and just got new words: "The shelves are bare: no spells yet" for the
Creator, "Some secrets are still being written" for a Player.

**Why humor here.** An empty list is the moment a new user is most likely
to feel lost. A light line makes it feel like part of the world instead of
an error, and the second line always says what to do next. It is in the
proposal's interaction-design table (Humor).

### Questions I might be asked

**"Why build Worlds without Firebase?"** The login code was on my home
computer. I worked on a branch, kept every Firebase call behind WorldsApi,
and kept away from the files the login work changes, so the merge only has to
swap WorldsApi's insides.

**"Why isn't the Creator in `memberIds`?"** Then each My Worlds list is one
simple query, and a Player can never be mistaken for the Creator.

**"Why wait 600 ms for data that's already there?"** So the skeleton loaders
and the loading states are real now, not something added at the end.

**"Why do the sample users have no email?"** The repo is public. The pages
only need display names, and the real account's email shouldn't be in it.

**"Why does one page handle both New World and Edit World?"** They're the
same form. The only differences are where the World comes from (a new one,
or WorldsApi) and where Cancel goes, so two pages would be two copies of
the same code.

**"If the pages already check who you are, why the rules?"** The pages run
in the user's browser, and anyone can change what their browser sends. The
rules run on Google's servers, so they're the check that can't be skipped.
The page messages are the friendly part; the rules are the lock.

**"Why is the Firebase code in `docs/` instead of `src/`?"** The Firebase
package and init file are in the home commits. Putting it in `src/` would
have meant setting Firebase up twice and a messy merge. In `docs/` it can't
break the app, and at home it's copied into place.

**"Why are schools and abilities Library entries, not their own collection?"**
They have a name, a description and a hidden switch like everything else,
and the Creator needs the same table, form, and delete for them. One more
`kind` was all it took; the rules didn't need to change, because they
don't care what kind an entry is.

**"Why `World.current` instead of passing the World to every model?"** A
stat's label is read in dozens of places (cards, the roster sheet, the
blocker text). Passing the World through each would mean changing every
one of them. The models already read the open World's Library from
`Spell.library` and the rest, so its words sit next to them.

**"Why one form for every kind of entry?"** They differ only in a few extra
fields. Writing those fields down as data (`entryKinds.js`) lets one form
and one table build themselves for each kind, so a change happens in one
place instead of five.

**"How does a Player never see a hidden entry?"** Three layers. The page
asks LibraryApi without hidden entries, the Player's table has no Hidden
switch or ⋮, and on Firestore the rules refuse any read of a hidden entry
by a Player, so even a hand-made request gets nothing.

**"What's `created` vs `mounted`?"** `created` runs as soon as the page's
data exists, before anything is drawn, so loading starts as early as
possible. `mounted` runs after it's on screen (AppModal uses that, because
Bootstrap needs the real element).

---

## 20. Presentation sheet (final project)

One page to present from on Dec 9. The rubric is in
`PlanningArea/Final Project Brainstorm.md`. Live site:
https://the-forge-94c70.web.app

### Technical functionality: what I'm claiming (175)

100 is an A. The rubric counts each one only if it is done properly, so each
row says where to look.

| Category | Feature | Points | Where it is |
|---|---|---|---|
| UI | Bootstrap | 10 | Layout, cards, navbar, modals, collapse, dropdowns, tooltips, all through Bootstrap classes and Bootstrap's own JS |
| UI | SCSS used to customize Bootstrap | 5 | `src/sass/_tools.scss` sets Bootstrap's variables (colours, fonts, button sizes) before Bootstrap is built; `app.scss` keeps the app-wide rules; components use `@use "@/sass/tools"` in scoped styles |
| UI | Skeleton loaders | 15 | SkeletonCard (My Worlds, Find a World, Roster, World page, forms) and SkeletonRow (the Library table) while Firebase answers |
| Components | More than 20 | 20 | 36 in `src/components/`. Leaving out the purely visual ones (PageContentHeader, AppFooter, SkeletonCard, SkeletonRow, GenreBadge, RoleBadge) still leaves 30 with props, emits, or slots. The Gallery (`/gallery`) shows them on their own |
| External data | Firebase stores, reads, and changes user data | 30 | Worlds, join requests, each World's Library, characters, and users, all in Firestore |
| Data models | Models and factories with no Vue code | 20 | `src/models/`: Character with Player and Npc (inheritance), Inventory, Stat, Skill, Spell, Feat, Effect, World, Roster, Collection (composition), CharacterFactory |
| Data models | Database calls in their own classes | 10 | `src/firebase/`: WorldCollection, CharacterCollection, LibraryCollection, RequestCollection, UserCollection, Auth. No page calls Firestore itself |
| Authentication | Access based on role | 10 | Creator or Player per World (`world.roleFor`). The router's Creator-only check sends a Player to Not allowed |
| Authentication | Personal experience | 20 | My Worlds (made, joined, requested), my characters, Log in with Google |
| Authentication | Strict Firebase rules | 10 | `firestore.rules`: only the Creator changes a World or its Library; a Player reads only shown entries and characters; only the owner (or the Creator) changes a character; nobody changes a character's owner |
| More Vue | Router with many views | 10 | 15 routes in `src/router/index.js`, with props from the address, a login check, and the Creator-only check in `beforeEach` |
| More Vue | Transitions | 5 | `<TransitionGroup>` on the Roster, Library, and World cards; `<Transition>` on the saved banner and the Library's warning (`app.scss`, B-113) |
| More JS | A library for data visualization | 10 | Chart.js through vue-chartjs: AttributeChart, the radar on the Roster sheet and in Character Design (B-114) |
| | **Total** | **175** | |

Not claimed: a second API, Pinia or a reactive store, and a built-in
browser API (camera, GPS). The Home page's YouTube video is an embed, not
an API.

### UI/UX: the seven requirements

| Requirement | How The Forge meets it |
|---|---|
| 1. Aesthetics | Bootstrap customized with SCSS: purple primary (#8034fc), a lavender page, white inputs with purple edges, larger text. Responsive: a bottom navbar on phones, a top one on desktops, smaller buttons on desktops. Each component has its own scoped styles |
| 2. Technical | `v-if`, `v-show`, `v-for`, `:class`, `v-model`, slots, a custom directive (`v-tooltip`). Bootstrap's JS for modals, collapse, and dropdowns. No direct DOM changes: Download JSON is a real link (B-18), and Chart.js draws on its own canvas |
| 3. Page content | 15 routes: Home, Login, Sign Up, My Worlds, New World, Find a World, the World page, Edit World, Character Design, Roster, Library, New entry, Edit entry, Not allowed, Gallery. Each page has one main action (New World, Ask to join, Save) |
| 4. External content | Firebase: Authentication (email and Google) and Firestore. The Home page has a video from YouTube |
| 5. Widgets and interactions | Sliders with a shared point pool, a step bar, pop-ups that ask before deleting or leaving, Shown / Hidden switches, filter chips, ⋮ menus, a collapsible character sheet, tooltips, Read more, transitions, and the attribute chart |
| 6. Interaction design | The 14 questions, answered below |
| 7. Code style and documentation | Docblocks on every model and Firebase class; each component starts with a comment block for its props, emits, and data; this guide; CHANGELOG.md; BACKLOG.md |

### Laws of UX, page by page

| Page | Law | What it looks like |
|---|---|---|
| Every page | Jakob's Law | The navbar, Login, and Sign Up work like other sites. The Google button looks like Google's own |
| Every page | Aesthetic-Usability Effect | One look everywhere, from the same SCSS variables |
| Every page | Doherty Threshold | Skeleton loaders show at once while Firebase answers, and the transitions take 200ms, so the app never looks stuck |
| Phones | Fitts's Law | The bottom navbar sits where the thumb is; the World form's Save bar stays above it |
| My Worlds, Find a World | Fitts's Law | New World and Ask to join are big buttons where the eye lands |
| My Worlds, Find a World | Law of Similarity | Every World card is the same size and shape (three lines of description, Read more) |
| Find a World, Library, Roster | Hick's Law | Search and filters cut a long list down before you choose |
| World page | Law of Proximity | Character Design, Roster, and Library sit together as one group; the members and their requests sit together |
| Character Design | Hick's Law | Six steps (Character, Attributes, Skills, Abilities, Spells, Items), each with only a few choices |
| Character Design | Goal-Gradient Effect | The step bar fills in as the character gets closer to done |
| Character Design | Peak-End Rule | Finish ends on the World page with a green "saved to the roster" banner |
| Library | Miller's Law | Eight tabs (Spells, Schools, Skills, Categories, Abilities, Feats, Items, Effects) instead of one long list |
| Roster | Miller's Law | Four characters a page, and each sheet stays closed until it's opened |
| Edit World | Law of Common Region | The terms are in cards by group (Library, Vitals, Attributes) |

### Interaction design: the 14 questions

**Behavior goals.** A Player finishes and saves a character in a World. A
Creator sets up a World and fills its Library. People join each other's
Worlds.

**What the user wants, and why.** To make a character or a world that
feels like theirs, and use it with their friends at the table.

**Motivation concerns.** An empty World is a lot of work to start, and
nobody wants to lose a half-built character. Genre presets and starter
packs fill a new World; Add the sample characters fills an empty Roster;
leaving with unsaved changes asks first.

**Ability factors.** Too many choices at once, a phone screen, and not
knowing where to start. Steps, tabs, and filters keep each screen small;
the phone layout has a bottom navbar and a sticky Save bar; every new
account joins Test World, so there is something to look at right away.

**Triggers.** A join request shows on the Creator's World card on My Worlds
("2 join requests"). After Finish, the green banner has a See the Roster
link. Every empty list has a button that says what to do next.

**Sequencing.** Character Design's six numbered steps, each with its own
Save, then Finish. One part of the character at a time.

**Shaping.** Start in Test World with one character. Then join a friend's
World, then make your own as its Creator.

**Humor.** The empty lists: "No heroes forged yet. The anvil is cold." and
"No Worlds by that name. Maybe it's still being forged." The Not allowed
page: "The forge is closed to you here, but the tavern is open." No join
requests: "No one is knocking at the gate."

**Rewards and delighters.** The green "saved" banner, the finished card on
the Roster, the attribute chart changing shape as the sliders move, and the
cards sliding in.

**Curiosity.** A Creator can hide Library entries and characters and reveal
them later. Read more on a World card opens the rest of its story.

**Anxiety and delight.** The point badge turns amber at 0 and red below it,
so spending feels real; leaving without saving asks first, and deleting
asks to be sure. The worry is short, and Save, Finish, and the chart are the
relief after it.

**Self-expression.** Character names and choices, World names and
descriptions (up to 2000 characters), five genres, renamed terms (Spells
can be Programs), and the Creator's own Library entries.

**Defaults.** Genre presets fill in the terms, each genre has a starter
pack, the sample characters are one click away, new characters start
Shown, and every attribute starts at 1.

**Framing and anchoring.** The point badge shows what is left before you
choose. Each slider stops at what you can afford. The chart is always 0 to
20, so every character is measured against the same scale.

### Showing the components: the Gallery (B-68)

`/gallery` shows all 36 components in atomic order (atoms, molecules,
organisms), each on its own with sample props, so I can point at any one in
class. The Worlds components were added for the final project:

- **The samples live in the Gallery's `data`**: two Worlds, a user, three
  members and a request, three spells, a blank entry, and a blank World.
  They are made with the real models (`new World(...)`, `new LibraryEntry(...)`),
  so the components get the same kind of objects the pages give them.
- **Nothing touches Firebase.** The components only send events up (props
  down, events up), and the Gallery's `log` shows each one in Last event.
  LoginForm emitting `log-in` doesn't log anyone in, because logging in is
  the page's job, not the form's. That is the clearest way to show the rule.
- **One change happens for real:** LibraryTable's Shown / Hidden switch. The
  table only asks (`toggle-hidden`); the Gallery owns the sample entries, so
  `toggleSample` flips `hidden`, the same way LibraryView would after saving.
- AppNavbar and AppFooter are on every page, and AppModal is inside
  ConfirmModal and WorldCard's Read more, so they get a line saying so
  instead of a second copy.

### If I'm asked "why did it change from the proposal?"

See "The proposal and the app (B-117)" in section 19. Short version: the
proposal was a plan. Peer testing changed what Players can see and what the
Creator can edit, and starter packs and Schools / Categories / Abilities
were added once real Worlds needed them.
