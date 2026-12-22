<template>
  <section class="formulario">
    <RouterLink :to="{ name: 'Productos' }">← Volver a la tabla</RouterLink>

    <!-- El mismo formulario sirve para crear y para editar -->
    <h2>{{ esEdicion ? `Editar producto #${route.params.id}` : 'Nuevo producto' }}</h2>

    <p v-if="cargando">Cargando producto...</p>

    <form v-else @submit.prevent="guardar">
      <label>
        Nombre
        <input v-model="producto.nombre" type="text" required />
      </label>

      <label>
        Precio
        <input v-model="producto.precio" type="number" min="0" step="0.01" required />
      </label>

      <label>
        Descripción
        <textarea v-model="producto.descripcion" rows="4"></textarea>
      </label>

      <label>
        URL de la imagen
        <input v-model="producto.image" type="url" placeholder="https://..." />
      </label>

      <img v-if="producto.image" :src="producto.image" alt="Vista previa" class="preview" />

      <p v-if="error" class="error">{{ error }}</p>

      <div class="acciones">
        <button type="submit" :disabled="guardando">
          {{ guardando ? 'Guardando...' : 'Guardar' }}
        </button>
        <button type="button" @click="volver">Cancelar</button>
      </div>
    </form>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { obtenerProducto, crearProducto, actualizarProducto } from '../../services/productosService.js'

const route = useRoute()
const router = useRouter()

// Si la URL trae un id estamos editando; si no, estamos creando
const esEdicion = computed(() => Boolean(route.params.id))

// Objeto que se conecta con v-model a cada campo del formulario
const producto = ref({
  nombre: '',
  precio: '',
  descripcion: '',
  image: '',
})

// const nombre = ref ('')


watch(producto , (nuevo, viejo) => {
  console.log('Nuevo :' , nuevo)
  console.log('Viejo :', viejo)
  nuevo.nombre === '' ?  error.value = 'Tiene que escribir un nombre' : error.value = '' 
}, { deep: true } )


const cargando = ref(false)
const guardando = ref(false)
const error = ref('')

// Al editar: GET /productos/:id para precargar los campos
onMounted(async () => {
  if (!esEdicion.value) return

  cargando.value = true
  try {
    const { nombre, precio, descripcion, image } = await obtenerProducto(route.params.id)
    producto.value = { nombre, precio: Number(precio), descripcion, image }
  } catch (e) {
    console.error('Error al traer el producto:', e)
    error.value = 'No se encontró el producto.'
  } finally {
    cargando.value = false
  }
})

// Guardar: PUT si editamos, POST si creamos
const guardar = async () => {
  guardando.value = true
  error.value = ''
  try {
    if (esEdicion.value) {
      await actualizarProducto(route.params.id, producto.value)
    } else {
      await crearProducto(producto.value)
    }
    volver()
  } catch (e) {
    console.error('Error al guardar:', e)
    error.value = 'No se pudo guardar el producto.'
  } finally {
    guardando.value = false
  }
}

const volver = () => {
  router.push({ name: 'Productos' })
}
</script>

<style scoped>
.formulario {
  max-width: 520px;
}
form {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin-top: 1rem;
}
label {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-weight: bold;
}
input,
textarea {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font: inherit;
  font-weight: normal;
}
.preview {
  width: 160px;
  height: 160px;
  object-fit: cover;
  border-radius: 8px;
}
.acciones {
  display: flex;
  gap: 0.5rem;
}
button {
  padding: 0.5rem 1rem;
  cursor: pointer;
}
button[type='submit'] {
  background: hsla(160, 100%, 37%, 1);
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: bold;
}
button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.error {
  color: #c0392b;
}
</style>
