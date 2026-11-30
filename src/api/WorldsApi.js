import LibraryApi from '@/api/LibraryApi.js';
import World from '@/models/World.js';
import { sampleRequests, sampleUsers, sampleWorlds } from '@/data/sampleWorlds.js';

// How long each call pretends to take. Firebase is never instant, so the
// pages are built to wait (and show their skeleton loaders) from day one.
const FAKE_DELAY_MS = 600;

// The stand-in database. structuredClone makes a deep copy (lists inside
// lists too), so the sample file never changes while the app runs.
// A reload starts it fresh, the same as the roster with storage off.
const database = {
    worlds: structuredClone(sampleWorlds),
    requests: structuredClone(sampleRequests),
    nextId: 1,
};

function wait() {
    return new Promise((resolve) => setTimeout(resolve, FAKE_DELAY_MS));
}

function removeRequest(worldId, uid) {
    const requests = database.requests[worldId] || [];
    database.requests[worldId] = requests.filter((request) => request.uid !== uid);
}

function findWorldData(id) {
    return database.worlds.find((data) => data.id === id);
}

/**
 * Every read and write for Worlds, join requests, and display names. The
 * pages only call these methods, so they never know where the data lives.
 *
 * Today it runs on the sample data above. After the merge with the login
 * code, each method's body becomes a Firestore call. The names, the
 * arguments, and what comes back stay the same, so the pages don't change.
 *
 * Every method is async, like a Firestore call. Reads hand back COPIES (a
 * new World, new request objects): a page can change what it got, and
 * nothing is saved until it calls a save method. A real database works
 * the same way. Every method is static: there is one database, so there
 * is nothing to keep per object.
 */
export default class WorldsApi {
    /**
     * @param {string} uid
     * @returns {Promise<World[]>} The Worlds this user made.
     */
    static async worldsCreatedBy(uid) {
        await wait();

        return database.worlds
            .filter((data) => data.ownerId === uid)
            .map((data) => World.fromData(data.id, data));
    }

    /**
     * @param {string} uid
     * @returns {Promise<World[]>} The Worlds this user is a Player in.
     */
    static async worldsPlayedBy(uid) {
        await wait();

        return database.worlds
            .filter((data) => data.memberIds.includes(uid))
            .map((data) => World.fromData(data.id, data));
    }

    /**
     * @param {string} id
     * @returns {Promise<World|null>} The World, or null if there isn't one.
     */
    static async getWorld(id) {
        await wait();
        const data = findWorldData(id);

        return data === undefined ? null : World.fromData(data.id, data);
    }

    /**
     * Save a World. A new one (id null) gets an id and is added. An edit
     * changes only the name, description, genre, and terms.
     *
     * @param {World} world
     * @returns {Promise<string>} The id it was saved under.
     */
    static async saveWorld(world) {
        await wait();
        const data = world.toData();

        if (world.id === null) {
            const id = 'world-' + database.nextId;
            database.nextId++;
            database.worlds.push({ ...data, id });

            return id;
        }

        const index = database.worlds.findIndex((saved) => saved.id === world.id);

        if (index === -1) {
            throw new Error('There is no World with the id ' + world.id);
        }

        // An edit only changes what the form owns. The owner and the
        // member list stay as saved, so approving someone while the
        // Creator has Edit World open can't be undone by the save.
        const saved = database.worlds[index];
        database.worlds[index] = {
            ...saved,
            name: data.name,
            description: data.description,
            genre: data.genre,
            terms: data.terms,
        };

        return world.id;
    }

    /**
     * Delete a World, its join requests, and its Library. Everything that
     * belongs to a World goes with it.
     *
     * @param {string} id
     */
    static async deleteWorld(id) {
        await wait();
        database.worlds = database.worlds.filter((data) => data.id !== id);
        delete database.requests[id];
        LibraryApi.deleteLibrary(id);
    }

