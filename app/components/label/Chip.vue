<template>
  <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-primary-fill text-foreground">
    {{ label.name }}
  </span>
</template>

<script setup lang="ts">
import type { Label } from '#shared/types/notes'
defineProps<{ label: Label }>()
</script>
