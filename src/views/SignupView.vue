<script>
import AppCard from '@/components/molecules/AppCard.vue';
import SignupForm from '@/components/organisms/SignupForm.vue';
import Auth from '@/firebase/Auth.js';

// The Sign Up page. The form gathers what was typed; this page asks Auth to
// make the account, then goes Home (My Worlds, once that page exists) or
// shows what went wrong.
export default {
    components: {
        AppCard,
        SignupForm,
    },

    // data:    busy = waiting on Firebase. errorMessage = shown in the form.
    data: function () {
        return {
            busy: false,
            errorMessage: '',
        };
    },

    methods: {
        // form = { displayName, email, password } from SignupForm
        signUp: function (form) {
            this.busy = true;
            this.errorMessage = '';

            Auth.signUp(form.displayName, form.email, form.password)
                .then(() => this.$router.push({ name: 'home' }))
                .catch((error) => {
                    this.errorMessage = Auth.messageFor(error);
                })
                .finally(() => {
                    this.busy = false;
                });
        },
    },
};
</script>

<template>
    <div class="container mt-5 pt-5">
        <div class="row justify-content-center">
            <div class="col-md-8 col-lg-5">
                <AppCard title="Sign Up" description="Make an account to create Worlds and join other people's.">
                    <SignupForm :busy="busy" :error-message="errorMessage" @sign-up="signUp" />
                    <template #footer>
                        <p class="mb-0 text-center">
                            Already have an account? <RouterLink :to="{ name: 'login' }">Log in</RouterLink>
                        </p>
                    </template>
                </AppCard>
            </div>
        </div>
    </div>
</template>