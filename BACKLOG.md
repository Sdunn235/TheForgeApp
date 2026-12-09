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
| B-52 | Deploy to Firebase Hosting | feature | | M | The tools and `firebase.json` are ready (B-65). **First deploy done 2026-12-05 (after C0031): live at https://the-forge-94c70.web.app.** Checked: a deep link like `/worlds/…/library` loads (the rewrite works), login and its redirect, the Player's Library with the hidden spell missing, My Worlds, Roster, Forge, no errors. Each redeploy: `npm run build`, then `npx firebase deploy --only hosting`, on a machine with `.env.local`. Redeploy Dec 6 with B-71 and B-75 for the peer testers |

## Milestone 3: Final turn-in (Dec 9)

**Turn-in arc (planned 2026-12-07).** The technical points are already past the 100 the rubric asks for (about 160: UI 30, components 20, Firebase 30, models 30, auth 40, router 10). This arc protects the UI/UX hundred, which the teacher judges by eye, and adds a margin. Four phases, in order. Each phase gets its own small plan when we reach it, not all at once.

1. **Phase 1 – Nothing to mark down.** Small fixes a grader or the console would notice.
2. **Phase 2 – More points.** Transitions (+5), a chart (+10), maybe the invite link (+10).
3. **Phase 3 – Delight.** Empty states with humor, the Creator-only router check, old Worlds' note.
4. **Phase 4 – Prove it.** Gallery, the proposal check, the final guide and presentation sheet.

