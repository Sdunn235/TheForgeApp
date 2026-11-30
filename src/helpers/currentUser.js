/**
 * The signed-in user's id. A stand-in until the worlds branch is merged
 * with the login code. It returns the real account's id, so the sample
 * Worlds already belong to the right person. After the merge, it returns
 * the signed-in Firebase user's id instead. Every page asks here, so this
 * one function is the only thing that changes.
 *
 * @returns {string} The user id.
 */
export function currentUserId() {
    return 'us38zlVRrCWPW2HvlFzuUXykIjh2';
}