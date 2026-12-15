<template>
  <section>
    <h2>Ejercicio 2 · Tienda online</h2>

    <div class="tienda">
      <div class="productos">
        <h3>Productos</h3>
        <!-- =========================================================
             TODO 1: Recorré `productos` con v-for y renderizá un
                     <ProductoItem> por cada uno.
                     - Pasale el producto por prop:  :producto="producto"
                     - Escuchá su evento:            @agregar="agregarAlCarrito"
             ========================================================= -->
        <ProductoItem v-for="producto in productos" :producto="producto" @agregar-producto="agregarAlCarrito"/>
      </div>

      <!-- =========================================================
           TODO 2: Usá <CarritoResumen> pasándole el carrito por prop
                   (:items="carrito") y escuchá su evento @quitar.
           ========================================================= -->
      <CarritoResumen  :items="carrito"/>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import ProductoItem from './ProductoItem.vue'
import CarritoResumen from './CarritoResumen.vue'

const productos = ref([
  { id: 1, nombre: 'Remera', precio: 15000, stock: 3 },
  { id: 2, nombre: 'Pantalón', precio: 32000, stock: 1 },
  { id: 3, nombre: 'Zapatillas', precio: 85000, stock: 0 },
  { id: 4, nombre: 'Gorra', precio: 9000, stock: 5 },
])

// Cada item del carrito tiene la forma: { id, nombre, precio, cantidad }
const carrito = ref([])

// TODO 3: Recibís el producto que emitió el hijo.
//   - Si ya está en el carrito, sumale 1 a `cantidad`.
//   - Si no está, agregalo con cantidad: 1.
//   - Restale 1 al stock del producto.
//   Pista: carrito.value.find(item => item.id === producto.id)
const agregarAlCarrito = (producto) => {
  console.log('Producto',producto)
  const {nombre, id, precio} = producto
  const itemCarrito = {
    nombre, id, precio
    
  }
  carrito.value.push(itemCarrito)

}

// TODO 4: Recibís el id del item a quitar.
//   - Restale 1 a su cantidad (si llega a 0, sacalo del carrito).
//   - Devolvele 1 al stock del producto.
const quitarDelCarrito = (id) => {}
</script>

<style scoped>
.tienda {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}
.productos {
  flex: 2;
  min-width: 260px;
}
</style>