Peer-test fixes (B-54) slot in wherever they're found.

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|
| B-115 | Copy a World's invite link | feature | | S | **Phase 2. Maybe +10 (More JS: built-in browser APIs). Ask the teacher first:** the rubric's examples are camera and GPS. A Copy invite link button on the World page for the Creator (`navigator.clipboard.writeText`), and Share on phones (`navigator.share`, the phone's own share sheet). It opens Find a World with that World picked. Useful either way: peer testers had no easy way to invite each other |
| B-86 | Old Worlds: offer the new Library tabs once | polish | | S | **Phase 3.** Found 2026-12-05. A World made before B-84 has no school, category, or ability entries, so it reads its starter pack's (it still works) and the Creator gets "Add the starter ..." on each empty tab. Worth one line on the World page for the Creator ("New: your Library can hold schools, categories and abilities"), or delete the two test Worlds and skip it |
| B-54 | Fixes from peer testing | bug | | M | **Any phase.** B-111 and B-112 (Inbox) may land here. Whatever the Dec 7 testers find |
| B-116 | Suggest a name (an outside API) | feature | | M | **Optional, only if time is left. Up to +20 (External data, up to 50).** A Suggest a name button in Character Design that asks a free name API with no key (for example randomuser.me). Risk: an outside service can be down on presentation day, so it needs a fallback list in code |

## After

Good ideas that can wait until after Dec 9.

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|
| B-99 | Profiles and a Members tab | feature | | L | Walkthrough, 2026-12-05 (Shawn's call: after peer testing). A picture, a bio, public or private, a Members tab on the World page, and finding a World by its Creator's email. Watch: rules can't hide one field of a document, so a private email needs its own document; pictures need Firebase Storage, which now needs the paid Blaze plan |
| B-78 | Find a World reads every World at once | feature | | S | Found in the Firestore review (2026-12-05). Fine for a class, but each visit costs one read per World. Show 20 at a time with `limit()` and a "Show more" button using `startAfter()`. Firebase: "Do not use offsets. Instead, use cursors." |
| B-06 | StepTracker: progress bar + numbered dots | component | organism | M | `dotLeft`, `dotLabel`, `stepDisabled`, `progress*` move in |
| B-07 | CharacterCard: one roster card | component | organism | L | Built from ActionMenu + SheetSection |
| B-08 | SheetSection: a heading + "label … value" rows + "None" text | component | molecule | M | 6 sections on each character sheet. Needed by B-07 |
| B-31 | Step components + a shared store | component | organism | L | One component per forge step. Needs Pinia. Not in the points plan |
| B-11 | PagerNav: Previous / page numbers / Next | component | molecule | S | Roster only today |
| B-14 | The Edit links in every ⋮ menu go to `#` | feature | | S | The design page exists now (the Entry Designer, B-70). The forge's links need the forge to know its World first (B-71) |
| B-17 | The warning icon on the delete pop-up | feature | | S | Would need an `icon` prop on AppModal |
| B-20 | Move the form's prose into data | cleanup | | S | The step intros and empty-list texts still typed in the HTML |
| B-22 | Gear panel | component | organism | M | Single use, so it fails the "2+ uses OR own logic" test |

## Inbox

New ideas go here first. Sort them into a milestone or After when we plan.

| # | Item | Kind | Level | Size | Notes |
|---|---|---|---|---|---|
| B-111 | "Load in alert for worlds can be removed when a Creator first comes in" | bug? | | ? | Peer note, 2026-12-07. Not sure which alert yet. Shawn will reproduce it first |
| B-112 | "The <-Back to worlds features" | ? | | ? | Peer note, 2026-12-07, a fragment with no request. Maybe praise for the Back links (B-87 to B-98). Ask the peer |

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
| B-68 | Gallery: every component | 2026-12-08 | Turn-in arc, Phase 4. The Gallery was missing 19 of the 36. Added with sample data made in the Gallery (no Firebase): FilterChip, GenreBadge (all five), RoleBadge, SignInWithGoogleButton, SkeletonCard, SkeletonRow, JoinRequestRow, TermEditor (v-model), UserMenu, WorldCard ×3 (Creator with a request, Player, the #action slot), LoginForm, SignupForm, MemberList, LibraryTable (Creator's, and loading), EntryForm, WorldForm. AppNavbar, AppFooter, and AppModal get a line saying where they already are. Every event shows in Last event. Checked: no console warnings, no duplicate ids |
| B-55 | Presentation sheet | 2026-12-08 | Turn-in arc, Phase 4. CODE_GUIDE section 20: the technical points claimed (175) with where each is in the code, the seven UI/UX requirements, the Laws of UX page by page, and an answer for each of the rubric's 14 interaction-design questions (numbered 4 to 17 in the brief, which is where "17" came from). Left for Shawn: give CHANGELOG's [Unreleased] a version and date for turn-in |
| B-64 | Creator-only router check + Not allowed page | 2026-12-08 | Turn-in arc, Phase 3, from the proposal. `router.beforeEach` now reads `meta.creatorOnly` (Edit World, the Entry Designer): it asks Firebase for the World (`creatorCheck`) and sends anyone but its Creator, or anyone asking for a World that isn't there, to the new **NotAllowedView** (`/worlds/:worldId/not-allowed`), which says why and links back to the World and My Worlds. `Auth.currentUid()` (new) tells the router who is logged in. If Firebase can't be reached the page opens and its own check and the rules still stop a Player. Checked as Test Player: Edit World and New Spell on Test World go to Not allowed, a made-up World id too; on a World Test Player made, both open |
| B-21 | Empty-state messages | 2026-12-08 | Turn-in arc, Phase 3, the proposal's humor. New molecule **EmptyState** (icon, a line with humor, a line with what to do, a slot for a button), used on the Roster (no characters: "No heroes forged yet. The anvil is cold.", with Add the sample characters for the Creator; no match: "No one by that name at this table."), My Worlds (none made, none joined, with Find a World), and Find a World (no match), and in the Gallery. The Library's empty row got new words ("The shelves are bare", "Some secrets are still being written") |
| B-117 | Check the app against the proposal | 2026-12-08 | Turn-in arc, Phase 4. Read the proposal Claude Doc and compared it with the app, in CODE_GUIDE ("The proposal and the app"): built as proposed, changed and why, added, and not built. The proposal was a plan, so changes are explained, not fixed. The two gaps it found, the Not allowed page (B-64) and the humor in empty lists (B-21), were built the same night. Still for Shawn: "suggested choices in the Forge" under Defaults |
| B-114 | Attribute chart (Chart.js) | 2026-12-08 | Turn-in arc, Phase 2 (+10 More JS: a library for data visualization). `chart.js` and `vue-chartjs`, installed locally. New molecule `AttributeChart` (one prop, `stats`): a radar of the six attributes in the World's own words, 0 to the top of the range (20), in the theme's purple. On the Roster's character sheet under the attribute list, and on Character Design's attributes step beside the sliders (it follows them as they move), and in the Gallery. A screen reader gets the values in words (`role="img"` with a label). Checked: draws inside the closed sheet once it opens, follows the sliders, 268px wide at 375px with nothing off the screen, no console errors |
| B-113 | Vue transitions | 2026-12-08 | Turn-in arc, Phase 2 (+5 More Vue, and "animations" for UI/UX). Two transition names styled once in app.scss. `list` on `<TransitionGroup>`: Roster cards, Library rows (`tag="tbody"`), Find a World's cards, and My Worlds' Requests sent; new items fade and slide up, removed ones go at once. `fade-slide` on `<Transition>`: the World page's green "saved" banner and the Library's "can't delete" warning, in and out. About 200ms, through Bootstrap's `transition()` mixin, so it is off for `prefers-reduced-motion`. Checked: search on the Roster and Find a World, a Library tab, the banner's ✕, and reduced motion (no animation) |
| B-18 | Download JSON without `document.createElement` | 2026-12-08 | Turn-in arc, Phase 1. The Roster's Download JSON was a temporary link made in code. Now it is a real link in the ⋮ menu: ActionMenu's link item takes an optional `download` (the file name), and the link's address is the character's JSON written into it (`data:application/json,...`). No Blob, no `document.createElement`, so Vue owns the link. Checked: it downloads `<name>.json` with the character's fields |
| B-73 | A pop-up ignores Confirm/Cancel clicked while it is still opening | 2026-12-08 | Turn-in arc, Phase 1. Bootstrap ignores a close during the opening slide. AppModal now remembers a close asked for while it is opening (`opening`, `closeWhenShown`) and closes as soon as it has finished opening (`shown.bs.modal`). Cancel and ✕ go through `close()` too (they used `data-bs-dismiss`, which skipped it). Checked: Cancel, ✕ and Delete clicked 50ms after opening all close the pop-up |
| B-82 | My Worlds logs a "Missing or insufficient permissions" error on Log out | 2026-12-08 | Turn-in arc, Phase 1. Already fixed by `App.logOut` going Home before it logs out, so My Worlds is gone before anyone is logged out. Checked as Test Player with the console open: no error |
| B-13 | Gear menu runs off the screen at phone width | 2026-12-08 | Turn-in arc, Phase 1. Checked Character Design's Items step at 375px: the equip selects and the + Add item menu all fit on screen. Nothing to fix |
| B-107 | Long World descriptions | 2026-12-07 | Peer testing: one friend thought his description was cut off. It wasn't the app (nothing limits or trims it); the saved text stops mid-sentence, most likely because Enter in a one-line box saved the form (B-108). What changed: World cards show the first 3 lines (CSS line-clamp, always 3 lines tall) with Read more, which opens the whole text in an AppModal, so the cards match. Line breaks show (`white-space: pre-line`) in the pop-up and in the World page's header (PageContentHeader). The box is 6 lines with a counter, and stops at `World.DESCRIPTION_MAX` (2000, twice the longest real one). No rule change |
| B-108 | World form: no surprise saves, ask before leaving, cards, Save bar on phones | 2026-12-07 | Peer testing. Enter in the name or a term box submitted the form; now the form's submit does nothing and only the Save button saves. Leaving with changes (Cancel, a link, Back) asks first, the same pop-up pattern as Character Design (`dirty` event from WorldForm, `guardLeave` in WorldFormView). The World's details are one card; the terms are three cards in two columns (Library on the left, Vitals and Attributes on the right). Below lg the Delete / Cancel / Save bar sticks above the bottom navbar |
| B-109 | Finish goes back to the World's page | 2026-12-07 | Peer testing. Finish used to save and start a blank form. Now it saves and goes to the World page, which shows a green "saved to the roster" banner with a link to the Roster (`?saved=` in the address, handed in as a prop; the ✕ clears it). The save waits until the pop-up has finished closing, because it leaves the page |
| B-110 | Buttons too big on desktop | 2026-12-07 | Peer testing: filters and the Shown / Hidden switch were bigger than the search box next to them. From lg up every button is one step smaller (`$btn-*-desktop` in `_tools.scss`, used in app.scss, ToggleButton, and StepNav). ChoiceGroup is only as wide as its words on desktop. Phones are unchanged |
| B-106 | The Creator can edit any character | 2026-12-07 | Peer testing: Edit was missing from other people's cards, because only the owner could change a character. Now the Creator can too. RosterView `canEdit` (owner or Creator) puts Edit in the ⋮ menu. Character Design opens someone else's character only for the Creator ("There is no character you can edit with that ID" for a Player). The rules: the Creator's update rule was `onlyChanges(['hidden'])`, now anything but `ownerId`. An edit still keeps its owner, because the saved character carries the `ownerId` it was loaded with. Needs `npx firebase deploy --only firestore` |
| B-104 | A Body gear slot | 2026-12-07 | Peer testing: there was nowhere to wear armor. Gear slots never had a body slot, only Head, L. Hand, R. Hand, Legs, and two Accessories. `Item.SLOTS.body` and `gearBody` in `Inventory.STARTING_SLOTS` (after Head). Two body items in each genre's pack. Old characters get an empty Body slot on load, because `Inventory` rebuilds every starting slot. Worlds made before today keep their Library copy, so their Creator adds body items by hand. Test World got four through the Library (Chain Shirt, Leather Jerkin, Steel Breastplate, Mage's Robe), worn by 7 of the Creator's characters |
| B-105 | Home video showed captions, so people expected sound | 2026-12-07 | Peer testing. Added `cc_load_policy=0` (and `iv_load_policy=3`, no pop-up notes) to the YouTube address. YouTube can still show captions if a viewer has them turned on in their own YouTube settings |
| B-102 | Players see their party; Shown / Hidden characters | 2026-12-07 | Found on the live site on peer-test day: a Player's Roster was blank until they forged a character, and there was no way to hide or show a character. Shawn's calls: every character starts **Shown**; the owner can hide their own and the Creator can hide any; the Creator always sees every one, hidden too. `Character.hidden` (always saved), a Shown / Hidden switch and a Hidden badge on the Roster cards, and Delete only for the owner or the Creator. A Player's read is two queries put together (`ownerId == me` and `hidden == false`). New rules: a Player reads their own or a shown character; the Creator may change `hidden` on anyone's and nothing else. An edit from Character Design saves everything except `hidden` (`updateDoc`). Older characters get `hidden: false` the first time the Creator opens the Roster. Needs `npx firebase deploy --only firestore` |
| B-103 | Member names open their characters | 2026-12-07 | Same walkthrough: names in the World page's Members list did nothing. Each name is now a link to the Roster with `?owner=`, which shows only that member's characters and an **Owner:** chip that clears it. Profiles stay in B-99 |
| B-101 | The live site showed the old version after a deploy | 2026-12-05 | Found checking B-100: the Google button was on localhost but not live. The deploy was fine; Firebase Hosting lets browsers keep a page for an hour (`max-age=3600`), so the old `index.html` kept loading the old code. `firebase.json` now sends `Cache-Control: no-cache` for everything, so browsers check each time (a quick "still the newest" when nothing changed). Takes effect on the next deploy |
| B-100 | Log in with Google | 2026-12-05 | Shawn's ask, after peer-test deploy. A **Log in with Google** button on Login and Sign Up (`SignInWithGoogleButton` atom, Google's look). `authProvider` in `firebase/index.js` (the teacher's name), `Auth.logInWithGoogle()` (pop-up; a first-time account gets its user document and joins Test World). New accounts are set up in one place, `Auth.setUpNewAccount`, for both ways in. Google is already turned on in the Firebase console. Checked: the pop-up opens Google's sign-in, closing it shows a message, email sign up still joins Test World. Not checked: a full Google log in (needs a real Google account) |
| B-98 | Inputs, check boxes, and outline buttons stand out | 2026-12-05 | Walkthrough. They were the same lavender as the cards behind them, so they were easy to miss. In `_tools.scss`: `$input-bg` white, a purple edge on inputs and selects, a thicker purple edge on check boxes and radios. In `app.scss`: outline buttons get a white background |
| B-97 | The anvil in place of "The Forge" in the navbar | 2026-12-05 | Walkthrough. The navbar's brand is `public/favicon.svg`, 64px, with `alt="The Forge"` for screen readers. Its square is the navbar's own purple, so on the bar only the white anvil and the yellow spark show |
| B-96 | A favicon | 2026-12-05 | Walkthrough. `public/favicon.svg`: a white anvil and a yellow spark on the app's purple. Linked in `index.html` |
| B-95 | Home: the words go under the video | 2026-12-05 | Walkthrough. The name, the one line, and the buttons were easy to miss over the moving video. Now the video is a plain banner and the words sit under it on the page. Log in is an outline button next to Sign Up |
| B-94 | Library filters | 2026-12-05 | Walkthrough (Shawn's call: keep the Roster, add filters to the Library). Each tab gets one drop-down per choice field its kind has (a spell's school, an ability's skill and attribute, an item's slot...), read from `entryKinds`, so a new field gets a filter with no new code. The Creator also gets **Players see**: All, Shown, or Hidden. Changing tabs clears the filters |
| B-93 | Character Design saves on every step | 2026-12-05 | Walkthrough. Each step's Save saves the character (the first one makes it and puts `?id=` in the address), so a reload or a closed tab loses at most one step. The last step's Save finishes it. Leaving only asks when something changed since the last save: the page compares the character's saved data with what it was at the last save |
| B-92 | Back links | 2026-12-05 | Walkthrough. Back to Home (My Worlds), Back to My Worlds (a World's page), Back to the Library (Entry Designer, to the tab it came from) |
| B-91 | Home cards open New in your World | 2026-12-05 | Walkthrough. A Library card (Spells, Skills...) opens **New** in a World you made, in that World's words ("New Discipline"). In a World you play in, it opens that tab of the Library, because only the Creator can make entries. With more than one World, each card on My Worlds says where it goes |
| B-90 | The Fantasy lists move into `data/packs/fantasy.js` | 2026-12-05 | Walkthrough. `spells.js`, `skills.js`, `items.js`, `feats.js`, `effects.js`, `abilities.js`, and `samples.js` are now one file, like the other three genres. `flatAbilities` moved to `starterPacks.js`. Checked: every pack still gives 147 entries and 14 samples that fit their budgets |
| B-89 | "Forge" is called Character Design inside a World | 2026-12-05 | Walkthrough. The World page's card, the My Worlds button, the Roster's tooltip and its ⋮ Edit, Edit World's help line, and the page's loading error. The address stays `/forge`. "The Forge" is still the app's name |
| B-88 | New accounts join Test World | 2026-12-05 | Walkthrough. Sign Up adds the new account to Test World as a Player (`WorldCollection.joinTestWorld`, `World.TEST_WORLD_ID`), so a peer tester has a World to look at right away. A new rule lets someone add only themselves, only to that World, and only its member list. If the join fails, sign up still works. **The rule must be deployed** |
| B-87 | "Your Worlds could not be loaded" right after logging in | 2026-12-05 | Walkthrough. Login went to My Worlds before App.vue knew who had logged in, so My Worlds asked Firestore with an empty id and the rules refused. Login and Sign Up now wait until App.vue has the new account (`untilAppKnows`), and App.vue sets the id the moment Firebase says who it is, before the user document arrives |
| B-85 | Ability points do something | 2026-12-05 | C0035. A character has `abilityPointsBudget`: 2 to start (`Character.ABILITY_POINTS`), 1 more every 5 levels, plus each points feat's **amount** (a new feat field, only shown for a points feat: `showIf` in entryKinds). Each learned ability uses one. Learning needs a free point (one more line in `abilityBlockers`), the Forge's Abilities step shows a budget badge, and Save stops if a lowered level or a removed feat leaves the character over budget, like stat points. All 56 samples fit their budget |
| B-84 | Schools, categories, and abilities in the Library | 2026-12-05 | C0035. Three new Library kinds: `school`, `category`, `ability` (fields: skill, Unlocks at, Needs attribute + At least, Level). A new World gets them from its pack (147 entries now). `CharacterLibrary.use(entries, world)` builds `Spell.groups`, `Skill.groups` and `Skill.abilityLibrary` from them; a World without them reads its pack's. Abilities are one flat list now (`flatAbilities` in `data/abilities.js` turns the packs' nested shape into it), and `Skill.abilities` filters it by skill. Delete is refused while a school, category, or skill still has something in it (`LibraryEntry.usedBy`, from `holds` in entryKinds), on the Library and in the Entry Designer. An empty tab gives the Creator **Add the starter ...** for that kind only (missing ids only). The Creator's ⋮ on an ability in the Forge opens it in the Entry Designer. Checked: no id is shared across all 8 kinds in any pack |
| B-83 | The Forge and Roster use the World's words | 2026-12-05 | C0035. 14 new terms in `data/genres.js` (schools, categories, abilities, buffs, debuffs, attributes, health, stamina, and the 6 attribute names), each genre with its own (Gothic Horror: Traditions, Disciplines, Vitality (VT), Fortitude...). Edit World shows them in three groups. `World.current` is the open World, and the models read their labels from it: a stat's name, HP/MP/SP (from the brackets: `termShort`), a spell's cost ("10 Bandwidth"), the "Ability Points" feat kind, and Buff/Debuff. HP/MP/SP are a recipe now (`Character.VITALS`), so the same data works out the ceiling and writes the formula in the World's words ("VT = Fortitude × 3 + Level × 2"). The Forge's steps, headings, menus and buttons and the Roster's sheet headings use `world.term()`. `termOne` turns "Categories" into "Category". Old Worlds pick up the new terms from their genre |
| B-75 | Home becomes a landing page | 2026-12-05 | C0035. The video banner now holds the name, one line, and one button (Sign Up and Log in, or Go to My Worlds). Then How it works (3 steps) and What you can forge: 8 short cards (`data/forges.js`, rewritten) that go to My Worlds with `?open=` and `?kind=`. My Worlds goes straight there with one World, or shows "Pick a World" and each card's button opens that place (Open Library, Open Forge, Edit World). The anvil is the tab icon (favicon) |
| B-76 | A starter pack per genre, plus two new genres | 2026-12-05 | C0035. New genres Post-Apocalyptic and Gothic Horror (terms in `data/genres.js`, badge colours in GenreBadge). Every genre has its own pack, the same size as Fantasy: 8 spell groups of 5, 9 skill categories (39 skills), 17 items, 6 feats, 8 effects, abilities for 10 skills, 15 creature types, 14 sample characters (`data/packs/`, listed in `data/starterPacks.js`). Fantasy's pack gathers the old catalog files. A World saves its `pack` when it is made and never changes it, so switching genre later only changes the words; Worlds made before packs read as Fantasy. `CharacterLibrary.use(entries, pack)` also swaps the spell schools, skill categories, abilities (`Skill.abilityLibrary`) and creature types (`Npc.TYPES`); `usePack()` does only those, for the Library page and the Entry Designer, whose School and Category menus now read the World's groups. Each pack passed a checker script (counts, unique ids, every sample's skills, spells, items and gear exist) |
| B-71 | Forge and Roster inside a World | 2026-12-05 | C0035 (Lesson 12; parts 1 and 2 in C0033, C0034). Routes `/worlds/:worldId/forge` and `/roster`, reached from the World page (the navbar links are gone). The Forge loads the World, its Library (`CharacterLibrary.use`), then the character, saves through `CharacterCollection` (a new character's `ownerId` is you), and only the Creator sees the NPC choice. The Roster loads with gray cards, shows each character's owner and can search by Owner, and only the owner gets Edit (the rules only let the owner change a character). App.vue's in-memory roster, `saveToRoster` and `deleteFromRoster` are gone, and so is the typed User ID. 12f: a Creator's empty Roster has **Add the sample characters**, which saves the World's pack's 14 samples in one batch (`CharacterCollection.addCharacters`). Browser-tested with two accounts |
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
