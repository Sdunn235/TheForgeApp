<script>
// One row of "Rename the terms": the app's word on the left, this World's
// word in the box (Spells -> Programs). Works with v-model, the same way
// ChoiceGroup does: it takes modelValue and emits update:modelValue.
export default {
    // props:   id         = links the label to its box
    //          label      = the app's own word for the term
    //          modelValue = this World's word (filled by v-model)
    props: {
        id: { type: String, required: true },
        label: { type: String, required: true },
        modelValue: { type: String, default: '' },
    },

    // emits:   update:modelValue - the Creator typed in the box
    emits: ['update:modelValue'],
};
</script>

<template>
    <!-- The placeholder shows the app's word, which is also what
        world.term() falls back to if the box is left blank. -->
    <div class="row g-2 align-items-center mb-2">
        <label :for="id" class="col-5 col-form-label">
            {{ label }} <i class="bi bi-arrow-right" aria-hidden="true"></i>
        </label>
        <div class="col-7">
            <input :id="id" type="text" class="form-control" :value="modelValue" :placeholder="label"
                @input="$emit('update:modelValue', $event.target.value)">
        </div>
    </div>
</template>