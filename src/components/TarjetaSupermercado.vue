
<template>
    <article :class="{ agotado: stock === 0 }">
    <h2>{{ producto.nombre }}</h2>
    <p>Total: ${{ producto.precio * cantidad }}</p>
    <button @click="">−</button>
    <span>{{ cantidad }}</span>
    <button @click="sumar"
            :disabled="cantidad === stock">+</button>
    </article>    
</template>

<script setup>

import {ref} from 'vue'
const productoInicial = { 
    nombre: 'Remera',
    precio: 100
}
const cantidad = ref(0)
const stock = ref(5)
const producto = ref(productoInicial)
const sumar = () => {
    cantidad.value = cantidad.value + 1 
    stock.value = stock.value - 1
}


</script>
<style>
.agotado {
    background-color: red;
}
</style>