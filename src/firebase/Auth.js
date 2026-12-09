import { auth, authProvider } from '@/firebase/index.js';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import UserCollection from '@/firebase/UserCollection.js';
import WorldCollection from '@/firebase/WorldCollection.js';
import User from '@/models/User.js';

/**
 * Every Firebase Authentication call: making an account, logging in (with
 * an email and password, or with Google), and logging out. The pages never
 * call Firebase themselves.
 * App.vue hears about every log in and log out on its own, through
 * onAuthStateChanged, so nothing here has to tell it.
 */
export default class Auth {
    /**
     * Firebase's error codes, by code, in words a person can act on.
     */
    static MESSAGES = {
        'auth/email-already-in-use': 'That email already has an account. Try logging in.',
        'auth/invalid-email': 'That doesn\'t look like an email address.',
        'auth/weak-password': 'The password needs at least 6 characters.',
        'auth/invalid-credential': 'The email or password is wrong.',
        'auth/too-many-requests': 'Too many tries. Wait a minute, then try again.',
        'auth/network-request-failed': 'Could not reach the server. Check your internet connection.',
        'auth/popup-closed-by-user': 'The Google window closed before you picked an account.',
        'auth/cancelled-popup-request': 'The Google window closed before you picked an account.',
        'auth/popup-blocked': 'The browser blocked the Google window. Allow pop-ups for this site, then try again.',
        'auth/operation-not-allowed': 'Logging in with Google isn\'t turned on yet.',
    };

    /**
     * Makes an account, then saves the person's users/{uid} document.
     * Firebase logs them in as soon as the account exists.
     *
     * @param {string} displayName The name other people will see.
     * @param {string} email
     * @param {string} password
     * @returns {Promise<User>} The new User.
     */
    static async signUp(displayName, email, password) {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        const user = new User({ id: credential.user.uid, displayName: displayName, email: email });

        await Auth.setUpNewAccount(user);

        return user;
    }

    /**
     * Logs in with a Google account, in Google's own pop-up window. The
     * first time, there is no users/{uid} document yet, so it is made here
     * with the name on the Google account, the same as Sign Up would.
     * After that it is just a log in.
     *
     * @returns {Promise<User>} Who logged in.
     */
    static async logInWithGoogle() {
        const credential = await signInWithPopup(auth, authProvider);
        const googleUser = credential.user;
        const saved = await UserCollection.getUser(googleUser.uid);

        if (saved) {
            return saved;
        }

        // A Google account almost always has a name. If not, the start of
        // the email will do, and it can be changed later.
        const user = new User({
            id: googleUser.uid,
            displayName: googleUser.displayName || googleUser.email.split('@')[0],
            email: googleUser.email,
        });

        await Auth.setUpNewAccount(user);

        return user;
    }

    /**
     * What every new account gets, however it was made: its users/{uid}
     * document, and a place in Test World (for peer testing). If Test World
     * is gone the account still works, it just starts with no World, so
     * that failure is only logged.
     *
     * @param {User} user The new account.
     * @returns {Promise<void>}
     */
    static async setUpNewAccount(user) {
        await UserCollection.setUser(user);
        await WorldCollection.joinTestWorld(user.id).catch((problem) => console.error(problem));
    }

    /**
     * Logs in with an email and password. App.vue hears about it through
     * onAuthStateChanged and loads the person's user document by itself.
     *
     * @param {string} email
     * @param {string} password
     * @returns {Promise} Fails with a Firebase error if the email or password is wrong.
     */
    static logIn(email, password) {
        return signInWithEmailAndPassword(auth, email, password);
    }

    /**
     * Logs out. App.vue hears about it the same way and goes back to a blank User.
     *
     * @returns {Promise<void>}
     */
    static logOut() {
        return signOut(auth);
    }

    /**
     * Whether anyone is logged in. Waits for Firebase to finish checking
     * first (it remembers the last login, but has to look it up when the
     * app starts), so a reload doesn't count as "logged out" by mistake.
     *
     * @returns {Promise<boolean>}
     */
    static async isSignedIn() {
        await auth.authStateReady();

        return auth.currentUser !== null;
    }

    /**
     * Who is logged in, after the same wait as isSignedIn. The router's
     * Creator-only check compares it with the World's Creator.
     *
     * @returns {Promise<string|null>} The user's id, or null if nobody is.
     */
    static async currentUid() {
        await auth.authStateReady();

        return auth.currentUser ? auth.currentUser.uid : null;
    }

    /**
     * The words to show for a failed sign up or log in.
     *
     * @param {Error} error What Firebase threw. Its code is e.g. 'auth/weak-password'.
     * @returns {string}
     */
    static messageFor(error) {
        return Auth.MESSAGES[error.code] ?? 'Something went wrong. Please try again.';
    }
}