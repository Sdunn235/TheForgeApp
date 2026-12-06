# Backlog

Everything The Forge could still use, in one place. When an item is done, it
moves to **Done** and gets a line in `CHANGELOG.md`.

## How to use it

- **Add:** put a new row at the bottom of **Inbox**, with the next number (B-78, B-79...). A rough note is fine.
- **Pick:** move a row up to **Now** when we start it. Keep **Now** to one or two items.
- **Organize:** the final project is split into milestones by due date. Inside a milestone, the top row goes first. Move a row to **After** if it can wait past turn-in.
- **Done:** move the row to **Done**, add the date, and write its changelog line.

**Size:** S = under an hour · M = one or two hours · L = an evening or more

**Kind:** component · reuse (an existing component used in more places) · bug · cleanup · feature · docs · question

**Dates:** Checkpoint **Dec 1** · Peer testing **Dec 7** (must be live) · Final turn-in **Dec 9**

**Two computers (2026-11-30):** Worlds was built on the work laptop, on the `worlds` branch, while the home work wasn't pushed yet. The laptop numbered its rows B-50 to B-65, which home had already used, so at the merge every laptop row moved up by 8 (laptop B-56 is B-64 here). The laptop's session log in Caelum still uses its old numbers: add 8. Commits C0019 to C0021 exist on both computers; the laptop's are marked "(laptop)" below.

**Cut line:** the Library and the Entry Designer (B-69, B-70) were built early on the laptop, so the old cut line is gone.

---

## Now

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|

## Milestone 1: Checkpoint (Dec 1)

Fix the teacher's 4.0 feedback first, design the database, then connect Firebase and log in.

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|
| B-44 | Trim CODE_GUIDE.md | docs | | M | Fix what's no longer true (sections 1, 14, 15, 17), fold 15 into 17, cut history to a line each. Target: under half its size |
| B-41 | NoSQL data design (lesson 1.5) | docs | | L | **Design doc done 2026-11-29:** https://claude.ai/artifact/Dv6DYHv6EGmLsuKRpFSh59 (decisions, SQL → Firestore, data tree, page reads, copies, who can do what, code changes). Left: put the new tree in the proposal and Lucid page 15 in place of the old table-style map |

## Milestone 2: Peer testing (Dec 7)

