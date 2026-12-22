<script setup>
import AppLayout from './layouts/AppLayout.vue'
</script>

<template>
  <!-- Todo lo que va entre <AppLayout> y </AppLayout> se inserta en su <slot /> -->
  <AppLayout>
    <RouterView />
  </AppLayout>
</template>
