<template>
  <!-- TODO 7: Aplicá la clase `agotado` cuando el stock sea 0 (:class). -->
  <article class="producto">
    <!-- TODO 8: Mostrá nombre, precio y stock usando la prop `producto`. -->
    <h4>{{ props.producto.nombre }}</h4>
    <p>$ {{ props.producto.precio }}</p>

    <!-- TODO 9: Con v-if / v-else mostrá "Sin stock" si stock es 0,
                 o "Quedan X unidades" si hay stock. -->

    <!-- TODO 10: Al hacer click, llamá a `agregar`.
                  Deshabilitá el botón (:disabled) si no hay stock. -->
    <button @click="agregar">Agregar</button>
  </article>
</template>

<script setup>
const emit = defineEmits(['agregarProducto'])
const props = defineProps({
  producto: Object})

// TODO 5: Declará la prop `producto` (tipo Object, requerida) con defineProps.

// TODO 6: Declará el evento 'agregar' con defineEmits.

// TODO 11: Emití el evento 'agregar' mandando el producto como dato.
//   Ejemplo: emit('agregar', props.producto)
const agregar = () => {
  emit('agregarProducto', props.producto)
}
</script>

<style scoped>
.producto {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 0.75rem;
  margin-bottom: 0.75rem;
}
.agotado {
  opacity: 0.5;
}
</style>
