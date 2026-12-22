<template>
  <nav class="menu-lateral">
    <!-- RouterLink agrega la clase "router-link-active" a la opción de la página actual -->
    <RouterLink v-for="opcion in opciones" :key="opcion.ruta" :to="opcion.ruta" class="opcion">
      <span class="icono">{{ opcion.icono }}</span>
      {{ opcion.texto }}
    </RouterLink>
  </nav>
</template>

<script setup>
import { obtenerOpcionesMenu } from '../services/menuService.js'

const opciones = obtenerOpcionesMenu()
</script>

<style scoped>
.menu-lateral {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem 0.75rem;
}
.opcion {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 0.8rem;
  border-radius: 8px;
  color: #d7e3f4;
}
.opcion:hover {
  background: rgba(255, 255, 255, 0.08);
}
.router-link-active {
  background: hsla(160, 100%, 37%, 1);
  color: #fff;
  font-weight: bold;
}
.icono {
  font-size: 1.1rem;
}
</style>
