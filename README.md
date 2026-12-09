# The Forge

A character and world design tool for tabletop campaigns, cyberpunk cities,
or a video game you're designing. A Creator builds a World, renames its terms,
and fills its Library. Players join, build characters in Character Design,
and see their party on the Roster.

**Live site:** https://the-forge-94c70.web.app

WCTC Java 2 (Vue) final project, Option 3: an existing app expanded with 2x the
functionality. Turned in December 9, 2026.

## Try it

1. Sign up with an email, or log in with Google. Every new account joins
   **Test World**, so there is something to look at right away.
2. Open Test World from My Worlds. From there: **Character Design** (build a
   character in six steps), the **Roster** (your characters and your party's),
   and the **Library** (the World's spells, items, feats, and more).
3. Make your own World with **New World** on My Worlds. You are its Creator:
   pick a genre, rename its terms (Spells can be Programs), and add entries
   to its Library.
4. The **Gallery** (`/gallery`) shows every component on its own, with sample
   data.

## What it does

- **Accounts:** sign up, log in (email or Google), log out.
- **Worlds:** five genres (Fantasy, Cyberpunk, Post-Apocalyptic, Gothic
  Horror, Custom), each with its own words and starter content.
- **Roles per World:** whoever makes a World is its Creator; anyone who asks
  and is approved is a Player. One person can be both, in different Worlds.
- **Join requests:** find a World, ask to join, and the Creator approves or
  turns you down.
- **Library:** eight tabs of entries. The Creator adds, edits, and hides them
  until they're ready.
- **Characters:** built step by step with a shared point budget, saved in
  Firebase, shown or hidden from the party, with an attribute chart and a
  JSON download.

## Built with

Vue 3 (Options API, single file components), Vue Router, Vite, Bootstrap 5
customized with SCSS, Firebase (Authentication, Firestore, Hosting), and
Chart.js through vue-chartjs.

## How the code is laid out

| Folder | What's in it |
|---|---|
| `src/views/` | One file per page |
| `src/components/` | 36 components in atomic order: `atoms/`, `molecules/`, `organisms/` |
| `src/models/` | The data and its rules, with no Vue code (World, Character, Player, Npc, Stat, Inventory...) |
| `src/firebase/` | Every Firebase call, one class per collection (WorldCollection, CharacterCollection...) |
| `src/sass/` | `_tools.scss` (Bootstrap's settings) and `app.scss` (the app-wide styles) |
| `firestore.rules` | Who may read and change what in the database |

## Run it on your own computer

You need Node.js (22.18 or newer) and your own Firebase project.

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in your Firebase project's
   settings. `.env.local` is never committed.
3. `npm run dev`, then open the address it prints.

`npm run deploy` builds the site and puts it on Firebase Hosting, using the
Firebase tools installed in the project (no global install).

## More reading

- [CODE_GUIDE.md](CODE_GUIDE.md): how every piece works and why. Section 20
  is the presentation sheet (rubric points, Laws of UX, interaction design).
- [CHANGELOG.md](CHANGELOG.md): what changed in each version.
- [BACKLOG.md](BACKLOG.md): what's done and what's next.
