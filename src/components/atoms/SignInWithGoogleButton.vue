<script>
// The "Log in with Google" button, on Login and Sign Up. Google asks that
// its button look like Google's (white, a grey edge, the coloured G), so it
// doesn't use the app's purple. The same name as the teacher's demo. The
// page decides what a click does; this button only reports it.
// Google's button rules: https://developers.google.com/identity/branding-guidelines
export default {
    // props:   label    = the words, e.g. "Sign up with Google"
    //          disabled = waiting on Firebase, so it can't be clicked twice
    props: {
        label: { type: String, default: 'Log in with Google' },
        disabled: { type: Boolean, default: false },
    },

    // emits:   click - the person clicked it
    emits: ['click'],
};
</script>

<template>
    <button type="button" class="btn google-button w-100" :disabled="disabled" @click="$emit('click')">
        <!-- Google's G, in its four colours. aria-hidden: the words already say Google. -->
        <svg class="google-g" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
            <path fill="#FBBC05"
                d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg>
        {{ label }}
    </button>
</template>

<style scoped lang="scss">
// Google's colours for its button: white, a grey edge, dark grey words
$google-border: #747775;
$google-text: #1f1f1f;
$google-hover: #f2f2f2;
$google-g-size: 1.25rem;

.google-button {
    --bs-btn-bg: #fff;
    --bs-btn-color: #{$google-text};
    --bs-btn-border-color: #{$google-border};
    --bs-btn-hover-bg: #{$google-hover};
    --bs-btn-hover-color: #{$google-text};
    --bs-btn-hover-border-color: #{$google-border};
    --bs-btn-active-bg: #{$google-hover};
    --bs-btn-active-border-color: #{$google-border};
    --bs-btn-disabled-bg: #fff;
    --bs-btn-disabled-color: #{$google-text};
    --bs-btn-disabled-border-color: #{$google-border};
    display: flex;
    align-items: center;
    justify-content: center;
    gap: .75rem;
}

.google-g {
    width: $google-g-size;
    height: $google-g-size;
}
</style>
