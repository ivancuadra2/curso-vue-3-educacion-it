<template>
  <section class="productos">
    <div class="encabezado">
      <h2>Productos</h2>
      <!-- Botón para crear: va FUERA de la tabla y lleva al formulario vacío -->
      <input placeholder="Buscar Producto" type="text" v-model="filtro">
      <button class="btn-crear" @click="crearProducto">+ Nuevo producto</button>
    </div>

    <p v-if="cargando">Cargando productos...</p>
    <p v-else-if="error" class="error">{{ error }}</p>

    <table v-else>
      <thead>
        <tr>
          <th>ID</th>
          <th>Imagen</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Descripción</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="producto in productosFiltrados" :key="producto.id">
          <td>{{ producto.id }}</td>
          <td><img :src="producto.image" :alt="producto.nombre" /></td>
          <td>{{ producto.nombre }}</td>
          <td>$ {{ formatearPrecio(producto.precio) }}</td>
          <td class="descripcion">{{ producto.descripcion }}</td>
          <td>
            <!-- Botón para editar: uno por fila, lleva al formulario con el id -->
            <button @click="editarProducto(producto.id)">Editar</button>
          </td>
        </tr>
        <tr v-if="productos.length === 0">
          <td colspan="6">No hay productos cargados.</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { obtenerProductos } from '../../services/productosService.js'
// import { useProductos} from '@/composables/productos.js'

import {useTiendaStore} from '@/stores/tienda.js'
import { storeToRefs } from 'pinia'

// useRouter() nos permite navegar desde el código (router.push)
const router = useRouter()
const tienda = useTiendaStore()
const { productos, cargando} = storeToRefs(tienda)

// const productos = ref([])
// const cargando = ref(true)
const error = ref('')
const filtro = ref('')




const productosFiltrados = computed(() => 
filtro.value === '' ? productos.value : 
productos.value.filter(
  p => p.nombre.toLowerCase().includes(filtro.value.toLowerCase())))

// Crear: vamos al formulario SIN id
const crearProducto = () => {
  router.push({ name: 'ProductoNuevo' })
}

// Editar: vamos al MISMO formulario pero CON el id en la URL
const editarProducto = (id) => {
  router.push({ name: 'ProductoEditar', params: { id } })
}

// El precio llega como texto ("991.00"): lo pasamos a número para formatearlo
const formatearPrecio = (precio) =>
  Number(precio).toLocaleString('es-AR', { minimumFractionDigits: 2 })
</script>

<style scoped>
.encabezado {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th,
td {
  border: 1px solid #ccc;
  padding: 0.5rem;
  text-align: left;
  vertical-align: middle;
}
th {
  background: #f3f3f3;
}
img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 6px;
}
.descripcion {
  max-width: 300px;
}
button {
  padding: 0.4rem 0.8rem;
  cursor: pointer;
}
.btn-crear {
  background: hsla(160, 100%, 37%, 1);
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: bold;
}
.error {
  color: #c0392b;
}
</style>
