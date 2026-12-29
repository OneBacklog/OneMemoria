<template>
  <div>
    <!-- Mobile overlay — covers full screen including header -->
    <Transition name="fade">
      <div
        v-if="open === true"
        class="fixed inset-0 bg-background/80 z-20 md:hidden"
        aria-hidden="true"
        @click="$emit('close')"
      />
    </Transition>

    <!-- Sidebar — a slide-in drawer on small screens, always visible with a toggling width from md up -->
    <aside
      id="app-sidebar"
      class="fixed top-0 left-0 bottom-0 z-30 bg-surface flex flex-col overflow-hidden pt-16"
      :class="[asideCls, animated ? 'transition-[width,translate,visibility] duration-300 ease-in-out' : '']"
    >
      <!-- Fixed nav items (never scroll) -->
      <nav class="flex-shrink-0 pt-2" aria-label="Main">
        <NuxtLink v-for="item in NAV_ITEMS" :key="item.to" :to="item.to" class="nav-link">
          <div :class="innerCls($route.path === item.to)">
            <UiIcon :name="item.icon" class="nav-icon" />
            <span :class="labelCls">{{ item.label }}</span>
          </div>
        </NuxtLink>

        <!-- Divider -->
        <div class="border-t border-foreground/15 my-2 mx-3" />

        <!-- Manage Labels -->
        <button type="button" class="nav-link w-full" @click="showLabelManager = true">
          <div :class="innerCls(false)">
            <UiIcon name="pencil-square" class="nav-icon" />
            <span :class="labelCls">Manage Labels</span>
          </div>
        </button>
      </nav>

      <!-- Scrollable labels list -->
      <nav class="flex-1 overflow-y-auto overflow-x-hidden" aria-label="Labels">
        <NuxtLink
          v-for="label in labels"
          :key="label.id"
          :to="`/label/${label.id}`"
          class="nav-link"
        >
          <div :class="innerCls($route.params.id === label.id)">
            <UiIcon name="tag" class="nav-icon" />
            <span :class="[labelCls, 'truncate']">{{ label.name }}</span>
          </div>
        </NuxtLink>
      </nav>
    </aside>

    <LabelManager v-if="showLabelManager" @close="showLabelManager = false" />
  </div>
</template>

<script setup lang="ts">
import type { IconName } from '~/utils/icons'

const props = defineProps<{ open: boolean | null; animated?: boolean }>()
const emit = defineEmits<{ close: [] }>()

const NAV_ITEMS: { to: string; icon: IconName; label: string }[] = [
  { to: '/', icon: 'document', label: 'All Notes' },
  { to: '/archive', icon: 'archive', label: 'Archive' },
  { to: '/trash', icon: 'trash', label: 'Trash' },
]

const { labels } = useLabels()
const showLabelManager = ref(false)

// Lock body scroll on mobile only when sidebar is open
const isMobile = ref(false)
const updateIsMobile = () => {
  isMobile.value = isMobileViewport()
}
onMounted(updateIsMobile)
useWindowEvent('resize', updateIsMobile, { passive: true })
const isMobileSidebarOpen = computed(() => props.open === true && isMobile.value)
useBodyScrollLock(isMobileSidebarOpen)

// Close mobile sidebar on Escape
useEscapeKey(() => emit('close'), isMobileSidebarOpen)

// `invisible` keeps the closed drawer out of the tab order; from md up the sidebar only changes width
const asideCls = computed(() => [
  'w-64 md:visible md:translate-x-0',
  props.open === true ? 'visible translate-x-0' : 'invisible -translate-x-full',
  props.open === false ? 'md:w-16' : 'md:w-64',
])

const innerCls = (active: boolean) => [
  'flex items-center h-12 flex-1 mx-2 pl-[14px] pr-3 rounded-full transition-colors duration-200',
  active
    ? 'bg-primary-fill text-foreground font-semibold'
    : 'text-foreground hover:bg-foreground/8',
]

const labelCls = computed(() => [
  'text-sm whitespace-nowrap overflow-hidden transition-[max-width,opacity,margin] duration-300 ease-in-out',
  'max-w-[180px] ml-3',
  props.open === false ? 'md:max-w-0 md:ml-0 md:opacity-0' : '',
])

</script>

<style scoped>
@reference "../../assets/css/main.css";

.nav-link {
  @apply flex items-center h-12 rounded-full -outline-offset-2;
}

.nav-icon {
  @apply w-5 h-5 flex-shrink-0;
}
</style>
