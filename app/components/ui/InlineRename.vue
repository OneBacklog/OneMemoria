<template>
  <form class="flex flex-1 min-w-0 items-center gap-2" @submit.prevent="save" @click.stop>
    <input
      ref="input"
      v-model="value"
      type="text"
      :aria-label="label"
      :maxlength="maxlength"
      class="input-base flex-1 min-w-0 rounded-md px-2 py-0.5"
      @keydown.escape.prevent="emit('cancel')"
    >
    <button type="button" class="text-sm text-secondary hover:underline" @click="emit('cancel')">Cancel</button>
    <button type="submit" class="text-sm text-primary font-medium hover:underline">Save</button>
  </form>
</template>

<script setup lang="ts">
// Replaces a name in a list row while it is being renamed. Enter saves, Escape cancels.
const props = defineProps<{
  /** Current name */
  name: string
  /** What is being renamed, e.g. "Filename"; also used in the error for an empty name */
  label: string
  maxlength?: number
}>()

const emit = defineEmits<{
  /** Trimmed, non-empty and different from the current name */
  save: [name: string]
  cancel: []
}>()

const { show: showSnackbar } = useSnackbar()
const value = ref(props.name)
const input = ref<HTMLInputElement>()
onMounted(() => input.value?.focus())

const save = () => {
  const name = value.value.trim()
  if (!name) showSnackbar(`${props.label} is Required`, 'error')
  else if (name === props.name) emit('cancel')
  else emit('save', name)
}
</script>
