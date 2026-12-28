<template>
  <div class="layout">
    <header class="header">
      <h1 class="titulo">Curso Vue · Educación IT</h1>
      <!-- La clase actual sale del "meta" de la ruta (ver router/index.js) -->
      <p class="clase">▶ {{ claseActual }}</p>
      <CarritoMenu />
    </header>

    <aside class="lateral">
      <MenuLateral />
    </aside>

    <main class="contenido">
      <!-- Acá se inserta lo que se ponga entre <AppLayout> y </AppLayout> -->
      <slot />
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import MenuLateral from './MenuLateral.vue'
import CarritoMenu from './CarritoMenu.vue'

const route = useRoute()

const claseActual = computed(() => route.meta.clase ?? 'Elegí una clase del menú')
</script>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-rows: auto 1fr;
  grid-template-areas:
    'header header'
    'lateral contenido';
  min-height: 100vh;
}
.header {
  grid-area: header;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem 2rem;
  padding: 1.25rem 1.5rem;
  background: #1b1f3b;
  border-bottom: 4px solid hsla(160, 100%, 37%, 1);
  font-family: 'Press Start 2P', monospace;
}
.titulo {
  margin: 0 auto 0 0; /* empuja la clase y el carrito a la derecha */
  font-size: 1.1rem;
  line-height: 1.6;
  color: #fff;
  text-shadow: 3px 3px 0 hsla(160, 100%, 25%, 1);
}
.clase {
  margin: 0;
  font-size: 0.75rem;
  color: #ffd84d;
}
.lateral {
  grid-area: lateral;
  background: #242a4d;
}
.contenido {
  grid-area: contenido;
  padding: 2rem;
  overflow-x: auto;
}

/* En pantallas chicas el menú pasa arriba del contenido */
@media (max-width: 768px) {
  .layout {
    grid-template-columns: 1fr;
    grid-template-areas:
      'header'
      'lateral'
      'contenido';
  }
}
</style>