    /**
     * @param {string} worldId
     * @returns {Promise<Object[]>} The requests still waiting, oldest first:
     *                              [{ uid, status, sentAt }].
     */
    static async pendingRequests(worldId) {
        await wait();

        return (database.requests[worldId] || [])
            .filter((request) => request.status === 'pending')
            .sort((first, second) => first.sentAt.localeCompare(second.sentAt))
            .map((request) => ({ ...request }));
    }

    /**
     * Let someone in: their request is marked approved and they become a
     * Player. World.addMember does the adding, so the model's rule still
     * holds here (the Creator is never added as a Player).
     *
     * @param {string} worldId
     * @param {string} uid The person who asked.
     */
    static async approveRequest(worldId, uid) {
        await wait();
        const request = (database.requests[worldId] || []).find((saved) => saved.uid === uid);
        const data = findWorldData(worldId);

        if (request === undefined || data === undefined) {
            return;
        }

        request.status = 'approved';
        const world = World.fromData(data.id, data);
        world.addMember(uid);
        data.memberIds = world.memberIds;
    }

    /**
     * Turn someone down: their request is removed, so they can ask again.
     *
     * @param {string} worldId
     * @param {string} uid The person who asked.
     */
    static async declineRequest(worldId, uid) {
        await wait();
        removeRequest(worldId, uid);
    }

    /**
     * Every World this user could look for in Find a World: all of them
     * except the ones they made. Worlds they already play in stay in the
     * list, so the page can show "You're in".
     *
     * @param {string} uid
     * @returns {Promise<World[]>}
     */
    static async worldsToFind(uid) {
        await wait();

        return database.worlds
            .filter((data) => data.ownerId !== uid)
            .map((data) => World.fromData(data.id, data));
    }

    /**
     * The Worlds this user has asked to join and is still waiting on.
     * In Firestore this is one query across every World's requests
     * (a collection group query) for requests with this uid.
     *
     * @param {string} uid
     * @returns {Promise<World[]>}
     */
    static async worldsRequestedBy(uid) {
        await wait();

        return database.worlds
            .filter((data) => (database.requests[data.id] || [])
                .some((request) => request.uid === uid && request.status === 'pending'))
            .map((data) => World.fromData(data.id, data));
    }

    /**
     * Ask to join a World. One request per person: in Firestore the
     * request's id is the asker's uid, so asking twice can't make two.
     * Does nothing for someone already in (or the Creator), or for a
     * request that is already waiting. A request turned down earlier was
     * removed, so asking again starts fresh.
     *
     * @param {string} worldId
     * @param {string} uid The person asking.
     */
    static async sendRequest(worldId, uid) {
        await wait();
        const data = findWorldData(worldId);

        if (data === undefined) {
            throw new Error('There is no World with the id ' + worldId);
        }

        const world = World.fromData(data.id, data);
        const requests = database.requests[worldId] || [];
        const waiting = requests.some((request) => request.uid === uid && request.status === 'pending');

        if (world.isMember(uid) || waiting) {
            return;
        }

        database.requests[worldId] = [
            ...requests.filter((request) => request.uid !== uid),
            { uid, status: 'pending', sentAt: new Date().toISOString() },
        ];
    }

    /**
     * Take back a request that hasn't been answered yet.
     *
     * @param {string} worldId
     * @param {string} uid The person who asked.
     */
    static async cancelRequest(worldId, uid) {
        await wait();
        removeRequest(worldId, uid);
    }

    /**
     * Look up display names, because a World only keeps user ids. Reads
     * displayName from each user's document, the same field Sign Up saves
     * in Firestore.
     *
     * @param {string[]} uids
     * @returns {Promise<Object>} Names by user id: { 'seed-hagrid': 'hagrid' }.
     */
    static async displayNames(uids) {
        await wait();
        const names = {};

        for (const uid of uids) {
            const user = sampleUsers[uid];
            names[uid] = user === undefined ? 'Unknown player' : user.displayName;
        }

        return names;
    }
}