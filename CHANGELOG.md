# Changelog

All notable changes to The Forge are listed here, newest first.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [5.0.0] - 2026-12-09

Final project. Changes since Vue App 4.0 - Models & Collections (commit C0016, 2026-11-09).

The cleanup, Firebase, and login were built at home on `main`. Worlds, Find a World, and the Library were built on the work laptop on the `worlds` branch at the same time, and the two were merged on 2026-11-30. Since 2026-12-05, Worlds, join requests, and each World's Library are saved in Firebase.

### Added
- The Gallery shows every component now, the Worlds ones too (World cards, the login and sign up forms, the member list, the Library table, and the World and entry forms), each with sample data and its events shown at the top.
- A Not allowed page. A Player who opens Edit World or the Entry Designer (from a typed address or an old link) is sent there by the router, with a link back to the World.
- Empty lists say something with a little fun in it. An empty Roster says "No heroes forged yet. The anvil is cold." My Worlds, Find a World, and the Library have their own lines and say what to do next.
- An attribute chart. A character's six attributes show as a radar chart (made with Chart.js) on the Roster's character sheet, and on Character Design's attributes step, where it changes shape as you move the sliders. It uses the World's own names for the attributes.
- Small animations. Roster cards, Library rows, and World cards slide into place when a search, filter, or tab brings them in. The green "saved" banner and the Library's "can't delete" warning fade in and out. They are off if your device is set to reduce motion.
- Long World descriptions fit on the cards. My Worlds and Find a World show the first three lines, and Read more opens the whole description in a pop-up, so the cards are all the same size. Paragraphs show as paragraphs, in the pop-up and on the World's page.
- The World form asks before you leave with changes you haven't saved.
- The Creator can edit any character in their World. On the Roster, Edit in Character Design is on every card for the Creator, and on their own cards for a Player.
- A Body gear slot, between Head and the hands. Every genre's starter items have two body pieces (Fantasy has a Chain Shirt and a Leather Jerkin). A World made before today doesn't have them, but its Creator can add one in the Library with the slot set to Body.
- Players see their party. A Player's Roster shows their own characters and everyone else's in the World, so it isn't empty before they've made one. Other people's characters are read-only: no Edit or Delete.
- Shown and Hidden characters. Every character starts Shown. On the Roster, a character's owner can hide it, and the Creator can hide any character. A hidden character is only seen by its owner and the Creator, and has a Hidden from Players badge.
- The names in a World's Members list are links. Clicking one opens the Roster with only that person's characters, and an Owner chip that shows everyone again.
- Log in with Google, on the Login and Sign Up pages. The first time, it makes the account with the name on the Google account and joins Test World, the same as signing up with an email.
- A new account joins Test World as a Player as soon as it signs up, so there's a World to look at right away.
- Character Design saves the character on every step's Save, not only at the end. A reload or a closed tab loses one step at most. Leaving the page only asks first if something changed since the last save.
- Library filters. Each tab has a drop-down for each choice its entries have (a spell's school, an ability's skill, an item's slot), and the Creator can show only the entries Players see, or only the hidden ones.
- Back links: Back to Home on My Worlds, Back to My Worlds on a World's page, and Back to the Library in the Entry Designer.
- The Forge and the Roster now live inside a World. You reach them from the World's page, and characters are saved in Firebase, so they're still there after a reload or on another computer. A Player edits only their own characters. The Creator sees everyone's and is the only one who can make NPCs. The Roster shows who owns each character, can search by owner, and shows gray cards while it loads.
- Two new genres, Post-Apocalyptic and Gothic Horror. Every genre now starts with its own content, the same size as Fantasy's: its own spell groups, skill categories, items, feats, effects, abilities, creature types, and 14 sample characters. A Cyberpunk World starts with programs like Logic Bomb, a Gothic Horror World with rites like Blessed Candle, and its NPCs are corporates or vampires instead of fey. A World keeps the starter content it was made with, so switching genre later only changes the words.
- On an empty Roster, the Creator can press **Add the sample characters** to fill the World with its genre's 14 samples, all saved at once.
- Spell schools, skill categories, and abilities are in the Library now, each with its own tab, so the Creator can add, rename, hide, or delete them like any other entry. An ability says which skill it belongs to, how many skill points unlock it, and (if it needs them) an attribute score and a level. A school, category, or skill that still has something in it can't be deleted: the page says what is still in it.
- An empty Library tab gives the Creator a button to add just that tab's starter entries, so a World made before schools, categories, and abilities were in the Library can get them in one click.
- Ability points are real. A character gets 2, plus 1 every 5 levels, plus whatever an "Ability Points" feat gives (the Creator sets how many in the Entry Designer). Each ability learned uses one, the Forge shows how many are left, and you can't move on while you're over.
- Every World has its own words for the rest of the game too: spell schools, skill categories, abilities, buffs and debuffs, the six attributes, and health, mana, and stamina. A Gothic Horror World has Traditions and Disciplines, Vitality (VT) instead of HP, and Fortitude instead of Constitution. The Forge, the Roster, and the Library all use them, including the HP, MP, and SP formulas. Edit World shows the words in three groups.
- A new Home page. Under the video: what The Forge is in one line, and one button (Sign Up, or Go to My Worlds). Then three steps, and short "What you can forge" cards. Each card opens that part of one of your Worlds: straight there if you have one World, or My Worlds asks which. A Library card opens New in a World you made ("New Discipline" in a Gothic Horror World), and that Library tab in a World you play in.
- The anvil is the app's symbol: the browser tab's icon, and in the navbar in place of the words "The Forge".
- The Forge is live at https://the-forge-94c70.web.app, on Firebase Hosting. `npm run build` makes the finished site in `dist/`, and `npx firebase deploy --only hosting` puts it online. Any page's address works when typed in or reloaded, because Firebase sends every address to the app and the app picks the page.
- A footer on every page, in the navbar's purple. It stays at the bottom of the screen even on short pages, and it keeps the last button on a page (like Save) off the bottom edge. On phones it sits right on top of the bottom navbar.
- The app now connects to its own Firebase project, with a Firestore database and email + password login turned on. Users, Worlds, and join requests are saved there. The connection lives in one file (`src/firebase/index.js`), so every part of the app shares it.
- The Firebase settings are read from a `.env.local` file that git ignores, so they stay out of the repo. `.env.example` lists the names to fill in on a new computer.
- A User model and a UserCollection class. A user is saved at `users/{uid}`, using the ID Firebase gives the account, with their name and the date they joined. The email is not saved there: anyone logged in can read user documents (to show names in member lists), so the email stays with Firebase's login. Every Firestore call for users lives in UserCollection, so the pages never talk to the database themselves.
- The database rules, which Firebase checks before every read and save. Anyone logged in can see the Worlds and everyone's display name, but only you can change your own name. Only a World's Creator can change it, answer its join requests, or delete it. You can only ask to join for yourself, and only once. Players never see a Library entry the Creator hid, and only the Creator can change the Library. A Player sees their own characters and the ones the rest of the party hasn't hidden, and only the Creator can make NPCs.
- The Firebase command-line tools, installed in the project (not on the whole computer) and run with `npx`. The rules and the one search index they need live in the project (`firestore.rules`, `firestore.indexes.json`) and are sent to Firebase from there, so they are kept in git instead of typed into the Firebase website.
- The app now knows who is logged in. App.vue asks Firebase when the app starts and again on every log in and log out, keeps watching that person's user document, and hands them to every page. A reload stays logged in, because Firebase remembers the login in the browser.
- A spinner shows while the app checks who is logged in, so a logged-in person never sees a logged-out page flash first.
- A Sign Up page (`/signup`). It asks for a display name, email, password, and the password again, and the button stays off until everything is filled in and the passwords match. Signing up makes the account, saves the person's user document, logs them in, and goes to My Worlds.
- When sign up fails, the page says why in plain words ("That email already has an account. Try logging in.") instead of Firebase's error codes.
- An Auth class that holds every Firebase login call, so no page calls Firebase itself.
- A Login page (`/login`) with email and password. A wrong email or password gets one message ("The email or password is wrong.") so the page never tells a stranger which emails have accounts. Login and Sign Up link to each other.
- An account corner in the navbar. Logged out, it shows Log In and Sign Up. Logged in, it shows your name, which opens to Log out. The phone bar gets a Log in / Log out item too.
- The Forge, the Roster, and every Worlds page now need you to be logged in. A logged-out visit goes to Login, and after logging in you land on the page you wanted, or on My Worlds. Login and Sign Up send someone who is already logged in to My Worlds.
- My Worlds is in the navbar (logged-in only), next to Home.
- A character factory (CharacterFactory) that builds a Player or an NPC from saved data, based on its type. It is also ready to be Firebase's converter for characters, so loading a character from the database gives back the right kind.
- Worlds. Each World has its own name, description, genre, Creator, and Players. Roles belong to the World, not the account, so the same person can be the Creator of one World and a Player in another.
- Genre presets (Fantasy, Cyberpunk, Post-Apocalyptic, Gothic Horror, and Custom) that fill in a World's words for everything in the game, from spells and items to the attributes and HP. Every word can be renamed, and switching genre keeps the words you renamed.
- Eight components for Worlds: role and genre badges, a gray loading card, a World card, a box for renaming one term, a join request row with Approve and Turn down, the member list, and the form for making or editing a World. The form works on a copy, so Cancel changes nothing, and it asks before deleting a World.
- Characters can be saved in Firebase too, inside their World (`worlds/{id}/characters/`), through CharacterCollection. Each character remembers the account that owns it (`ownerId`). The Creator sees every character in the World, a Player sees their own and the party's shown ones, and only the Creator can make NPCs. Deleting a World deletes its characters, so the Creator may delete any character in their World.
- Characters can read from a World's own Library instead of the built-in lists (CharacterLibrary). Inside a World, a spell the Creator renamed shows renamed on every character, the + menus offer that World's entries (including ones the Creator made), and an entry the World doesn't have shows as "Removed entry".
- Worlds, join requests, and Libraries are saved in Firebase, with one class for each, like the teacher's demo: WorldCollection (`worlds/`), RequestCollection (`worlds/{id}/requests/`), and LibraryCollection (`worlds/{id}/entries/`), next to UserCollection. The pages ask these classes and never talk to the database themselves. A World or a Library entry turns itself into data to save with `toFirestore()` and is built back with `fromFirestore()`, the same as a User. A join request is saved under the asker's own ID, so each person has at most one per World, and approving one saves the request and the new Player together. Deleting a World also deletes its join requests and its Library in the same step, because Firebase doesn't delete what's stored under a document on its own.
- Every page gets who is logged in from App.vue, so each account sees its own Worlds, and players' names come from their user documents.
- A My Worlds page that lists the Worlds you create and the Worlds you play in. Gray placeholder cards show while it loads, and each World you made shows how many join requests are waiting.
- A page for each World with its genre, your role, who made it, where to go next (the Forge, the Roster, and the Library), and its members. The Library card uses the World's own words, so a World that renamed spells to "Psionics" says psionics. The Creator also sees Edit World and the join requests, and Approve or Turn down takes effect right away.
- New World and Edit World pages that share one form. Saving takes you to the World, and Delete World asks first and takes you back to My Worlds. Only a World's Creator can edit it, and anyone else is told so.
- A Find a World page. Search by a World's name or its Creator's name, or narrow the list by genre. Each World's button shows where you stand: Ask to join, Requested, or You're in. A request can only be sent once.
- My Worlds now has a Find a World button and a Requests sent list, where a request that hasn't been answered yet can be cancelled. Once the Creator approves, the World moves to Worlds I play in.
- A Library for each World, opened from the World page. It has a tab for each kind (spells, schools, skills, categories, abilities, feats, items, and effects), named with the World's own words, so a Cyberpunk World shows Programs, Gear, and Perks. Each tab has a search box. Gray placeholder rows show while it loads.
- The Creator can hide any Library entry from Players until it's ready, and can edit, duplicate, or delete entries from each row's ⋮ menu. Players see the Library read-only and never see hidden entries.
- A new World starts with its own copy of its genre's starter library: every spell, school, skill, category, ability, feat, item, and effect (147 entries). The Forge's lists stay in the code as the template, and each World's copy is saved in Firebase, where its Creator can change it without touching anyone else's World. Each copy keeps its ID from the list (`arcaneWard`), so a character's saved spells find it again. If a Creator deletes everything, a button adds the starter library back.
- The Entry Designer, where the Creator makes or edits one Library entry. Its fields change with the kind (a spell has a school, level, and cost, and an item has a slot), and a preview shows what Players will see, using the same spell card as the forge. Save stays off until the name is filled in and the numbers are in range.

### Changed
- Finish in Character Design saves the character and goes back to the World's page, which says it was saved, with a link to the Roster.
- The World form: the description box is bigger and counts up to 2,000 characters, the words to rename are in three cards (Library, Vitals, Attributes), and on a phone Cancel and Save stay on screen above the bottom bar. Pressing Enter in a box no longer saves the World.
- Buttons are smaller on a desktop screen, and the Character Type and Sort By buttons are only as wide as their words. Phones are unchanged.
- The Home video asks YouTube not to show captions, because captions made people think it had sound.
- Inside a World, the Forge is called Character Design. "The Forge" is still the app's name.
- Text boxes, drop-downs, check boxes, and outline buttons are white with a purple edge, so they stand out from the lavender cards.
- The Fantasy lists (spells, skills, items, feats, effects, abilities, and the samples) are one file, `data/packs/fantasy.js`, like the other three genres.
- A feat's and an effect's Kind is saved in the Library as `kind` (it was `featKind` and `effectKind`), the same name the Feat and Effect models read, so a Library entry hands its details to a character with nothing renamed.
- Skill IDs now end in `Combat` or `Casting` (`daggerCombat`, `evocationCasting`), so no skill shares an ID with an item. The names on screen didn't change. Every Library entry becomes a saved document named by its ID, and two documents can't share one, so the dagger skill and the Dagger item used to clash.
- Each model now keeps its own rules and labels, instead of a separate data file. A feat knows its kinds and where its slot came from, a skill knows its 1 to 100 range, an item knows its slots and how many can stack, an NPC knows its creature types, and a stat knows its name, help text, and 1 to 20 range. Before, the pages had to look these up in another file and match them by ID.
- The level range and the stat point budget now live on the character itself.
- The character now does its own HP, MP, SP, and spells known maths.
- HP, MP, and SP are now described in one place on the character (which word names it, its formula, and colors), and both the forge's sliders and the roster's badges read it. Before, the forge, the roster, and the character each kept their own list. The formula is written as data, so the same numbers work out the maximum and write the formula in the World's words.
- One watcher now keeps HP, MP, and SP under their ceilings. Before, there were three that did the same thing.
- The forge now asks the character for every change, in matching pairs (add feat / remove feat, add item / remove item, equip). Before, some buttons talked to the character and others reached past it into its lists.
- The sample characters are now built with the same character methods as the forge, so a sample can't be built differently from one made by hand.
- Saved stats and skills now keep only their ID and value. Before, every character saved its own copy of each stat's name, range, and help text.
- A character's skills, spells, items, feats, and buffs now look up their name, description, and details (spell level, item slot, buff duration) in the Library by ID. Each one keeps only its ID and its own numbers, so a change to the Library shows on every character. An entry the Library no longer has shows as "Removed entry".
- Every model now has a `toFirestore()` that hands back the plain data to save, and the character puts its parts' data together. Copying a character, switching between Player and NPC, and downloading a character all use it. Before, a hidden `toJSON()` patched the lists so `JSON.stringify` would write them correctly.
- Gear slots now save only which item is in them. The slot's name and what it accepts come from the inventory's starting slots.
- Skill categories and spell schools now look up their names in the Library, like the entries inside them.
- Buffs, debuffs, and items now hand back their own badges, the same way feats already did. An item's "worn" badge comes from the inventory, because only it knows what is equipped. Before, the forge and the Gallery each worked out the badges with their own methods.
- Every + menu is now built by the same menu builder, including the Feats menu and a skill category's ⋮. The builder can now show a "nothing left" note and choose its own wording for each choice.
- Comments now say what the code does, not what it used to be. That history lives in this changelog and in git.
- The navbar no longer has Forge and Roster links. A character belongs to a World, so you get to them from the World's page.
- A Player character no longer has a typed User ID. Every character belongs to the account that made it, and the Roster shows that account's name.
- In a World's Library and the Entry Designer, the School and Category menus list that World's own groups (a Gothic Horror World has Hemomancy and Necrology, not Evocation).
- Logging out goes Home first. If the forge asks "Leave Character Design?" and you say No, you stay on the forge and stay logged in, so unsaved work isn't lost by surprise.
- The dropdown menu has a fourth look, `navbar` (light on the dark bar), for the account menu.
- The gray loading cards and rows on the Worlds pages now show while the real database answers. Before, they showed during a pretend wait added on purpose, so the pages were ready for Firebase.
- The space above each page now comes from one rule in `app.scss`, sized from the navbar's height in `_tools.scss`. Before, every page guessed with `mt-5 pt-5`, which was a little short, so headings touched the navbar. On phones, which have no top bar, the empty space at the top is gone.

### Fixed
- Download JSON on the Roster is a real link in the ⋮ menu now, with the character's file written into its address. Before, the code made a hidden link on the page and clicked it, which the class rules count as changing the page by hand.
- A pop-up closed by Cancel, ✕ or Delete while it was still sliding open stayed open. Now it closes as soon as it has finished opening.
- After a deploy, a browser that had opened the site in the last hour kept showing the old version. The site now tells browsers to check for a newer version every time.
- My Worlds said "Your Worlds could not be loaded" the first time it opened after logging in. Login and Sign Up now wait until the app knows who logged in before going there.
- The Entry Designer's spell preview said "Removed entry · Cantrip · 0 Mana". Spells now preview like every other kind, on a card with a badge for each field ("Evocation", "Level 3", "Cost 10"), and the card is only as tall as what's on it.
- Number badges (a spell's Mana, a stat, a skill's value) were lavender on lavender cards, so they looked like plain bold text. They're white with a thin purple edge now, from one class (`badge-value`) in app.scss.
- A downloaded character file no longer depends on a workaround to write its lists. It is plain data from `toFirestore()`.
- The feat kind "Special Features" is now just "Special" everywhere. Before, the + menu said "Special Features" and the row badge said "Special".

### Removed
- The sample roster App.vue built every time the app started, with its save and delete methods. Characters come from Firebase now, and the samples are a button on the Roster.
- The character rules file (`data/character.js`). The creature types, the six stats, the level range, and the stat points moved into the Npc, Stat, and Character models.
- The formulas helper file (`helpers/formulas.js`). Its maths moved into the Character model.
- The FeatList model. Its one job (which slot a new feat takes) moved into the Character model.
- The character types lookup (`characterTypes.js`). The character factory does its job now.
- The old local storage code (`helpers/storage.js`), which had been turned off since 4.0. Characters will be saved in Firebase instead.
- The sample Worlds and Libraries (`src/api/WorldsApi.js`, `src/api/LibraryApi.js`, `data/sampleWorlds.js`) and the made-up logged-in user (`helpers/currentUser.js`). They stood in for Firebase while the pages were built, with a fake wait to show the loading placeholders. The pages read Firebase now, so the placeholders show while the real data loads.

## [4.0.0] - 2026-11-09

Vue App 4.0 - Models & Collections. Changes since Vue App 3.0 - SFC (commit C0015, 2026-10-27).

### Added
- Models for every kind of data in The Forge, in `src/models/`. Each one knows its own rules, so the pages ask it instead of working things out themselves.
- Players and NPCs are now two kinds of character (Player and Npc), built on one shared Character. A player has a User ID, and an NPC has a creature type.
- Skills, spells, items, feats, and buffs/debuffs are now models built on one shared Entry, so their name, ID, and description are written once. Each one adds only what is its own (a spell's level and mana cost, an item's slot and quantity).
- Lists now manage themselves. One shared Collection adds, removes, finds, and counts, and knows what is not picked yet. The roster, the inventory, the feats, and each skill category and spell school are all built on it.
- The roster now does its own searching, filtering, sorting, and ID numbers.
- The inventory now handles equipping. Putting an item on, taking it off, and dropping it all happen in one place.
- Every new class and function has a DocBlock comment that explains what it does, what it takes, and what it gives back.

### Changed
- The forge now builds one character instead of a dozen separate pieces of data. The page went from 1,304 to 920 lines.
- Switching between Player and NPC on the forge now changes the character into the other kind. Stats, skills, and everything else come along, but a player's User ID does not.
- The roster is now kept by the app itself while it runs, and both the forge and the roster page use that one roster.
- A new character now starts with full HP, MP, and SP.
- The roster's type badge colors and the type filters now come from the Player and NPC models instead of typed-in words.

### Removed
- Saving to the browser (local storage) is turned off for this assignment, as the teacher asked. A reload now starts over with the 14 sample characters, and anything you made is gone. It comes back when we get to factories.
- The old helper files for building entries and their labels. The models do those jobs now.

## [3.2.5] - 2026-10-27

Vue App 3.0 - SFC. Changes since Vue App 3.0 (commit C0014, 2026-10-21).

### Added
- The Forge is now a Vue app made with the Vue CLI (Vite). It runs with `npm install` and then `npm run dev`.
- Moving between Home, the Forge, and the Roster no longer reloads the page. One app shows each page in place.
- A component gallery page (`/gallery`) that shows every component on its own, from the smallest pieces up to whole sections.
- A shared "points left" badge for stat points, feat slots, and spells known. It turns red when over, amber when exactly spent, and blue when some are left.
- A shared button for learning abilities and spells. Grey means it can't be taken yet, purple means it can, and green means it's learned.
- A shared filter chip with a ✕ for the roster's search and type filters.
- A shared spell card for the Spells step, with its level, mana cost, menu, and Learn button.
- A shared collapsing section for skill categories, abilities, spell schools, and feats.
- A shared Back and Save bar for all six forge steps.
- A shared row of buttons for the roster's Character Type and Sort By.
- The browser's Back button now asks before leaving the forge, the same as the navbar does.

### Changed
- Feats now open and close like the other sections on the forge. Before, the feat list scrolled inside its own small box.
- Every component is now its own `.vue` file, with its own styles kept inside it so they can't change anything else on the page.
- The world's data (skills, abilities, spells, effects, feats, items, and the sample characters) now lives in its own files instead of inside the page code.
- The roster now reads each saved character through one shared character model, so a missing field is filled in once instead of on every card.
- Bootstrap now comes from npm instead of a link, and each part of the app loads only the Bootstrap pieces it uses.
- Saving a character you were editing now clears the character from the address bar. Before, refreshing the page loaded the old character into the new form.

### Removed
- The old three-page setup: `index.html`, `creation-character.html`, `view-characters.html`, and the 2,520-line `app.js` that ran all three.
- Styles that nothing used anymore, and two class names in the forge that did nothing.
- The compiled `forge.css` file and the separate Sass watcher. Vite builds the styles now.

### Fixed
- Clicking an item's quantity label in the inventory now selects that item's quantity box. Before, an item and a skill with the same name (Dagger) shared an ID, so the label could point at the skill's slider.
- Leaving the forge after saying yes to the pop-up no longer risks freezing the next page's scrolling. The forge now waits for the pop-up to finish closing before it leaves.

## [3.0.0] - 2026-10-21

Vue App 3.0. Changes since Vue App 2.0 (commit C0011, 2026-10-06).

### Added
- One shared navbar component for every page. It replaced six copies of the same navbar.
- One shared list component for Buffs, Debuffs, Feats, and Inventory. It replaced four hand-built copies of the same heading, + menu, and list.
- The dropdown menu component can now show a + button, headings, dividing lines, and a message when there is nothing left to pick.
- NPCs now have a creature type (Beast, Undead, Dragon, and more). New NPCs start as Unknown.
- The roster can be filtered by creature type when showing NPCs.
- The roster can be sorted by Newest.

### Changed
- Every + and ⋮ menu now uses the shared dropdown menu component: skill categories, abilities, each spell school, spell cards, buffs, debuffs, feats, items, and the roster cards. Before, five of them were hand-written.
- All four lists on the forge now look the same. Inventory's list lost its outer border to match the others.
- The forge now has one "Leave Character Design?" pop-up for every exit. Before, there were two, one for Home and one for the Roster.
- The roster's delete pop-up now uses the same shared pop-up as the save confirmation.
- Every character now gets its own number ID that never changes and is never reused. Players still have a User ID, and one user can have many characters.
- Characters can now share the same name.
- The roster search looks by Name or User ID, and the search bar is on its own row so it is longer.

### Removed
- The extra close (✕) button in the forge's navbar. Home, Roster, and The Forge already leave the page.

### Fixed
- Buffs and debuffs are now saved with the character. Before, they were lost on save.
- Saving a character after renaming it or changing its ID no longer makes a duplicate copy.
- Saving now clears the whole form. Before, some fields kept the last character's values.
- Edit from the roster now loads the right character.
- Clicking the page you are already on in the navbar does nothing. Before, it reloaded the page, which lost unsaved work on the forge.
- Closing the leave pop-up on the forge or the delete pop-up on the roster no longer causes a browser accessibility warning.
