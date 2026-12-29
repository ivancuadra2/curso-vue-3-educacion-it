<template>
  <section>
    
    <h2>Ejercicio 3 · Agenda de contactos</h2>
    <button @click="redirigir">Ir a ListaAlumnos</button>
    <!-- TODO 12: Escuchá el evento @crear del formulario y llamá a `agregarContacto`. -->
    <FormularioContacto />

    <p>Favoritos: {{ cantidadFavoritos() }}</p>

    <!-- =========================================================
         TODO 14: Recorré `contactos` con v-for y renderizá una
                  <TarjetaBase> por cada uno:
                  - :titulo   -> el nombre del contacto
                  - :destacada -> si es favorito
                  - @cerrar   -> eliminar(contacto.id)

         TODO 15: Dentro de la tarjeta (slot por defecto) mostrá el
                  teléfono y el email. Si el contacto no tiene email,
                  mostrá "Sin email" (v-if / v-else).

         TODO 16: En el slot "acciones" (<template #acciones>) poné un
                  botón que llame a toggleFavorito(contacto.id).
                  El texto debe ser "★ Quitar favorito" o "☆ Marcar favorito"
                  según corresponda.
         ========================================================= -->
    <TarjetaBase v-for="contacto in contactos" :titulo="contacto.nombre"/>
    <!-- {{ contactosStore.contactos }} -->

    <!-- TODO 17: Si no hay contactos, mostrá "La agenda está vacía". -->
  </section>
</template>

<script setup>
import { ref } from 'vue'
import TarjetaBase from './TarjetaBase.vue'
import FormularioContacto from './FormularioContacto.vue'
import { useRoute, useRouter } from 'vue-router'
import { useContactosStore } from '@/stores/contactos'
import {storeToRefs} from 'pinia'

const contactosStore = useContactosStore()

const { contactos } = storeToRefs(contactosStore)


// const contactos = ref([
//   { id: 1, nombre: 'Lucía Pérez', telefono: '11-5555-1111', email: 'lucia@mail.com', favorito: true },
//   { id: 2, nombre: 'Martín Gómez', telefono: '11-5555-2222', email: '', favorito: false },
//   { id: 3, nombre: 'Sofía Díaz', telefono: '11-5555-3333', email: 'sofia@mail.com', favorito: false },
// ])

const router = useRouter()

const redirigir = () => {
  router.back()
}

let proximoId = 4

// TODO 18: Agregá el contacto que llega del formulario con un id nuevo
//          y favorito: false.
const agregarContacto = (contacto) => {}

// TODO 19: Eliminá el contacto con ese id.
const eliminar = (id) => {}

// TODO 20: Invertí el valor de `favorito` del contacto con ese id.
const toggleFavorito = (id) => {}

// TODO 21: Devolvé la cantidad de contactos favoritos.
const cantidadFavoritos = () => {
  return 0
}

/* -----------------------------------------------------------
   BONUS (opcional):
   - Agregá un input de búsqueda que filtre los contactos por nombre.
   - Mostrá primero los favoritos.
   - Reutilizá <TarjetaBase> para otra cosa (ej: una tarjeta de "Ayuda")
     para comprobar que el componente es realmente genérico.
   ----------------------------------------------------------- */
</script>
