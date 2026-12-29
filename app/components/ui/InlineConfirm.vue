<template>
  <div
    role="alertdialog"
    :aria-label="message"
    class="absolute inset-0 bg-background/85 flex flex-col items-center justify-center gap-2 rounded"
    @click.stop
  >
    <p class="text-foreground text-xs font-medium">{{ message }}</p>
    <div class="flex gap-2">
      <button
        ref="cancelButton"
        type="button"
        class="btn px-3 py-1 text-xs rounded-full bg-overlay text-foreground hover:bg-surface"
        @click.stop="emit('cancel')"
      >
        Cancel
      </button>
      <button
        type="button"
        class="btn px-3 py-1 text-xs rounded-full"
        :class="permanent ? 'btn-danger' : 'btn-primary'"
        @click.stop="emit('confirm')"
      >
        {{ confirmLabel }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
// Small confirmation overlay shown on top of an image tile.
defineProps<{ message: string; confirmLabel: string; permanent?: boolean }>()
const emit = defineEmits<{ confirm: []; cancel: [] }>()

const cancelButton = ref<HTMLButtonElement>()
onMounted(() => cancelButton.value?.focus())
useEscapeKey(() => emit('cancel'))
</script>
