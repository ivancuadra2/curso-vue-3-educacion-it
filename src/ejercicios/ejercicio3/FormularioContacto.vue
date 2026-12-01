<template>
  <!-- TODO 10: Al enviar el formulario llamá a `enviar` sin recargar la página
                (@submit.prevent). -->
  <form class="formulario">
    <!-- TODO 11: Conectá cada input a `nuevo` con v-model. -->
    <input placeholder="Nombre" />
    <input placeholder="Teléfono" />
    <input placeholder="Email" />
    <button>Agregar contacto</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'

// TODO 8: Declará el evento 'crear'.

const nuevo = ref({ nombre: '', telefono: '', email: '' })

// TODO 9:
//   - Si el nombre está vacío, no hagas nada.
//   - Emití 'crear' con una COPIA del contacto: { ...nuevo.value }
//   - Limpiá el formulario.
const enviar = () => {}
</script>

<style scoped>
.formulario {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}
</style>
