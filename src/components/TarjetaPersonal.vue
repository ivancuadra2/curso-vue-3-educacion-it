<template>
    <h1>Tarjeta Personal</h1>
    <div>{{ nombre }}</div>
</template>

<script setup>
import { ref } from 'vue';
const nombre = ref('Ivan')

</script>