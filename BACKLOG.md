# Backlog

Everything The Forge could still use, in one place. When an item is done, it
moves to **Done** and gets a line in `CHANGELOG.md`.

## How to use it

- **Add:** put a new row at the bottom of **Inbox**, with the next number (B-58, B-59...). A rough note is fine.
- **Pick:** move a row up to **Now** when we start it. Keep **Now** to one or two items.
- **Organize:** the final project is split into milestones by due date. Inside a milestone, the top row goes first. Move a row to **After** if it can wait past turn-in.
- **Done:** move the row to **Done**, add the date, and write its changelog line.

**Size:** S = under an hour · M = one or two hours · L = an evening or more

**Kind:** component · reuse (an existing component used in more places) · bug · cleanup · feature · docs · question

**Dates:** Checkpoint **Dec 1** · Peer testing **Dec 7** (must be live) · Final turn-in **Dec 9**

**Cut line:** if time runs short, the Library and Entry Designer (B-56) go first. The points plan still reaches 160 without them.

---

## Now

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|
| B-44 | Trim CODE_GUIDE.md | docs | | M | Fix what's no longer true (sections 1, 14, 15, 17), fold 15 into 17, cut history to a line each. Target: under half its size |
| B-41 | NoSQL data design (lesson 1.5) | docs | | L | **Design doc done 2026-11-29:** https://claude.ai/artifact/Dv6DYHv6EGmLsuKRpFSh59 (decisions, SQL → Firestore, data tree, page reads, copies, who can do what, code changes). Left: put the new tree in the proposal and Lucid page 15 in place of the old table-style map |

## Milestone 1: Checkpoint (Dec 1)

Fix the teacher's 4.0 feedback first, design the database, then connect Firebase and log in.

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|
| | *B-45 and B-46 are done. B-44 is in Now* | | | | |

## Milestone 2: Peer testing (Dec 7)

Worlds, roles, saving, and a live link. Everything here must be deployed by Dec 6.

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|
| B-47 | Worlds | feature | | L | World model + WorldCollection, My Worlds page, WorldCard (on AppCard), RoleBadge (atom), World page, WorldForm (name + genre) |
| B-48 | Characters saved in Firestore, inside a World | feature | | L | CharacterCollection, Forge and Roster under `/worlds/:worldId`, `ownerId` on each character. App.vue's in-memory roster goes away |
| B-49 | Join requests | feature | | L | Find a World page, JoinRequestRow (molecule), MemberList (organism). The Creator approves or turns down |
| B-50 | Creator-only pages | feature | | M | Router check before each page change, and a Not allowed page that links back to the World |
| B-51 | Firestore rules | feature | | M | Written from the who-can-do-what table in B-41. Checked in the rules simulator |
| B-52 | Deploy to Firebase Hosting | feature | | M | `npm install -D firebase-tools`, run with `npx`. No global install |
| B-53 | Skeleton loaders | component | atom | M | SkeletonCard and SkeletonRow while Firestore loads |
| B-21 | Empty-state messages | component | molecule | S | "No heroes forged yet. The anvil is cold." (the humor from the proposal). Roster, My Worlds |
| B-13 | Gear menu runs off the screen at phone width | bug | | S | Check the equip `<select>` and the + menus at 375px |

## Milestone 3: Final turn-in (Dec 9)

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|
| B-54 | Fixes from peer testing | bug | | M | Whatever the Dec 7 testers find |
| B-55 | Final CODE_GUIDE, CHANGELOG, presentation notes | docs | | M | One final guide for turn-in |
| B-56 | Library + Entry Designer + hide toggle | feature | organism | L | **Cut line.** LibraryTable, EntryForm, ToggleButton as the hide toggle. Gives the Edit links a real page (closes B-14) |
| B-57 | Renamed terms per World (TermEditor) | component | molecule | M | Spells → Programs and so on, with genre presets. Only if B-56 is done or cut |

## After

