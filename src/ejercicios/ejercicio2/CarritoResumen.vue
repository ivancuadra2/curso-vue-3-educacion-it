<template>
  <aside class="carrito">
    <h3>Carrito</h3>

    <!-- TODO 14: Si `items` está vacío mostrá "El carrito está vacío" (v-if).
                  Si no, mostrá la lista (v-else). -->

    <!-- TODO 15: Recorré `items` con v-for. Por cada item mostrá:
                  nombre x cantidad = $ subtotal (precio * cantidad)
                  y un botón "Quitar" que llame a quitar(item.id). -->
    <ul>
      <li v-for="producto in items">{{producto.nombre}} x {{ producto.cantidad }} = $ {{producto.precio * producto.cantidad  }} 
        <button @click="tienda.quitarProductoDelCarro(producto.id)">Quitar</button></li>
    </ul>

    <p><strong>Total: $ {{ total() }}</strong></p>
  </aside>
</template>

<script setup>
import {  useTiendaStore} from '@/stores/tienda'

const tienda = useTiendaStore()
const props = defineProps({
  items: Array})
// TODO 12: Declará la prop `items` (tipo Array, requerida).

// TODO 13: Declará el evento 'quitar'.

// TODO 17: Emití 'quitar' con el id del item.
const quitar = (id) => {}

// TODO 18: Devolvé la suma de precio * cantidad de todos los items.
//   Pista: props.items.reduce(...)
const total = () => {
  return 0
}

/* BONUS: mostrá cuántos productos hay en total en el carrito (suma de cantidades). */
</script>

<style scoped>
.carrito {
  flex: 1;
  min-width: 220px;
  border: 1px dashed #999;
  border-radius: 8px;
  padding: 0.75rem;
}
</style>
