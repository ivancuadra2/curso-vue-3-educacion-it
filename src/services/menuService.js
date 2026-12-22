// Servicio del menú lateral: acá se definen las opciones del menú.
// Para agregar una sección nueva, sumá un objeto a esta lista
// (y su ruta en router/index.js).

const opcionesMenu = [
  { texto: 'Lista de alumnos', ruta: '/ListaAlumnos', icono: '🎓' },
  { texto: 'Tienda', ruta: '/Tienda', icono: '🛒' },
  { texto: 'Agenda', ruta: '/alumnos/21/Ivan', icono: '📇' },
  { texto: 'Productos', ruta: '/productos', icono: '📦' },
]

export const obtenerOpcionesMenu = () => opcionesMenu

export default { obtenerOpcionesMenu }