Good ideas that can wait until after Dec 9.

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|
| B-06 | StepTracker: progress bar + numbered dots | component | organism | M | `dotLeft`, `dotLabel`, `stepDisabled`, `progress*` move in |
| B-07 | CharacterCard: one roster card | component | organism | L | Built from ActionMenu + SheetSection |
| B-08 | SheetSection: a heading + "label … value" rows + "None" text | component | molecule | M | 6 sections on each character sheet. Needed by B-07 |
| B-31 | Step components + a shared store | component | organism | L | One component per forge step. Needs Pinia. Not in the points plan |
| B-11 | PagerNav: Previous / page numbers / Next | component | molecule | S | Roster only today |
| B-14 | The Edit links in every ⋮ menu go to `#` | feature | | L | Closed by B-56 if it gets built |
| B-17 | The warning icon on the delete pop-up | feature | | S | Would need an `icon` prop on AppModal |
| B-18 | Ask the teacher about `downloadCharacter` | question | | S | It creates a temporary link with `document.createElement('a')`. Is that OK under "no DOM manipulation"? |
| B-20 | Move the form's prose into data | cleanup | | S | The step intros and empty-list texts still typed in the HTML |
| B-22 | Gear panel | component | organism | M | Single use, so it fails the "2+ uses OR own logic" test |

## Inbox

New ideas go here first. Sort them into a milestone or After when we plan.

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|

## Closed (replaced)

| # | Item | Why |
|---|---|---|
| B-37 | Bring storage back with factories | Replaced by Firebase: the factory is B-42, saving is B-48 |

---

## Done

