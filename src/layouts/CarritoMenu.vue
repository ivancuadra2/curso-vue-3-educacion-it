<template>
  <!-- Ejercicio 6 · Carrito en la barra superior (la consigna está en el README) -->
  <div class="carrito-menu">
    <!-- TODO 2: Al hacer click, abrí el resumen si está cerrado y cerralo si está abierto. -->
    <button @click="menuAbierto = !menuAbierto" class="boton-carrito" aria-label="Carrito">
      <!-- SVG en vez de emoji: con currentColor toma el color del botón -->
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor"
        stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M2 3h3l2.6 12h11l2.4-9H6" />
      </svg>

      <!-- TODO 7: Mostrá la cantidad de productos del carrito.
                   Si el carrito está vacío, el contador no se tiene que ver (v-if). -->
      <span class="contador">0</span>
    </button>

    <!-- TODO 3: Mostrá esta sección solo cuando el resumen esté abierto (v-if). -->
    <section v-if="menuAbierto" class="resumen">
      <h2>Tu carrito</h2>

      <!-- TODO 8: Si el carrito está vacío mostrá este mensaje (v-if).
                   Si no, mostrá la lista y el total (v-else). -->
      <p>El carrito está vacío.</p>

      <!-- TODO 9: Recorré el carrito con v-for y mostrá un <li> por producto,
                   con su nombre, cantidad y subtotal (precio * cantidad). -->
      <ul v-for="item in carrito">
        <li>
          <span class="nombre"> {{item.nombre}}x {{ item.cantidad }}</span>
          <span>$ {{ item.cantidad * item.precio }}</span>
          <button @click="tienda.quitarProductoDelCarro(item.id)"> Quitar </button>
        </li>
      </ul>

      <!-- TODO 10: Mostrá el total del carrito. -->
      <p class="total">
        <span>Total</span>
        <span>$ 0</span>
      </p>
    </section>
  </div>
</template>

<script setup>

import {ref} from 'vue'
import {  useTiendaStore} from '@/stores/tienda'
import { storeToRefs} from 'pinia'

const tienda = useTiendaStore()
const {carrito} = storeToRefs(tienda)


const menuAbierto = ref(false)
// TODO 1: Creá una variable reactiva que indique si el resumen está abierto.
//   Tiene que empezar cerrado.

// TODO 4: En stores/tienda.js, completá `agregarAlCarrito`:
//   - Si el producto ya está en el carrito, sumale 1 a `cantidad`.
//   - Si no está, agregalo con cantidad: 1.
//   Pista: carrito.value.find(item => item.id === producto.id)

// TODO 5: Traé el carrito desde el store de la tienda (stores/tienda.js).
//   Pista: useTiendaStore() y storeToRefs()

// TODO 6: Calculá la cantidad de productos y el precio total.
//   Pista: computed() y reduce(). Ojo: la API manda el precio como texto ("991.00").
//   Para pensar: ¿conviene calcularlos acá o en el store?
</script>

<style scoped>
.carrito-menu {
  position: relative; /* el resumen se ubica respecto de este div */
}
.boton-carrito {
  position: relative;
  padding: 0.3rem 0.5rem;
  line-height: 0;
  color: #fff;
  background: transparent;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
.boton-carrito:hover {
  background: rgba(255, 255, 255, 0.12);
}
.contador {
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 20px;
  padding: 0 5px;
  border-radius: 10px;
  background: #ffd84d;
  color: #1b1f3b;
  font-family: sans-serif;
  font-size: 0.75rem;
  font-weight: bold;
  line-height: 20px;
}
.resumen {
  position: absolute;
  top: calc(100% + 0.75rem);
  right: 0;
  z-index: 10;
  width: min(320px, 85vw);
  padding: 1rem;
  background: var(--color-background);
  color: var(--color-text);
  border: 1px solid var(--color-border-hover);
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  font-family: Inter, 'Segoe UI', sans-serif; /* el header usa la fuente pixelada */
  font-size: 0.95rem;
}
.resumen h2 {
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
  font-weight: bold;
}
.resumen ul {
  max-height: 50vh;
  padding: 0;
  overflow-y: auto;
  list-style: none;
}
.resumen li,
.total {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.4rem 0;
}
.nombre {
  min-width: 0;
  overflow-wrap: anywhere;
}
.resumen li span:last-child,
.total span:last-child {
  white-space: nowrap;
}
.total {
  border-top: 1px solid var(--color-border-hover);
}
.total span {
  font-weight: bold;
}
</style>
