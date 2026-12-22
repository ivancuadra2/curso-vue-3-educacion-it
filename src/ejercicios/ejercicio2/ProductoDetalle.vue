<template>
  <section class="detalle">
    <RouterLink to="/Tienda" class="volver">← Volver a la tienda</RouterLink>

    <!-- Si el id de la URL no coincide con ningún producto -->
    <p v-if="!producto" class="no-encontrado">
      No encontramos el producto con id {{ route.params.id }}.
    </p>

    <!-- Tarjeta de detalle -->
    <article v-else class="tarjeta" :class="{ agotado: producto.stock === 0 }">
      <div class="imagen">{{ producto.emoji }}</div>

      <div class="info">
        <span class="categoria">{{ producto.categoria }}</span>
        <h2>{{ producto.nombre }}</h2>
        <p class="precio">$ {{ producto.precio.toLocaleString('es-AR') }}</p>
        <p class="descripcion">{{ producto.descripcion }}</p>

        <p v-if="producto.stock === 0" class="stock sin-stock">Sin stock</p>
        <p v-else class="stock">Quedan {{ producto.stock }} unidades</p>

        <button :disabled="producto.stock === 0">Agregar al carrito</button>
      </div>
    </article>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

// useRoute() nos da la ruta actual: de ahí sacamos los parámetros de la URL.
// Para la URL /Tienda/producto/2  ->  route.params.id === '2'  (¡llega como texto!)
const route = useRoute()

// Datos de ejemplo (los mismos productos de TiendaOnline, con algunos campos extra).
const productos = [
  { id: 1, nombre: 'Remera', precio: 15000, stock: 3, categoria: 'Ropa', emoji: '👕',
    descripcion: 'Remera de algodón peinado, corte clásico. Ideal para el día a día.' },
  { id: 2, nombre: 'Pantalón', precio: 32000, stock: 1, categoria: 'Ropa', emoji: '👖',
    descripcion: 'Pantalón de jean elastizado, tiro medio.' },
  { id: 3, nombre: 'Zapatillas', precio: 85000, stock: 0, categoria: 'Calzado', emoji: '👟',
    descripcion: 'Zapatillas urbanas con suela de goma y plantilla acolchada.' },
  { id: 4, nombre: 'Gorra', precio: 9000, stock: 5, categoria: 'Accesorios', emoji: '🧢',
    descripcion: 'Gorra de gabardina con visera curva y ajuste trasero.' },
]

// computed: si cambia el id de la URL, el producto se vuelve a calcular solo.
// Convertimos el id a Number porque los params siempre son strings.
const producto = computed(() =>
  productos.find((p) => p.id === Number(route.params.id))
)
</script>

<style scoped>
.detalle {
  max-width: 640px;
}
.volver {
  display: inline-block;
  margin-bottom: 1rem;
}
.tarjeta {
  display: flex;
  gap: 1.5rem;
  border: 1px solid #ccc;
  border-radius: 12px;
  padding: 1.25rem;
  flex-wrap: wrap;
}
.imagen {
  flex: 0 0 160px;
  height: 160px;
  display: grid;
  place-items: center;
  font-size: 5rem;
  background: #f3f3f3;
  border-radius: 8px;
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
}
.precio {
  font-size: 1.5rem;
  font-weight: bold;
}
.stock {
  color: hsla(160, 100%, 30%, 1);
}
.sin-stock {
  color: #c0392b;
  font-weight: bold;
}
.info button {
  align-self: flex-start;
  margin-top: 0.5rem;
  padding: 0.5rem 1rem;
  cursor: pointer;
}
.info button:disabled {
  cursor: not-allowed;
}
.agotado .imagen {
  opacity: 0.5;
}
.no-encontrado {
  color: #c0392b;
}
</style>
