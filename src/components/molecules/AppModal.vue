<script>
// Only the Modal part of Bootstrap's JavaScript (the teacher's option 3).
// It is the same copy main.js turns on, so Esc and a click on the dark
// backdrop (Bootstrap's own) and this component share one Modal object.
import { Modal } from 'bootstrap';

// The Bootstrap modal shell the whole app uses: header, body, footer.
// It owns the Bootstrap Modal object - made from its own element when it
// appears, thrown away when it is removed - so nothing else has to search
// the page for it. Based on the teacher's AppModal.
export default {
    // data:    This component's own values.
    //          bsModal = the Bootstrap object that shows and hides the modal
    //          closing = true while it closes; the template turns it into
    //                    inert, which makes the browser drop focus from
    //                    inside before Bootstrap hides it from screen readers
    //          opening = true while it slides open. Bootstrap ignores hide()
    //                    until it has finished opening (B-73)
    //          closeWhenShown = close() was called while it was opening, so
    //                    close as soon as it has finished
    data: function () {
        return {
            bsModal: null,
            closing: false,
            opening: false,
            closeWhenShown: false,
        };
    },

    // props:   Data passed in from the parent through attributes.
    //          Read them, never assign to them. They belong to the parent.
    //          id    = given by the page, so Bootstrap links can target it
    //          title = the heading at the top
    props: {
        id: { type: String, required: true },
        title: { type: String, required: true },
    },

    // emits:   closed - the modal has finished closing (the slide is over),
    //                   so a page can safely move on, e.g. to another route
    emits: ['closed'],

    // computed:    The heading's ID, built from the modal's own, so the
    //              modal can say which heading names it (aria-labelledby).
    computed: {
        titleId: function () {
            return this.id + 'Label';
        },
    },

    // methods:     open/close are for the parent to call through a ref.
    //              onShow/onShown/onHide follow Bootstrap's own events, so they
    //              run however the modal opens or closes (button, X, Esc, backdrop).
    methods: {
        open: function () {
            this.bsModal.show();
        },
        // A very fast click on Confirm or Cancel can come while the modal is
        // still sliding open, and Bootstrap would ignore it (the page did
        // the action, but the pop-up stayed open). So wait, and close as
        // soon as it has finished opening.
        close: function () {
            if (this.opening) {
                this.closeWhenShown = true;

                return;
            }

            this.bsModal.hide();
        },
        onShow: function () {
            this.closing = false;
            this.opening = true;
        },
        onShown: function () {
            this.opening = false;

            if (this.closeWhenShown) {
                this.closeWhenShown = false;
                this.bsModal.hide();
            }
        },
        onHide: function () {
            this.closing = true;
        },
        onHidden: function () {
            this.$emit('closed');
        },
    },

    // mounted:     The element exists now, so hand it to Bootstrap and
    //              listen for its open/close events. Vue's @ cannot hear
    //              these: it reads the dots in "hide.bs.modal" as modifiers.
    mounted: function () {
        this.bsModal = new Modal(this.$refs.modal);
        this.$refs.modal.addEventListener('show.bs.modal', this.onShow);
        this.$refs.modal.addEventListener('shown.bs.modal', this.onShown);
        this.$refs.modal.addEventListener('hide.bs.modal', this.onHide);
        this.$refs.modal.addEventListener('hidden.bs.modal', this.onHidden);
    },

    // beforeUnmount:   About to be removed. Clean up what mounted made.
    beforeUnmount: function () {
        this.$refs.modal.removeEventListener('show.bs.modal', this.onShow);
        this.$refs.modal.removeEventListener('shown.bs.modal', this.onShown);
        this.$refs.modal.removeEventListener('hide.bs.modal', this.onHide);
        this.$refs.modal.removeEventListener('hidden.bs.modal', this.onHidden);
        this.bsModal.dispose();
    },
};
</script>

<template>
    <!-- ref="modal" is how this component finds its own element.
        :inert comes from data; Vue adds and removes it. -->
    <div ref="modal" class="modal fade" :id="id" tabindex="-1" :aria-labelledby="titleId" aria-hidden="true"
        :inert="closing">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" :id="titleId">{{ title }}</h5>
                    <!-- close(), not data-bs-dismiss, so a click while it opens isn't lost -->
                    <button type="button" class="btn-close" aria-label="Close" @click="close"></button>
                </div>
                <div class="modal-body">
                    <slot></slot>
                </div>
                <div v-if="$slots.footer" class="modal-footer">
                    <slot name="footer"></slot>
                </div>
            </div>
        </div>
    </div>
</template>
