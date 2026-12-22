import { createWebHistory, createRouter } from 'vue-router'

// import ej1 from '../ejercicios/ejercicio1/ej1.vue'
import Alumnos from '../ejercicios/ejercicio1/ListaAlumnos.vue'
import Tienda from '../ejercicios/ejercicio2/TiendaOnline.vue'
import AlumnoDetalle from '../ejercicios/ejercicio3/AgendaContactos.vue'
import ProductoDetalle from '../ejercicios/ejercicio2/ProductoDetalle.vue'
import TarjetasEjemplo from '../ejercicios/ejercicio2/TarjetasEjemplo.vue'
import ProductosTabla from '../ejercicios/ejercicio5/ProductosTabla.vue'
import ProductoFormulario from '../ejercicios/ejercicio5/ProductoFormulario.vue'

// meta.clase es el texto que muestra el header del layout (AppLayout.vue)
const routes = [
  { path: '/', redirect: '/ListaAlumnos' },
  { path: '/ListaAlumnos',
    name:'ListaAlumnos',
    component: Alumnos,
    meta: { clase: 'Ejercicio 1 - Lista de alumnos' } },
  {path: '/alumnos/:id/:nombre',
    name:'AlumnoDetalle',
    component: AlumnoDetalle,
    meta: { clase: 'Ejercicio 3 - Agenda' }
  },
  { path: '/Tienda',name:'Tienda', component: Tienda, meta: { clase: 'Ejercicio 2 - Tienda online' } },
  { path: '/Tienda/producto/:id', name: 'ProductoDetalle', component: ProductoDetalle, meta: { clase: 'Ejercicio 2 - Detalle de producto' } },
  { path: '/Tienda/tarjetas', name: 'TarjetasEjemplo', component: TarjetasEjemplo, meta: { clase: 'Ejercicio 2 - Tarjetas' } },
  // Tabla de productos + formulario (el mismo componente sirve para crear y editar)
  { path: '/productos', name: 'Productos', component: ProductosTabla, meta: { clase: 'Ejercicio 5 - Productos' } },
  { path: '/productos/nuevo', name: 'ProductoNuevo', component: ProductoFormulario, meta: { clase: 'Ejercicio 5 - Nuevo producto' } },
  { path: '/productos/:id/editar', name: 'ProductoEditar', component: ProductoFormulario, meta: { clase: 'Ejercicio 5 - Editar producto' } },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})