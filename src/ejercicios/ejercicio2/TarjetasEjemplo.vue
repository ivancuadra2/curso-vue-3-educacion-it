<template>
  <section class="ejemplos">
    <h2>Formato 1 · FakeStore API</h2>
    <TarjetaProductoFakeStore :producto="productoFakeStore" />

    <h2>Formato 2 · MockAPI</h2>
    <TarjetaProductoMockApi :producto="productoMockApi" />
  </section>
</template>

<script setup>
import TarjetaProductoFakeStore from './TarjetaProductoFakeStore.vue'
import TarjetaProductoMockApi from './TarjetaProductoMockApi.vue'

// Un producto de ejemplo de cada formato, para ver las dos tarjetas.
// Cuando traigas los datos con fetch, pasás el resultado por la prop :producto de la misma forma.
const productoFakeStore = {
  id: 1,
  title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
  price: 109.95,
  description:
    'Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday',
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
  rating: { rate: 3.9, count: 120 },
}

const productoMockApi = {
  createdAt: '2026-12-16T11:50:21.726Z',
  nombre: 'Table',
  precio: '991.00',
  descripcion:
    'The Reduced secondary synergy Hat offers reliable performance and questionable design',
  image: 'https://picsum.photos/seed/Z3O535GhTL/1458/1252',
  id: '1',
}
</script>

<style scoped>
.ejemplos {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
