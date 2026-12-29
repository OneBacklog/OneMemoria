<template>
  <UiModal
    label="Manage Labels"
    panel-class="bg-surface border rounded-xl shadow-2xl w-full max-w-sm p-4"
    @close="onEscape"
  >
    <LabelCreateForm class="gap-2 mb-4" autofocus />

    <!-- Labels list (draggable) -->
    <ul class="space-y-1 max-h-72 overflow-y-auto" aria-label="Labels">
      <li
        v-for="(label, index) in localLabels"
        :key="label.id"
        :data-drag-idx="index"
        class="flex items-center gap-2 rounded-lg px-2 py-1 transition-colors"
        :class="dragOverIndex === index ? 'bg-primary/12' : 'hover:bg-foreground/8'"
        draggable="true"
        @dragstart="onDragStart(index)"
        @dragover.prevent="onDragOver(index)"
        @drop="onDrop(index)"
        @dragend="onDragEnd"
      >
        <!-- Drag handle — hidden while editing -->
        <UiIcon
          v-show="editingId !== label.id"
          name="drag-handle"
          class="w-4 h-4 text-secondary flex-shrink-0 cursor-grab active:cursor-grabbing touch-none select-none"
          @touchstart.prevent="startTouchDrag(index)"
        />

        <template v-if="editingId === label.id">
          <label :for="editInputId" class="sr-only">Label Name</label>
          <input
            :id="editInputId"
            ref="editInput"
            v-model="editName"
            :maxlength="CONSTRAINTS.LABEL_MAX_LENGTH"
            class="flex-1 min-w-0 input-base py-1"
            @keydown.enter="saveEdit(label.id)"
            @keydown.escape.prevent="editingId = null"
          >
          <button type="button" class="flex-shrink-0 text-primary hover:text-primary/80 text-sm font-medium px-2" @click="saveEdit(label.id)">Save</button>
        </template>
        <template v-else>
          <span class="flex-1 text-sm text-foreground truncate">{{ label.name }}</span>
          <button
            type="button"
            class="btn-icon-sm"
            :aria-label="`Rename ${label.name}`"
            @click="startEdit(label)"
          >
            <UiIcon name="pencil-square" class="w-4 h-4" />
          </button>
          <button
            type="button"
            class="btn-icon-sm"
            :aria-label="`Delete ${label.name}`"
            @click="confirmDelete(label)"
          >
            <UiIcon name="trash" class="w-4 h-4 text-danger" />
          </button>
        </template>
      </li>

      <li v-if="localLabels.length === 0" class="text-sm text-secondary text-center py-4">No Labels Yet</li>
    </ul>

    <button
      type="button"
      class="btn btn-ghost mt-4 w-full"
      @click="$emit('close')"
    >
      Done
    </button>

    <UiConfirmDialog
      v-if="deletingLabel"
      title="Delete Label?"
      confirm-label="Delete"
      @cancel="deletingLabel = null"
      @confirm="doDelete"
    >
      "<span class="font-medium text-foreground">{{ deletingLabel.name }}</span>" will be removed from all notes. This cannot be undone.
    </UiConfirmDialog>
  </UiModal>
</template>

<script setup lang="ts">
import type { Label } from '#shared/types/notes'

const emit = defineEmits<{ close: [] }>()

const { labels, renameLabel, deleteLabel, reorderLabels } = useLabels()

const editInputId = useId()

// Local mutable copy for drag reordering
const localLabels = ref<Label[]>([...labels.value])
watch(labels, (v) => { localLabels.value = [...v] }, { deep: true })

const editingId = ref<string | null>(null)
const editName = ref('')
const editInput = ref<HTMLInputElement[]>()
const deletingLabel = ref<Label | null>(null)

const startEdit = async (label: Label) => {
  editingId.value = label.id
  editName.value = label.name
  await nextTick()
  editInput.value?.[0]?.focus()
}

const saveEdit = async (id: string) => {
  const name = editName.value.trim()
  if (name) await renameLabel(id, name)
  editingId.value = null
}

// Escape first cancels an in-progress rename, then closes the manager
const onEscape = () => {
  if (editingId.value) editingId.value = null
  else emit('close')
}

const confirmDelete = (label: Label) => {
  editingId.value = null
  deletingLabel.value = label
}

const doDelete = async () => {
  if (!deletingLabel.value) return
  await deleteLabel(deletingLabel.value.id)
  deletingLabel.value = null
}

const { dragOverIdx: dragOverIndex, onDragStart, onDragOver, onDrop, onDragEnd, startTouchDrag } = useDragSort({
  getItems: () => localLabels.value,
  onReorder: (items) => reorderLabels(items),
})
</script>
