<template>
  <header class="fixed top-0 left-0 right-0 h-16 bg-surface border-b z-40 flex items-center">
    <!-- Left: hamburger, always w-16 -->
    <div class="w-16 flex-shrink-0 flex items-center justify-center">
      <button
        type="button"
        class="toolbar-btn w-10 h-10"
        aria-label="Toggle Menu"
        aria-controls="app-sidebar"
        @click="$emit('toggle-sidebar')"
      >
        <UiIcon name="menu" class="w-6 h-6" />
      </button>
    </div>

    <!-- Brand: the name is hidden on small screens to leave room for search -->
    <NuxtLink to="/" class="flex items-center gap-2 flex-shrink-0 rounded-lg" aria-label="OneMemoria, All Notes">
      <img src="/logo.svg" alt="" class="w-9 h-9">
      <span class="hidden md:inline text-lg font-semibold">OneMemoria</span>
    </NuxtLink>

    <!-- Search bar: fills the remaining space on small screens, capped + centered on large -->
    <div class="flex-1 min-w-0 px-3 md:px-6">
      <AppSearchBar class="w-full max-w-[600px] mx-auto" />
    </div>
  </header>
</template>

<script setup lang="ts">
defineEmits<{ 'toggle-sidebar': [] }>()
</script>