Worlds, roles, saving, and a live link. Everything here must be deployed by Dec 6.

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|
| B-64 | Creator-only router check + Not allowed page | feature | | M | `meta: { creatorOnly: true }` is already on Edit World and the Entry Designer. Add the check to the router's `beforeEach` (it has the login check now), and a Not allowed page that links back to the World |
| B-68 | Gallery: the Worlds components | reuse | | S | GalleryView changed at home in lesson 1e; add the 11 Worlds components to it |
| B-71 | Forge and Roster inside a World (CharactersApi) | feature | | L | Players see only their own characters. Seed characters go to their owner's World (Thorin and Dain → Ashen Realms); NPCs belong to the World's Creator. The forge's + menus should pick from the World's Library (LibraryApi) instead of the global catalogs, and its ⋮ Edit links can then open the Entry Designer (finishes B-14). App.vue's in-memory roster goes away. **Part 1 done 2026-12-05 (Lesson 10):** Character has `ownerId` (saved by `toFirestore()`), `CharacterCollection` (`worlds/{id}/characters`, read through CharacterFactory), `deleteWorld` clears characters, and the rules let the Creator delete any character in their World (deployed). Tested from the browser with two accounts: round trip identical, a Player sees only their own, can't make an NPC, can't save for someone else, and can't list everyone's. **Part 2 done 2026-12-05 (Lesson 11):** `CharacterLibrary.use(entries)` swaps a World's Library into `Spell.library`, `Spell.groups`, `Skill.library`, `Skill.groups`, `Item.library`, `Feat.library`, and `Effect.library` (`useStarter()` puts the catalogs back), using `LibraryEntry.toCatalog()`. Character's `available…` menus read from those classes instead of importing the catalogs. A feat's and an effect's detail is now called `kind` (was `featKind` / `effectKind`), the same name Feat and Effect read. Browser-tested: a renamed spell shows renamed on a character, a missing one shows "Removed entry", a Creator's own spell shows in the + menu. Nothing calls `use()` until Lesson 12. **Rules (from the 2026-12-05 review):** character delete must also allow `isCreator(worldId)`, or deleting a World with Players' characters is refused; add `'characters'` to `WorldCollection.SUBCOLLECTIONS` |
| B-75 | Home becomes a landing page for new people | feature | | M | Found 2026-12-05. Home is still the 3.0 page: placeholder tagline ("This is the description for The Forge..."), three design cards that link to `#`, and a fourth that opens a Forge that now lives inside a World. Logged-in people land on My Worlds, so Home is for strangers, and every Dec 7 peer tester is one. New Home: the video hero with one line on what The Forge is, three steps (Create a World · Invite Players · Forge characters from your World's Library), and one button (Sign Up / Log in, or Go to My Worlds when logged in). Retire `data/forges.js` and its cards (their job is the Library and Entry Designer now). Add a favicon (the browser asks for `favicon.ico` on every page and gets a 404). Before the Dec 6 redeploy |
| B-52 | Deploy to Firebase Hosting | feature | | M | The tools and `firebase.json` are ready (B-65). **First deploy done 2026-12-05 (after C0031): live at https://the-forge-94c70.web.app.** Checked: a deep link like `/worlds/…/library` loads (the rewrite works), login and its redirect, the Player's Library with the hidden spell missing, My Worlds, Roster, Forge, no errors. Each redeploy: `npm run build`, then `npx firebase deploy --only hosting`, on a machine with `.env.local`. Redeploy Dec 6 with B-71 and B-75 for the peer testers |
| B-21 | Empty-state messages | component | molecule | S | "No heroes forged yet. The anvil is cold." (the humor from the proposal). Roster, My Worlds |
| B-13 | Gear menu runs off the screen at phone width | bug | | S | Check the equip `<select>` and the + menus at 375px |
| B-73 | A pop-up ignores Confirm/Cancel clicked while it is still opening | bug | | S | Found 2026-11-30 testing the Library's delete. Bootstrap ignores hide() during the show animation, so the entry was deleted but the pop-up stayed open. Needs a very fast click (under half a second). Fix in AppModal: wait for shown before allowing close, or disable the footer buttons until then |

## Milestone 3: Final turn-in (Dec 9)

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|
| B-82 | My Worlds logs a "Missing or insufficient permissions" error on Log out | bug | | S | Found 2026-12-05. Logging out while on My Worlds makes the page ask Firestore once more as nobody, and the rules (rightly) refuse. Harmless, but peer testers with the console open will see a red error. Fix: skip the load when `authUser` isn't signed in, or let the router leave the page before logging out |
| B-54 | Fixes from peer testing | bug | | M | Whatever the Dec 7 testers find |
| B-55 | Final CODE_GUIDE, CHANGELOG, presentation notes | docs | | M | One final guide for turn-in |

## After

Good ideas that can wait until after Dec 9.

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|
| B-78 | Find a World reads every World at once | feature | | S | Found in the Firestore review (2026-12-05). Fine for a class, but each visit costs one read per World. Show 20 at a time with `limit()` and a "Show more" button using `startAfter()`. Firebase: "Do not use offsets. Instead, use cursors." |
| B-06 | StepTracker: progress bar + numbered dots | component | organism | M | `dotLeft`, `dotLabel`, `stepDisabled`, `progress*` move in |
| B-07 | CharacterCard: one roster card | component | organism | L | Built from ActionMenu + SheetSection |
| B-08 | SheetSection: a heading + "label … value" rows + "None" text | component | molecule | M | 6 sections on each character sheet. Needed by B-07 |
| B-31 | Step components + a shared store | component | organism | L | One component per forge step. Needs Pinia. Not in the points plan |
| B-11 | PagerNav: Previous / page numbers / Next | component | molecule | S | Roster only today |
| B-14 | The Edit links in every ⋮ menu go to `#` | feature | | S | The design page exists now (the Entry Designer, B-70). The forge's links need the forge to know its World first (B-71) |
| B-17 | The warning icon on the delete pop-up | feature | | S | Would need an `icon` prop on AppModal |
| B-18 | Ask the teacher about `downloadCharacter` | question | | S | It creates a temporary link with `document.createElement('a')`. Is that OK under "no DOM manipulation"? |
| B-20 | Move the form's prose into data | cleanup | | S | The step intros and empty-list texts still typed in the HTML |
| B-22 | Gear panel | component | organism | M | Single use, so it fails the "2+ uses OR own logic" test |
| B-76 | A starter pack per genre | feature | | M | Decided 2026-12-05: premade content stays in code as a template, and a new World gets a copy in Firestore. Today every genre gets the fantasy starter Library. A Cyberpunk World could start with programs and gear instead. New data in code, no new Firestore code. Each pack's ids must be different across all its kinds, because each id becomes a document id (2026-12-05: skill ids got a `Combat` / `Casting` ending so they don't clash with items) |

## Inbox

New ideas go here first. Sort them into a milestone or After when we plan.

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|

## Closed (replaced)

