<template>
  <div>
    <NuxtLoadingIndicator color="var(--color-primary)" />
    <ClientOnly>
      <NuxtRouteAnnouncer />
    </ClientOnly>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
