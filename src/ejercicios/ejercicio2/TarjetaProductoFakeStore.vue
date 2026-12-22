<template>
  <article class="tarjeta">
    <div class="imagen">
      <img :src="producto.image" :alt="producto.title" />
    </div>

    <div class="info">
      <span class="categoria">{{ producto.category }}</span>
      <h2>{{ producto.title }}</h2>

      <!-- rating es un objeto anidado: se accede con producto.rating.rate -->
      <p class="rating">
        ⭐ {{ producto.rating.rate }}
        <span>({{ producto.rating.count }} opiniones)</span>
      </p>

      <p class="precio">US$ {{ precioFormateado }}</p>
      <p class="descripcion">{{ producto.description }}</p>

      <button>Agregar al carrito</button>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

// Formato esperado (FakeStore API):
// {
//   id: 1,
//   title: 'Fjallraven - Foldsack No. 1 Backpack',
//   price: 109.95,                 // número, en dólares
//   description: '...',
//   category: "men's clothing",
//   image: 'https://...png',
//   rating: { rate: 3.9, count: 120 }
// }
const props = defineProps({
  producto: { type: Object, required: true },
})

// price ya viene como número: solo lo mostramos con 2 decimales
const precioFormateado = computed(() =>
  props.producto.price.toLocaleString('es-AR', { minimumFractionDigits: 2 })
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
  height: 180px;
  display: grid;
  place-items: center;
  background: #fff;
  border-radius: 8px;
}
.imagen img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain; /* las fotos de FakeStore tienen fondo blanco: que entren enteras */
}
.info {
  flex: 1;
  min-width: 220px;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.categoria {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #777;
}
.info h2 {
  margin: 0;
  font-size: 1.2rem;
}
.rating span {
  color: #777;
  font-size: 0.9rem;
}
.precio {
  font-size: 1.5rem;
  font-weight: bold;
}
.descripcion {
  font-size: 0.95rem;
}
.info button {
  align-self: flex-start;
  margin-top: 0.5rem;
  padding: 0.5rem 1rem;
  cursor: pointer;
}
</style>
