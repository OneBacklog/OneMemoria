<template>
  <div class="rounded-full animate-spin flex-shrink-0" :class="[SIZE_CLASSES[size], 'border-t-transparent']" />
</template>

<script setup lang="ts">
withDefaults(defineProps<{ size?: 'sm' | 'md' | 'lg' }>(), { size: 'sm' })

const SIZE_CLASSES = {
  sm: 'w-3 h-3 border border-primary',
  md: 'w-4 h-4 border border-primary',
  lg: 'w-5 h-5 border-2 border-primary',
}
</script>