| # | Item | Why |
|---|---|---|
| B-57 | Renamed terms per World (TermEditor) | Done on the laptop: TermEditor in B-59, genre presets in B-58 |
| B-56 | Library + Entry Designer + hide toggle | Done on the laptop as B-69 and B-70 |
| B-53 | Skeleton loaders | Done on the laptop: SkeletonCard in B-59, SkeletonRow in B-69 |
| B-51 | Firestore rules | Same job as B-65, which the laptop already wrote |
| B-50 | Creator-only pages | Same job as B-64 |
| B-49 | Join requests | Done on the laptop: JoinRequestRow and MemberList in B-60, Find a World in B-66 |
| B-48 | Characters saved in Firestore, inside a World | Same job as B-71 |
| B-47 | Worlds | Done on the laptop as B-58 to B-62 |
| B-37 | Bring storage back with factories | Replaced by Firebase: the factory is B-42, saving is B-71 |

---

## Done

| # | Item | Done | Notes |
|---|---|---|---|
| B-81 | A footer on every page, and the last button no longer touches the bottom | 2026-12-05 | C0031. Found testing the Entry Designer: nothing ended the page, so Cancel and Save sat on the screen's edge. New `AppFooter` (organism), styled like the navbar, placed once in App.vue under a new `<main>`. body and `#app` are flex columns at least as tall as the screen and `<main>` grows, so the footer sits at the bottom even on short pages. On phones the body is padded by the bottom nav's height only, so the footer meets the nav (`$mobile-nav-clearance` removed) |
| B-80 | Lavender "value" badges vanished on cards | 2026-12-05 | C0031. Every card body is `$secondary` lavender, so the recipe's `bg-secondary text-dark` badge showed as plain bold text (the forge's Mana badge, the Roster's sheets, the Entry Designer preview). Now one class, `badge-value` in app.scss: white with a thin purple edge (a box-shadow, so the badge keeps its height). The recipe and every value badge use it |
| B-74 | The Entry Designer's spell preview said "Removed entry" | 2026-12-05 | C0031. The preview built a forge Spell with the id `preview`, and a Spell looks its name up in the Library by id. Spells now preview like the other kinds: an AppCard with the badges `LibraryEntry.badges` makes (a name gets `bg-primary`, a number reads "Level 3" and gets `badge-value`). The card no longer stretches to the form's height (`align-self-start` on its column) |
| B-63 | WorldsApi and LibraryApi on Firestore, with the teacher's names | 2026-12-05 | Worlds half in C0029. Library half in C0030: `LibraryCollection` (`worlds/{id}/entries`), LibraryEntry `toFirestore` / `fromFirestore`, and a new World gets its own copy of the 110 starter entries in one batch, each named by its catalog id. Skill ids got a `Combat` / `Casting` ending so none clashes with an item. `src/api/` and `data/sampleWorlds.js` deleted. Tested with two accounts: 110 entries, the hidden spell is missing for the Player, no ⋮ or New for the Player, and the samples still have their skills, abilities, and spells |
| B-79 | Every signed-in user could read everyone's email | 2026-12-05 | C0030. Found in the Firestore review. Member lists need any signed-in user to read `users/{uid}`, and a rule opens the whole document, never one field. The email is no longer saved there: Firebase Auth keeps it, and App.vue copies it onto `authUser` after login. The old `email` fields were deleted in the console |
| B-77 | Page headings slid under the fixed navbar | 2026-12-05 | C0029. Found testing the Worlds pages. Every page guessed the navbar's height with `mt-5 pt-5` (96px), but the bar is at least 100px. Now `$navbar-fixed-height` and `$navbar-clearance` live in `_tools.scss`, `app.scss` pads the body once (`calc()`, because Sass can't add px and rem), and the 12 pages lost `mt-5 pt-5` |
| B-67 | Navbar: My Worlds link; Worlds routes need a login; Log In and Sign Up land on My Worlds | 2026-12-05 | C0029. Logged-in only, like Forge and Roster. Login still honors `?redirect`, so a logged-out visit to a World comes back to it |
| B-65 | Firestore rules, deployed from the project | 2026-12-05 | C0028. `npm install -D firebase-tools` (local, run with `npx`). `firebase.json`, `.firebaserc`, `firestore.indexes.json` (the `requests.uid` index for "Requests sent"). `firestore.rules` moved from `docs/firebase/` to the project root and deployed with `npx firebase deploy --only firestore`. `firebase.json` also holds the hosting settings for B-52 (`dist`, every path goes to `index.html`) |
| B-70 | Entry Designer: EntryForm (organism), New / Edit / Delete one entry, live preview (SpellCard for spells) | 2026-11-30 | C0025 (laptop). Creator only. One form for all five kinds, built from `data/entryKinds.js`. Number fields are checked before Save. At the merge, `entryKinds.js` was switched to `Item.SLOTS` and `Feat.KINDS` |
| B-69 | Library page: LibraryTable (organism) + SkeletonRow (atom), tabs named with the World's terms, search, hide, duplicate, delete, starter library | 2026-11-30 | C0025 (laptop). LibraryEntry model + LibraryApi (sample) + `docs/firebase/LibraryApi.firestore.js`. Players get it read-only, without hidden entries |
| B-72 | Firebase prep: Firestore layout, full rules, WorldsApi on Firestore, home-switch README (`docs/firebase/`); sample `saveWorld` keeps the owner and members on an edit | 2026-11-30 | C0024 (laptop). Prepares B-63 and B-65 |
| B-66 | Find a World + send / cancel a join request; My Worlds gets Find a World and Requests sent | 2026-11-30 | C0023 (laptop). WorldCard got an `action` slot (Open World is the fallback). 4 new WorldsApi methods |
| B-62 | Worlds pages: My Worlds, World page, New / Edit World + 4 routes | 2026-11-30 | C0022 (laptop). Skeleton loaders while loading; pages reload when only `:worldId` changes; Delete World waits for the pop-up to close. No navbar link yet (B-67): go to `/worlds` |
| B-61 | WorldsApi on sample data, sample Worlds, `currentUserId()` stand-in | 2026-11-30 | C0021 (laptop). Sample users match the Firestore `users` documents (`displayName`, `email`, `createdAt`). The real account owns the sample Worlds; the seed roster's User IDs are fake users with `seed-` ids, never written to Firebase |
| B-60 | WorldForm, MemberList (organisms) + JoinRequestRow; switching genre keeps renamed terms | 2026-11-30 | C0020 (laptop) |
| B-59 | RoleBadge, GenreBadge, SkeletonCard (atoms) + TermEditor, WorldCard (molecules) | 2026-11-30 | C0019 (laptop) |
| B-58 | World model + genre presets (`data/genres.js`) | 2026-11-30 | C0019 (laptop) |
| B-46 | Login + Sign Up, in five lessons. **2a:** User model, UserCollection, and the `users/{uid}` rule (own document only). **2b:** App.vue watches who's logged in (`onAuthStateChanged` + `UserCollection.watchUser`) and provides `authUser`, `authChecked`, and `logOut`, with a spinner until Firebase answers. **2c:** `/signup`, SignupForm, `firebase/Auth.js` (`signUp`, plain-English errors). **2d:** `/login`, LoginForm, `Auth.logIn` / `logOut`, links between the two pages. **2e:** UserMenu in the navbar (name ▾ → Log out; Log In / Sign Up when signed out), Forge and Roster hidden when signed out, and a router guard (`requiresAuth` → Login and back; `guestOnly` → Home) | 2026-11-30 | C0021. Checkpoint-ready |
| B-45 | Firebase connects: project `the-forge-94c70` (Email/Password login on, Firestore Standard in nam5, production mode), `npm install firebase` (13.4), `src/firebase/index.js` exports `db` and `auth`, config in `.env.local` (git-ignored) with `.env.example` committed. A test read worked, then was removed and the rules locked again | 2026-11-29 | C0020. Rules stay locked except `users/{uid}` until B-65 |
| B-43 | Short smell sweep (lesson 1e): every + menu uses `addMenu` (new `empty` and `label` options); buffs, debuffs and items get their badges from the models (`Effect.KINDS`, `effect.badges`, `item.badges`, `inventory.badgesFor`); the forge's and Gallery's badge methods deleted; history comments removed | 2026-11-29 | C0019 |
| B-42 | `toJSON` out, Firestore pattern in (lesson 1d): entries keep id + own numbers and read the Library; `toFirestore()` on every model; CharacterFactory with `fromFirestore`; `characterTypes.js` and `storage.js` deleted. Closes B-37 | 2026-11-29 | C0018 |
| B-40 | One way to add and remove (lesson 1c): the forge asks the character for every change (`removeFeat`, `removeItem`, `equip`...); samples use the same methods; FeatList deleted | 2026-11-29 | C0017 |
| B-39 | Character keeps its own rules (lesson 1b): HP/MP/SP/spells maths and `Character.VITALS` on the model; one `vitalBars` for forge + roster; one watcher; `helpers/formulas.js` deleted | 2026-11-29 | C0017 |
| B-38 | Data onto the models (lesson 1a): Feat, Skill, Item, Inventory, Npc, Stat, Character own their rules; `data/character.js` deleted | 2026-11-29 | C0017. Stats and skills now save only id + value |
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
