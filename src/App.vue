<script setup>
import { ref } from 'vue'
import TarjetaSupermercado from './components/TarjetaSupermercado.vue'
import TodoList from './components/TodoList.vue'
import ListaAlumnos from './ejercicios/ejercicio1/ListaAlumnos.vue'
import TiendaOnline from './ejercicios/ejercicio2/TiendaOnline.vue'
import AgendaContactos from './ejercicios/ejercicio3/AgendaContactos.vue'
import BasicCard from './ejercicios/ejercicio4/BasicCard.vue'

const nombre = ref('')
</script>

<!-- <template>
  <nav class="menu">
    <button :class="{ activo: vista === 'clase' }" @click="vista = 'clase'">Clase</button>
    <button :class="{ activo: vista === 'ej1' }" @click="vista = 'ej1'">Ejercicio 1</button>
    <button :class="{ activo: vista === 'ej2' }" @click="vista = 'ej2'">Ejercicio 2</button>
    <button :class="{ activo: vista === 'ej3' }" @click="vista = 'ej3'">Ejercicio 3</button>
  </nav>

  <main>
    <template v-if="vista === 'clase'">
      <TarjetaSupermercado />
      <TodoList />
    </template>    
    <ListaAlumnos v-else-if="vista === 'ej1'" />
    <TiendaOnline v-else-if="vista === 'ej2'" />
    <AgendaContactos v-else-if="vista === 'ej3'" />
  
  </main>
</template> -->

<template>
  <h1>Hello App!</h1>
  <p><strong>Current route path:</strong> {{ $route.fullPath }}</p>
  <input v-model="nombre">
  <h1>{{ nombre }}</h1>
  <nav>
    <RouterLink to="/ListaAlumnos">Go Lista de alumnos</RouterLink>
    <RouterLink to="/Tienda">Go to Tienda</RouterLink>
    <RouterLink to="/alumnos/21/Ivan">Go to Agenda</RouterLink>
  </nav>
  <main>
    <RouterView />
    
  </main>
</template>

<style scoped>
.menu {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}
.menu button {
  padding: 0.4rem 0.8rem;
  cursor: pointer;
}
.activo {
  font-weight: bold;
  outline: 2px solid hsla(160, 100%, 37%, 1);
}
</style>
