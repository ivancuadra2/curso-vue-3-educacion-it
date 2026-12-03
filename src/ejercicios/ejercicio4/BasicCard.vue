<template>
    <section class="card">
    <header class="header">
    <div>
        {{ props.titulo }}
    </div>
    </header>
    
    <div v-if="props.hecha"> Hecha </div>
    <div v-else> Falta hacer </div>
    <button @click="checkYes"> Chek yes </button>
    <footer>
        <slot name="footer"></slot>
    </footer>
    </section>


</template>

<script setup>
const emit = defineEmits(['check-yes'])
const props = defineProps(['titulo', 'idTarea', 'hecha'])




const checkYes = () => {
    // console.log('Id tarea :', props.idTarea)
    emit("check-yes", props.idTarea)
}

</script>

<style>
.header {
    background-color: rgb(221, 201, 207);
}

</style>