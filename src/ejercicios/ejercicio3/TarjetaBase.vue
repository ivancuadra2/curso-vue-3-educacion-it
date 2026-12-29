<template>
  <!-- TODO 3: Aplicá la clase `destacada` cuando la prop `destacada` sea true. -->
  <div class="tarjeta">
    <header class="tarjeta__header">
      <!-- TODO 4: Mostrá la prop `titulo`. -->
      <h4>{{ props.titulo }}</h4>

      <!-- TODO 5: Al hacer click emití el evento 'cerrar'. -->
      <button class="cerrar">✕</button>
    </header>

    <div class="tarjeta__cuerpo">
      <!-- TODO 6: Poné acá un <slot> por defecto.
                   Si el padre no manda nada, que muestre "Sin contenido". -->
    </div>

    <footer class="tarjeta__pie">
      <!-- TODO 7: Poné acá un slot con nombre "acciones". -->
    </footer>
  </div>
</template>

<script setup>
const props = defineProps(['titulo'])
// TODO 1: Declará las props:
//   - titulo:    String, requerida
//   - destacada: Boolean, por defecto false

// TODO 2: Declará el evento 'cerrar'.
</script>

<style scoped>
.tarjeta {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 0.75rem;
  margin-bottom: 0.75rem;
}
.destacada {
  border-color: gold;
  background: #fff9db;
}
.tarjeta__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.cerrar {
  border: none;
  background: transparent;
  cursor: pointer;
}
.tarjeta__pie {
  margin-top: 0.5rem;
}
</style>
