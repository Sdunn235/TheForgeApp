<script>
import UserMenu from '@/components/molecules/UserMenu.vue';

// The navbar for every page: the top bar on large screens and the bottom bar
// on phones, drawn from one list of links. The router knows which page is
// showing. Who is logged in, and how to log out, come from App.vue by inject.
export default {
    components: {
        UserMenu,
    },

    // inject:  What App.vue provides. authUser = who is logged in (a blank
    //          User means nobody). logOut = App's method that does it.
    inject: ['authUser', 'logOut'],

    // data:    The app's pages. Only the navbar uses this list, so it lives
    //          here. label is for the top bar, shortLabel for the phone bar.
    //          signedInOnly = hidden when nobody is logged in (the router
    //          would only send them to Login).
    data: function () {
        return {
            links: [
                { id: 'home', label: 'Home', shortLabel: 'Home', to: { name: 'home' }, icon: 'bi bi-house-door' },
                { id: 'worlds', label: 'My Worlds', shortLabel: 'Worlds', to: { name: 'worlds' }, icon: 'bi bi-globe2', signedInOnly: true },
            ],
        };
    },

    computed: {
        visibleLinks: function () {
            return this.links.filter((link) => !link.signedInOnly || this.authUser.isSignedIn);
        },
    },
};
</script>

<template>
    <!-- RouterLink adds "active" (Bootstrap's highlight) and aria-current="page"
        to the link for the page that is showing, by itself. Clicking the page
        you're already on does nothing, so a click can't reload the forge and
        lose your work. Two root elements are fine in Vue 3. -->
    <nav class="navbar fixed-top navbar-expand-lg bg-primary d-none d-lg-flex" data-bs-theme="dark">
        <div class="container-fluid">
            <!-- The Forge's symbol: the same anvil as the browser tab's icon
                (public/favicon.svg). Its square is the navbar's purple, so on
                the bar only the anvil and spark show. alt is the name a
                screen reader says. -->
            <RouterLink class="navbar-brand" :to="{ name: 'home' }">
                <img class="brand-logo" src="/favicon.svg" alt="The Forge" />
            </RouterLink>

            <ul class="navbar-nav flex-row ms-auto me-3">
                <li class="nav-item" v-for="link in visibleLinks" :key="link.id">
                    <RouterLink class="nav-link px-3" active-class="active" :to="link.to">{{ link.label }}</RouterLink>
                </li>
            </ul>
            <UserMenu :user="authUser" @log-out="logOut" />
        </div>
    </nav>

    <nav class="navbar fixed-bottom bg-primary d-lg-none mobile-bottom-nav" data-bs-theme="dark">
        <div class="container-fluid">
            <ul class="navbar-nav flex-row w-100 justify-content-around">
                <li class="nav-item" v-for="link in visibleLinks" :key="link.id">
                    <RouterLink class="nav-link text-center" active-class="active" :to="link.to">
                        <i class="d-block" :class="link.icon"></i>
                        {{ link.shortLabel }}
                    </RouterLink>
                </li>
                <!-- The account item: Log in when nobody is, Log out when someone is -->
                <li class="nav-item">
                    <button v-if="authUser.isSignedIn" type="button" class="nav-link text-center" @click="logOut">
                        <i class="d-block bi bi-box-arrow-right"></i>
                        Log out
                    </button>
                    <RouterLink v-else class="nav-link text-center" active-class="active" :to="{ name: 'login' }">
                        <i class="d-block bi bi-box-arrow-in-right"></i>
                        Log in
                    </RouterLink>
                </li>
            </ul>
        </div>
    </nav>
</template>
<style scoped lang="scss">
@use "@/sass/tools" as *;

// The top bar. min-height, not height: an expanded mobile menu grows past
// 100px, and a fixed height would clip the background out from under it.
// $navbar-fixed-height lives in _tools.scss, because app.scss pads the top
// of the page by the same amount.
.fixed-top {
    min-height: $navbar-fixed-height;
}

// The symbol in place of the words "The Forge"
$brand-logo-size: 64px;

.brand-logo {
    width: $brand-logo-size;
    height: $brand-logo-size;
}

// The phone bar, shown below the lg breakpoint only. Its height lives in
// _tools.scss, because app.scss pads the bottom of the page by the same amount.
$mobile-nav-icon-size: 1.4rem;
$mobile-nav-font-size: .8rem;

.mobile-bottom-nav {
    // Fixed rather than min-height, so the page padding can match it
    height: $mobile-nav-height;
    padding-block: 0;

    .nav-link {
        // Bootstrap pads .nav-link on its own, which pushed the bar taller
        // than $mobile-nav-height and hid the bottom of the page
        padding-block: .15rem;
        font-size: $mobile-nav-font-size;
        line-height: 1.2;
    }

    .bi {
        font-size: $mobile-nav-icon-size;
    }
}
</style>
