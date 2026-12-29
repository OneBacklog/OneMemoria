<template>
  <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-primary/10 text-primary">
    {{ label.name }}
  </span>
</template>

<script setup lang="ts">
import type { Label } from '#shared/types/notes'
defineProps<{ label: Label }>()
</script>
