import { auth } from '@/firebase/index.js';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import UserCollection from '@/firebase/UserCollection.js';
import User from '@/models/User.js';

/**
 * Every Firebase Authentication call: making an account (and, next,
 * logging in and out). The pages never call Firebase themselves.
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

        await UserCollection.setUser(user);

        return user;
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
     * The words to show for a failed sign up or log in.
     *
     * @param {Error} error What Firebase threw. Its code is e.g. 'auth/weak-password'.
     * @returns {string}
     */
    static messageFor(error) {
        return Auth.MESSAGES[error.code] ?? 'Something went wrong. Please try again.';
    }
}