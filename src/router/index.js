import { createWebHistory, createRouter } from 'vue-router'

// import ej1 from '../ejercicios/ejercicio1/ej1.vue'
import Alumnos from '../ejercicios/ejercicio1/ListaAlumnos.vue'
import Tienda from '../ejercicios/ejercicio2/TiendaOnline.vue'
import AlumnoDetalle from '../ejercicios/ejercicio3/AgendaContactos.vue'

const routes = [
  { path: '/ListaAlumnos', 
    name:'ListaAlumnos',
    component: Alumnos },
  {path: '/alumnos/:id/:nombre',
    name:'AlumnoDetalle',
    component: AlumnoDetalle
  },  
  { path: '/Tienda',name:'Tienda', component: Tienda },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})