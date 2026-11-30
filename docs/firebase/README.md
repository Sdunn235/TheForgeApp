# Moving Worlds onto Firebase (do this at home, after the merge)

Written 2026-11-30 on the laptop, on the `worlds` branch. The Firebase setup
(the `firebase` package, the init file, `firebase.json`, `firestore.rules`)
is in the home commits, so everything here was prepared without touching
those files. Nothing in the app reads this folder.

| File | What it is | Where it goes |
|---|---|---|
| `firestore.rules` | The full security rules: users, worlds, requests, characters, entries. Passed Firebase's rules checker. | Replaces the `firestore.rules` that `firebase.json` points to |
| `WorldsApi.firestore.js` | WorldsApi on Firestore. Same methods, arguments, and results as the sample version. `deleteWorld` also deletes the Library | Replaces `src/api/WorldsApi.js` |
| `LibraryApi.firestore.js` | LibraryApi on Firestore (the Library and the Entry Designer, B-61/B-62). Same methods as the sample version | Replaces `src/api/LibraryApi.js` |

## The Firestore layout

```
users/{uid}                          displayName, email, createdAt        (Sign Up writes this today)
worlds/{worldId}                     name, description, genre, terms, ownerId, memberIds, createdAt
worlds/{worldId}/requests/{uid}      uid, status ('pending' | 'approved'), sentAt
worlds/{worldId}/characters/{id}     ownerId, type ('player' | 'npc'), ...the character     (B-63)
worlds/{worldId}/entries/{id}        kind, name, hidden, ...the entry                       (B-61)
```

- Everything that belongs to a World lives under it, so the rules only ask
  "is this the Creator, a member, or the owner of this character?"
- A request's id **is** the asker's uid: one request per person.
- `memberIds` is the Players only. The Creator is `ownerId`.

## Steps

1. **Merge.** On the home PC: push `main`, then `git fetch` and
   `git merge origin/worlds`. Expect conflicts in `src/router/index.js` (keep
   both route lists), `BACKLOG.md`, `CHANGELOG.md`, and `CODE_GUIDE.md` (keep
   both sides; renumber backlog rows if they clash).
2. **Find the init file** the login work made (where `initializeApp` and
   `getFirestore` are). It has to export the Firestore database, e.g.
   `export const db = getFirestore(app);`.
3. **Swap WorldsApi and LibraryApi.** Copy `docs/firebase/WorldsApi.firestore.js`
   over `src/api/WorldsApi.js` and `docs/firebase/LibraryApi.firestore.js` over
   `src/api/LibraryApi.js`, then change each one's
   `import { db } from '@/firebase.js';` line to the real init file.
   (`src/data/starterLibrary.js` stays: the Library's "Add the starter
   entries" button uses it on Firestore too.)
4. **The signed-in user.** Change `src/helpers/currentUser.js` to return the
   signed-in user's uid from the login code (`auth.currentUser.uid`, or
   whatever the login code already keeps).
   **Watch out:** after a page reload, Firebase takes a moment to restore the
   sign-in, and `auth.currentUser` is `null` until it does. Wait for the first
   `onAuthStateChanged` before mounting the app (or in the router check, B-56),
   or every page will load as nobody.
5. **Rules.** Copy `docs/firebase/firestore.rules` over the project's
   `firestore.rules`, then:
   ```
   npx firebase deploy --only firestore:rules
   ```
   This also opens `users` reads to anyone signed in. The live rule today only
   lets a person read their own document, and the member lists need everyone's
   name (B-57).
6. **One index.** "My requests" (`worldsRequestedBy`) searches every World's
   `requests` at once (a collection group query), which needs a single-field
   index on `uid`. Add this to `firestore.indexes.json` and deploy with
   `npx firebase deploy --only firestore:indexes`:
   ```json
   {
     "indexes": [],
     "fieldOverrides": [
       {
         "collectionGroup": "requests",
         "fieldPath": "uid",
         "indexes": [
           { "order": "ASCENDING", "queryScope": "COLLECTION" },
           { "order": "ASCENDING", "queryScope": "COLLECTION_GROUP" }
         ]
       }
     ]
   }
   ```
   (If it's missed, the first My Worlds load fails with an error whose link
   creates the index in the console.)
7. **Retire the sample data.** Delete `src/data/sampleWorlds.js`. Nothing else
   imports it once WorldsApi and LibraryApi are swapped.
8. **Test with real accounts.** Firestore starts with no Worlds, so make them
   in the app. For a second person, sign up with Gmail's plus trick
   (`s.dunn235+player1@gmail.com`); Firebase treats it as its own account and
   the mail still arrives.
   - As yourself: New World → it shows under Worlds I create.
   - As player1: Find a World → Ask to join → it shows under Requests sent.
   - As yourself: the World page shows the request → Approve.
   - As player1: the World moves to Worlds I play in. Edit World says only the
     Creator can change it.
   - As yourself: open the new World's Library → Add the starter entries →
     hide one spell. As player1: that spell is missing, and there's no New,
     Hidden, or ⋮. Opening `/worlds/{id}/library/spell/new` by hand is refused.
   - Delete the World as yourself; its requests and Library go with it.

## Traps this avoids

- **Subcollections aren't deleted with their document.** `deleteWorld` deletes
  the requests and the Library's entries in the same batch. Add characters
  there when they exist (B-63).
- **Rules that call `get()` count document reads.** Every entry in the
  starter batch asks "is this the Creator?", which reads the World. Repeated
  reads of the same document in one request are counted once, so the batch
  should pass. If Firestore ever refuses it for too many reads, split
  `addStarterEntries` into a batch per kind.
- **An edit only writes name, description, genre, and terms.** Saving an old
  copy can't undo an approval that happened while Edit World was open, and the
  rules refuse any change to `ownerId`.
- **A query has to fit the rules.** Firestore refuses a whole query if any
  result might be off-limits; it doesn't quietly skip documents. A Player's
  Library query must include `where('hidden', '==', false)`, and a Player's
  Roster query must include `where('ownerId', '==', uid)`.
- **Timestamps.** Firestore hands back `Timestamp` objects.
  `requestFromSnapshot` turns `sentAt` into an ISO date, so the pages get what
  they got from the sample data.