| # | Item | Done | Notes |
|---|---|---|---|
| B-46 | Login + Sign Up, in five lessons. **2a:** User model, UserCollection, and the `users/{uid}` rule (own document only). **2b:** App.vue watches who's logged in (`onAuthStateChanged` + `UserCollection.watchUser`) and provides `authUser`, `authChecked`, and `logOut`, with a spinner until Firebase answers. **2c:** `/signup`, SignupForm, `firebase/Auth.js` (`signUp`, plain-English errors). **2d:** `/login`, LoginForm, `Auth.logIn` / `logOut`, links between the two pages. **2e:** UserMenu in the navbar (name ▾ → Log out; Log In / Sign Up when signed out), Forge and Roster hidden when signed out, and a router guard (`requiresAuth` → Login and back; `guestOnly` → Home) | 2026-11-30 | Checkpoint-ready |
| B-45 | Firebase connects: project `the-forge-94c70` (Email/Password login on, Firestore Standard in nam5, production mode), `npm install firebase` (13.4), `src/firebase/index.js` exports `db` and `auth`, config in `.env.local` (git-ignored) with `.env.example` committed. A test read worked, then was removed and the rules locked again | 2026-11-29 | Rules stay deny-all until B-51 |
| B-43 | Short smell sweep (lesson 1e): every + menu uses `addMenu` (new `empty` and `label` options); buffs, debuffs and items get their badges from the models (`Effect.KINDS`, `effect.badges`, `item.badges`, `inventory.badgesFor`); the forge's and Gallery's badge methods deleted; history comments removed | 2026-11-29 | |
| B-42 | `toJSON` out, Firestore pattern in (lesson 1d): entries keep id + own numbers and read the Library; `toFirestore()` on every model; CharacterFactory with `fromFirestore`; `characterTypes.js` and `storage.js` deleted. Closes B-37 | 2026-11-29 | |
| B-40 | One way to add and remove (lesson 1c): the forge asks the character for every change (`removeFeat`, `removeItem`, `equip`...); samples use the same methods; FeatList deleted | 2026-11-29 | |
| B-39 | Character keeps its own rules (lesson 1b): HP/MP/SP/spells maths and `Character.VITALS` on the model; one `vitalBars` for forge + roster; one watcher; `helpers/formulas.js` deleted | 2026-11-29 | |
| B-38 | Data onto the models (lesson 1a): Feat, Skill, Item, Inventory, Npc, Stat, Character own their rules; `data/character.js` deleted | 2026-11-29 | Stats and skills now save only id + value |
| B-36 | Browser check of 4.0 | 2026-11-09 | Shipped as C0016 |
| B-33 | Entry models (Skill, Spell, Item, Feat, Effect on one Entry) + Stat | 2026-11-09 | `builders.js` and `labels.js` deleted |
| B-34 | Collections: Collection, EntryGroup, FeatList, Inventory, Roster | 2026-11-09 | Roster search/sort and ids; Inventory equip |
| B-35 | Character → Player / Npc; the forge runs on one character; storage off, roster in App.vue | 2026-11-09 | ForgeView 1,304 → 920 lines |
| B-32 | Component gallery page | 2026-10-27 | `/gallery` |
| | Buffs/debuffs saved · duplicate on rename · form resets after a save | 2026-10-18 | C0012 |
| | Number IDs from a counter, NPC creature types, names can repeat, roster search/filter/sort | 2026-10-19 | C0012 |
| | Roster delete pop-up → ConfirmModal (fixed the focus warning) | 2026-10-20 | |
| | AppNavbar: 6 navbars → 1, one leave pop-up, ✕ removed | 2026-10-20 | first organism |
| | ActionMenu: + look, headings, lines, notes, empty text | 2026-10-20 | |
| | EntryRow + EntryPanel: Buffs, Debuffs, Feats, Inventory | 2026-10-20 | second organism |
| B-28 | Scoped styles + dead CSS: `.btn-expand`, `.stat-label/score`, `.sheet-bar`, `.btn-icon`, both `.btn-close` rules, `$position-values` | 2026-10-27 | app.scss 761 → 171 lines |
| B-29 | Dead code sweep: no-op classes (`card-title-dark`, `character-form`), every export checked for a user | 2026-10-27 | Stale comments were fixed as each file moved |
| B-27 | Vue Router + views: Home, Roster, Forge, Gallery. Leave guard = beforeRouteLeave (also catches Back). app.js deleted | 2026-10-27 | Phase 4. Last page search gone |
| B-24 | Feats collapse like the rest (AccordionPanel); the scroll box is gone (class feedback) | 2026-10-27 | ForgeView, Abilities step |
| B-12 | FilterChip atom + RosterView (Phase 4b): the roster runs on the Character model, ChoiceGroup and FilterChip | 2026-10-27 | Roster prefixes dropped inside the view (`searchTerm`, `page`, `creatureFilter`...) |
| B-09 | AccordionPanel molecule (EntryPanel's `scroll` + `.feat-list` removed, closes B-16) | 2026-10-27 | Used on the forge in 4c |
| B-02 | StepNav molecule (`.card-navigation` scoped) | 2026-10-27 | Used on the forge in 4c |
| B-04 | ChoiceGroup molecule (component v-model) | 2026-10-27 | Used on the roster in 4b |
| B-03 | SpellCard (AppCard + ActionMenu + ToggleButton) + `helpers/labels.js` | 2026-10-27 | 7 spell methods left app.js |
| B-10 | ToggleButton atom (`.ability-toggle` → scoped `.toggle-button`) | 2026-10-24 | |
| B-30 | BudgetBadge atom (was B-19) | 2026-10-24 | Replaced 3 identical badge computeds |
| B-23 | Vue CLI project (Vite + Router), 11 components → `.vue` with scoped styles | 2026-10-24 | Phases 1, 3a, 3b. B-28 partly done (moved CSS); the dead-CSS part is left |
| B-25 | Data modules: 9 files in `src/data/`, named exports | 2026-10-24 | Proven equal to the old data |
| B-26 | Helpers (lists, formulas, builders, storage, seed, menus) + the Character model | 2026-10-24 | app.js 2,520 → 1,447 lines. B-15 done as `tagLabel` |
| B-05 | CHANGELOG polish: one `## [3.0.0]` heading | 2026-10-21 | C0014 |
| B-01 | The last hand-written dropdowns → ActionMenu (skill category ⋮, ability ⋮, school +, spell card ⋮, roster card ⋮) | 2026-10-21 | The roster's creature-type filter stays a plain dropdown: it shows the current pick, not a menu of actions |
