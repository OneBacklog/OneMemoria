<template>
  <UiModal
    label="Set Labels"
    panel-class="bg-surface rounded-xl shadow-xl border p-4 w-80 max-h-[90vh] overflow-y-auto"
    @close="$emit('close')"
  >
    <label :for="searchId" class="sr-only">Search Labels</label>
    <input
      :id="searchId"
      v-model="search"
      type="text"
      placeholder="Search Labels"
      class="w-full input-base mb-2"
      data-autofocus
    >

    <!-- A newly created label is selected straight away -->
    <LabelCreateForm class="gap-1.5 mb-2" @created="(label) => select([...localSelected, label.id])" />

    <div class="space-y-1 max-h-56 overflow-y-auto">
      <button
        v-for="label in filteredLabels"
        :key="label.id"
        type="button"
        role="checkbox"
        :aria-checked="localSelected.includes(label.id)"
        class="flex items-center gap-2 w-full px-2 py-1.5 rounded-lg hover:bg-foreground/8 -outline-offset-2 text-left"
        @click="toggle(label.id)"
      >
        <span
          class="check-box w-4 h-4 border-2"
          :class="localSelected.includes(label.id) ? 'check-box-checked' : ''"
        >
          <UiIcon v-if="localSelected.includes(label.id)" name="check" class="w-3 h-3" />
        </span>
        <span class="text-sm text-foreground truncate">{{ label.name }}</span>
      </button>
      <div v-if="filteredLabels.length === 0" class="text-xs text-secondary text-center py-2" role="status">No Labels Found</div>
    </div>
    <button
      type="button"
      class="btn btn-ghost mt-2 w-full"
      @click="$emit('close')"
    >
      Done
    </button>
  </UiModal>
</template>

<script setup lang="ts">
const props = defineProps<{ selectedIds: string[] }>()
const emit = defineEmits<{ update: [ids: string[]]; close: [] }>()

const { labels } = useLabels()
const searchId = useId()
const search = ref('')
const localSelected = ref([...props.selectedIds])

const filteredLabels = computed(() =>
  labels.value.filter((l) => l.name.toLowerCase().includes(search.value.toLowerCase()))
)

const select = (ids: string[]) => {
  localSelected.value = ids
  emit('update', ids)
}

const toggle = (id: string) => {
  select(localSelected.value.includes(id)
    ? localSelected.value.filter((i) => i !== id)
    : [...localSelected.value, id])
}
</script>
