<template>
    <form >
        <input v-model.trim="tarea.texto" @keyup.enter.once="guardar">
        <button @click.prevent="guardar">Guardar</button>
    </form>

<!-- {{ tareas }} -->
<div v-for="tarea in tareas" :key="tarea.id">
  <!-- <template v-show="!tarea.hecha">
{{ tarea.texto }}
  <input type="checkbox" v-model="tarea.hecha">
  </template> -->
    <BasicCard 
    :titulo="tarea.texto" 
    :hecha="tarea.hecha"
    :id-tarea="tarea.id"
     @check-yes="(idTarea) => tareaHecha(idTarea)"
     >

    </BasicCard>

</div>

</template>

<script setup>

import {ref} from 'vue'
import BasicCard from '@/ejercicios/ejercicio4/BasicCard.vue'


const tarea = ref({
    id: 1 ,
    texto : '',
    hecha: false
})

const guardar = () => {
    // console.log(tarea)
    tareas.value.push({...tarea.value})
    // A tareas.value.push(tarea.value)

    tarea.value.id++
    tarea.value.texto = ''
}

const tareaHecha = (idTarea) => {
    console.log('Id tarea', idTarea)
    // tarea.hecha = true
}
const tareas = ref([])

</script>