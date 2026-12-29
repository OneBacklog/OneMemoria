<template>
  <form class="flex" @submit.prevent="addLabel">
    <label :for="inputId" class="sr-only">New Label</label>
    <input
      :id="inputId"
      v-model="name"
      type="text"
      placeholder="New Label"
      :maxlength="CONSTRAINTS.LABEL_MAX_LENGTH"
      class="flex-1 min-w-0 input-base"
      :data-autofocus="autofocus || undefined"
    >
    <button
      type="submit"
      :disabled="!name.trim()"
      class="btn btn-primary"
    >
      Add
    </button>
  </form>
</template>

<script setup lang="ts">
import type { Label } from '#shared/types/notes'

// "New Label" input with an Add button, used wherever labels can be created.
defineProps<{
  /** Focus the input when the surrounding modal opens */
  autofocus?: boolean
}>()
const emit = defineEmits<{ created: [label: Label] }>()

const { createLabel } = useLabels()
const inputId = useId()
const name = ref('')

const addLabel = async () => {
  const trimmed = name.value.trim()
  if (!trimmed) return
  const label = await createLabel(trimmed)
  if (!label) return
  name.value = ''
  emit('created', label)
}
</script>
