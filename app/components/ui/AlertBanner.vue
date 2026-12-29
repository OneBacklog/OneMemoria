<template>
  <div
    :role="variant === 'info' ? 'status' : 'alert'"
    class="w-full mx-auto mb-6 max-w-[600px] flex items-center gap-3 rounded-xl px-4 py-3"
    :class="variantClasses"
  >
    <slot name="icon">
      <UiIcon name="warning" class="w-5 h-5 flex-shrink-0" />
    </slot>
    <span class="text-sm font-medium"><slot /></span>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: 'error' | 'warning' | 'info'
}>(), { variant: 'warning' })

const variantClasses = computed(() => ({
  'bg-danger/12 text-danger': props.variant === 'error',
  'bg-warning/12 text-warning': props.variant === 'warning',
  'bg-info/12 text-info': props.variant === 'info',
}))
</script>
