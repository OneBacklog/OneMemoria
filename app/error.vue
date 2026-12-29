<template>
  <div
    v-if="!isUnauthorized"
    class="min-h-screen flex flex-col items-center justify-center gap-3 p-4 text-center"
  >
    <p class="text-5xl font-bold text-primary">{{ error?.statusCode ?? 500 }}</p>
    <p class="text-secondary">{{ message }}</p>
    <button
      type="button"
      class="btn btn-primary mt-4"
      @click="clearError({ redirect: '/' })"
    >
      Back to Notes
    </button>
  </div>
</template>

<script setup lang="ts">
const error = useError()
const isUnauthorized = computed(() => error.value?.statusCode === 401)
const message = computed(() =>
  error.value?.statusCode === 404 ? 'Page Not Found' : 'Something Went Wrong'
)

const redirect = async () => {
  await clearError({ redirect: '/login' })
}

// Both SSR and client-side: redirect 401 to login immediately
if (isUnauthorized.value) {
  await redirect()
} else {
  onMounted(async () => {
    if (isUnauthorized.value) await redirect()
  })
}
</script>
