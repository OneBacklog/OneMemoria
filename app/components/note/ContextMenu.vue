<template>
  <Teleport to="body">
    <template v-if="visible">
      <!-- Backdrop (no transform wrapper — fixed must not have transformed ancestor) -->
      <div class="fixed inset-0 z-40" @mousedown="close" @contextmenu.prevent="close" />
      <Transition
        appear
        enter-active-class="transition-all duration-100 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition-all duration-75 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div
          v-if="visible"
          ref="menuEl"
          role="menu"
          aria-label="Note actions"
          class="fixed z-50 min-w-[180px] bg-overlay border rounded-xl shadow-xl py-1 origin-top-left"
          :style="{ top: `${y}px`, left: `${x}px` }"
          @click.stop
          @keydown="onMenuKeydown"
        >
          <button v-if="canCopyNote(note)" type="button" role="menuitem" class="ctx-item" @click="select(() => copyNoteContent(note))">
            <UiIcon name="clipboard" class="ctx-icon" />
            Copy to Clipboard
          </button>
          <button type="button" role="menuitem" class="ctx-item" @click="select(() => emit('add-file'))">
            <UiIcon name="paperclip" class="ctx-icon" />
            Add Images/Files
          </button>
          <button type="button" role="menuitem" class="ctx-item" @click="select(() => emit('label'))">
            <UiIcon name="tag" class="ctx-icon" />
            Set Labels
          </button>
          <div class="my-1 border-t" role="separator" />
          <button type="button" role="menuitem" class="ctx-item" @click="select(() => emit('archive'))">
            <UiIcon name="archive" class="ctx-icon" />
            Archive
          </button>
          <button type="button" role="menuitem" class="ctx-item ctx-danger" @click="select(() => emit('trash'))">
            <UiIcon name="trash" class="ctx-icon" />
            Trash
          </button>
        </div>
      </Transition>
    </template>
  </Teleport>
</template>

<script setup lang="ts">
import type { Note } from '#shared/types/notes'

const emit = defineEmits<{
  'add-file': []
  'label': []
  'archive': []
  'trash': []
}>()

defineProps<{
  note?: Note
}>()

const { canCopyNote, copyNoteContent } = useClipboard()

const visible = ref(false)
const x = ref(0)
const y = ref(0)
const menuEl = ref<HTMLElement>()
let returnFocusTo: HTMLElement | null = null

const menuItems = () => Array.from(menuEl.value?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])

const close = () => {
  if (!visible.value) return
  restoreFocus(returnFocusTo, menuEl.value)
  visible.value = false
}

const select = (action: () => void) => {
  action()
  close()
}

// Opens down and to the right of (left, top); without enough room it flips to end at (right, bottom)
const show = (left: number, top: number, right = left, bottom = top) => {
  returnFocusTo = document.activeElement as HTMLElement | null
  x.value = left
  y.value = top
  visible.value = true
  nextTick(() => {
    const menuW = menuEl.value?.offsetWidth ?? 180
    const menuH = menuEl.value?.offsetHeight ?? 200
    if (left + menuW > window.innerWidth) x.value = Math.max(0, right - menuW)
    if (top + menuH > window.innerHeight) y.value = Math.max(0, bottom - menuH)
    menuItems()[0]?.focus()
  })
}

const open = (event: MouseEvent) => show(event.clientX, event.clientY)

/** Opens next to a button; keyboard clicks have no pointer position to use */
const openAt = (anchor: HTMLElement) => {
  const { left, right, top, bottom } = anchor.getBoundingClientRect()
  show(left, bottom + 4, right, top - 4)
}

// Arrow keys move between items; Tab closes the menu like a native one
const onMenuKeydown = (e: KeyboardEvent) => {
  const items = menuItems()
  const index = items.indexOf(document.activeElement as HTMLElement)
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    const step = e.key === 'ArrowDown' ? 1 : -1
    items[(index + step + items.length) % items.length]?.focus()
  } else if (e.key === 'Tab') {
    close()
  }
}

useEscapeKey(close, visible)
onUnmounted(() => { visible.value = false })

defineExpose({ open, openAt })
</script>

<style scoped>
@reference "../../assets/css/main.css";

.ctx-item {
  @apply w-full flex items-center gap-3 px-4 py-2 text-sm text-foreground
    hover:bg-foreground/8 focus-visible:bg-foreground/8 -outline-offset-2 transition-colors cursor-pointer text-left;
}
.ctx-icon {
  @apply w-4 h-4 flex-shrink-0 text-secondary;
}
.ctx-danger,
.ctx-danger .ctx-icon {
  @apply text-danger;
}
</style>
