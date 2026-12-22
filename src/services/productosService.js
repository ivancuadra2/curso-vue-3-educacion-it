import api from '../api.js'

// Servicio de productos: todos los componentes que necesiten productos
// (la tienda, la tabla, el formulario) llaman a estas funciones en vez de
// usar axios directamente. Así, si cambia el endpoint, se cambia en un solo lugar.

const RECURSO = '/productos'

// GET /productos -> lista completa
export const obtenerProductos = async () => {
  const { data } = await api.get(RECURSO)
  return data
}

// GET /productos/:id -> un producto
export const obtenerProducto = async (id) => {
  const { data } = await api.get(`${RECURSO}/${id}`)
  return data
}

// POST /productos -> crea y devuelve el producto creado (con su id nuevo)
export const crearProducto = async (producto) => {
  const { data } = await api.post(RECURSO, producto)
  return data
}

// PUT /productos/:id -> actualiza y devuelve el producto modificado
export const actualizarProducto = async (id, producto) => {
  const { data } = await api.put(`${RECURSO}/${id}`, producto)
  return data
}

export default {
  obtenerProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
}
