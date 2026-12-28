<template>
  <section>
    <h2>Ejercicio 2 · Tienda online</h2>
    <p v-if="cargando">Está cargando...</p>
    <button @click="contadorStore.increment" >Traer productos</button>
    <div class="tienda">
      <div class="productos">
        <h3>Productos </h3>
              {{ carrito }}

        <!-- =========================================================
             TODO 1: Recorré `productos` con v-for y renderizá un
                     <ProductoItem> por cada uno.
                     - Pasale el producto por prop:  :producto="producto"
                     - Escuchá su evento:            @agregar="agregarAlCarrito"
             ========================================================= -->
        <!-- <ProductoItem v-for="producto in productos" :producto="producto" @agregar-producto="agregarAlCarrito"/> -->
        <!-- <TarjetaProductoFakeStore v-for="producto in productos" :producto="producto" @agregar-producto="agregarAlCarrito"/> -->
        <button @click="agregarProductoALaLista">Agregar producto</button>
        <TarjetaProductoMockApi v-for="producto in productos" :producto="producto" />
        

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
import { ref, onMounted } from 'vue'
import ProductoItem from './ProductoItem.vue'
import CarritoResumen from './CarritoResumen.vue'
import TarjetaProductoFakeStore from './TarjetaProductoFakeStore.vue'
import TarjetaProductoMockApi  from './TarjetaProductoMockApi.vue'
import { obtenerProductos, crearProducto } from '../../services/productosService.js'
// import { useProductos } from '@/composables/productos.js' 
import { useTiendaStore } from  '@/stores/tienda.js'
import {useCounterStore } from '@/stores/contactos.js'
import { storeToRefs } from 'pinia'



const tienda = useTiendaStore()
const contadorStore = useCounterStore()

// const {contador, name } = storeToRefs(contadorStore)


const { productos, cargando, carrito } = storeToRefs(tienda)
const { getProductos } = tienda

// tienda.c

// const { productos, cargando} = useProductos()

onMounted(async ( ) => {
  console.log('Productos antes', productos.value)
  await getProductos()
  console.log('Productos: ', productos.value)
  
})


const agregarProductoALaLista = async () => {
  const data = {
      nombre:'Mesa',
      precio: 10,
      descripcion: 'Una Mesa linda'
    }

  const productoCreado = await crearProducto(data)
  console.log('Producto creado: ', productoCreado)
  productos.value.push(productoCreado)
}

// Cada item del carrito tiene la forma: { id, nombre, precio, cantidad }
// const carrito = ref([])

// TODO 3: Recibís el producto que emitió el hijo.
//   - Si ya está en el carrito, sumale 1 a `cantidad`.
//   - Si no está, agregalo con cantidad: 1.
//   - Restale 1 al stock del producto.
//   Pista: carrito.value.find(item => item.id === producto.id)
// const agregarAlCarrito = (producto) => {
//   console.log('Producto',producto)
//   const {nombre, id, precio} = producto
//   const itemCarrito = {
//     nombre, id, precio
//   }
//   carrito.value.push(itemCarrito)

// }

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
