<template>
  <section>
    <h2>Ejercicio 1 · Listado de alumnos</h2>

    <!-- =========================================================
         PARTE A: Filtro
         TODO 1: Conectá el <select> a la variable `filtro` con v-model.
         ========================================================= -->
    <label>
      Mostrar:
      <select v-model="filtro">
        <option value="todos">Todos</option>
        <option value="aprobados">Aprobados</option>
        <option value="desaprobados">Desaprobados</option>
        <option value="ausentes">Ausentes</option>
      </select>
    </label>

    <!-- =========================================================
         PARTE B: Listado
         TODO 2: Recorré `alumnosFiltrados()` con v-for (no olvides el :key).
         TODO 3: Mostrá el nombre y la nota de cada alumno.
         TODO 4: Con v-if / v-else mostrá "Aprobado" si la nota es >= 6,
                 o "Desaprobado" en caso contrario.
                 Aplicá la clase `aprobado` o `desaprobado` según corresponda (:class).
         TODO 5: Si el alumno NO está presente, mostrá la etiqueta "Ausente"
                 (usá v-if).
         TODO 6: Agregá un botón "Eliminar" que llame a eliminar(alumno.id).
         ========================================================= -->
    <ul v-for="alumno in alumnosFiltrados()">
      <li class="aprobado">
          {{ alumno.nombre }} - {{ alumno.nota }}
      </li>
      <label v-if="!alumno.presente">Ausente</label>
      <label v-else> Presente </label> 

    </ul>
    <!-- <ul v-for="alumno in alumnos.filter(al => al.nota <= 6)">
      <li class="desaprobado">
          {{ alumno.nombre }} - {{ alumno.nota }}
      </li>
      <label v-if="!alumno.presente">Ausente</label>
    </ul> -->

    <!-- =========================================================
         TODO 7: Si `alumnosFiltrados()` está vacío, ocultá la lista y
                 mostrá el mensaje "No hay alumnos para mostrar".
                 Pista: v-if en la lista y v-else en el mensaje.
         ========================================================= -->

    <!-- =========================================================
         TODO 8: Mostrá un resumen: "Aprobados: X de Y"
         ========================================================= -->
    <p>Aprobados: ? de ?</p>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const alumnos = ref([
  { id: 1, nombre: 'Ana', nota: 8, presente: true },
  { id: 2, nombre: 'Bruno', nota: 4, presente: true },
  { id: 3, nombre: 'Carla', nota: 6, presente: false },
  { id: 4, nombre: 'Diego', nota: 10, presente: true },
  { id: 5, nombre: 'Elena', nota: 3, presente: false },
  { id: 6, nombre: 'Facundo', nota: 7, presente: true },
])

const filtro = ref('todos')

// TODO 9: Completá la función para que devuelva los alumnos según el filtro:
//   'todos'        -> todos los alumnos
//   'aprobados'    -> nota >= 6
//   'desaprobados' -> nota < 6
//   'ausentes'     -> presente === false
// Pista: usá alumnos.value.filter(...)
const alumnosFiltrados = () => {
  if (filtro.value === 'aprobados') return alumnos.value.filter(al => al.nota > 6 )
  else if (filtro.value === 'desaprobados') return alumnos.value.filter(al => al.nota <=6 )
  else if (filtro.value=== 'ausentes') return alumnos.value.filter(al => al.presente === false)
}

// TODO 10: Eliminá del array el alumno con ese id.
const eliminar = (id) => {}

// TODO 11: Devolvé la cantidad de alumnos aprobados (sobre el total, no el filtrado).
const cantidadAprobados = () => {
  return 0
}

/* -----------------------------------------------------------
   BONUS (opcional):
   - Agregá un formulario (nombre + nota) para sumar alumnos nuevos.
   - Agregá un checkbox por alumno para marcar presente/ausente.
   - Reemplazá las funciones por `computed`.
   ----------------------------------------------------------- */
</script>

<style scoped>
.aprobado {
  color: green;
}
.desaprobado {
  color: crimson;
}
.etiqueta {
  margin-left: 0.5rem;
  padding: 0 0.4rem;
  border-radius: 4px;
  background: #eee;
  font-size: 0.8rem;
}
</style>
