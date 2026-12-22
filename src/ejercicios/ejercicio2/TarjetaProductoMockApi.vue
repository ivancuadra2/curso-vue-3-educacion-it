<template>
  <article class="tarjeta">
    <img class="imagen" :src="producto.image" :alt="producto.nombre" />

    <div class="info">
      <h2>{{ producto.nombre }}</h2>
      <p class="precio">$ {{ precioFormateado }}</p>
      <p class="descripcion">{{ producto.descripcion }}</p>
      <p class="fecha">Publicado el {{ fechaFormateada }}</p>

      <button>Agregar al carrito</button>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

// Formato esperado:
// {
//   id: '1',                               // ¡string!
//   nombre: 'Table',
//   precio: '991.00',                      // ¡string! hay que pasarlo a número
//   descripcion: '...',
//   image: 'https://picsum.photos/...',
//   createdAt: '2026-12-16T11:50:21.726Z'  // fecha en formato ISO
// }
const props = defineProps({
  producto: { type: Object, required: true },
})

// precio llega como texto ("991.00"): lo convertimos con Number() antes de formatearlo
const precioFormateado = computed(() =>
  Number(props.producto.precio).toLocaleString('es-AR', { minimumFractionDigits: 2 })
)

// createdAt es un texto ISO: con new Date() lo convertimos en fecha y lo mostramos como 16/12/2026
const fechaFormateada = computed(() =>
  new Date(props.producto.createdAt).toLocaleDateString('es-AR')
)
</script>

<style scoped>
.tarjeta {
  display: flex;
  gap: 1.5rem;
  border: 1px solid #ccc;
  border-radius: 12px;
  padding: 1.25rem;
  flex-wrap: wrap;
  max-width: 640px;
}
.imagen {
  flex: 0 0 180px;
  width: 180px;
  height: 180px;
  object-fit: cover; /* las fotos de picsum son grandes: se recortan para llenar el cuadro */
  border-radius: 8px;
}
.info {
  flex: 1;
  min-width: 220px;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.info h2 {
  margin: 0;
}
.precio {
  font-size: 1.5rem;
  font-weight: bold;
}
.fecha {
  font-size: 0.85rem;
  color: #777;
}
.info button {
  align-self: flex-start;
  margin-top: 0.5rem;
  padding: 0.5rem 1rem;
  cursor: pointer;
}
</style>
