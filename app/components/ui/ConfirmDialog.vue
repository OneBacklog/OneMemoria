<template>
  <UiModal
    role="alertdialog"
    layer="top"
    :labelledby="titleId"
    backdrop-class="bg-background/80"
    panel-class="bg-surface border rounded-xl p-6 w-full max-w-sm shadow-2xl"
    @close="emit('cancel')"
  >
    <h2 :id="titleId" class="text-base font-semibold text-foreground mb-2">{{ title }}</h2>
    <p class="text-sm text-secondary mb-6">
      <slot />
    </p>
    <div class="flex gap-3 justify-end">
      <button
        type="button"
        data-autofocus
        class="btn btn-ghost"
        @click="emit('cancel')"
      >
        Cancel
      </button>
      <button
        type="button"
        class="btn btn-danger"
        :disabled="busy"
        @click="emit('confirm')"
      >
        {{ busy ? 'Deleting…' : confirmLabel }}
      </button>
    </div>
  </UiModal>
</template>

<script setup lang="ts">
// Destructive-action confirmation. Focus starts on Cancel so Enter never deletes by accident.
defineProps<{
  title: string
  confirmLabel: string
  busy?: boolean
}>()

const emit = defineEmits<{ confirm: []; cancel: [] }>()

const titleId = useId()
</script>
