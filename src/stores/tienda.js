import { defineStore } from 'pinia'
import {ref, computed} from 'vue'
import { obtenerProductos } from '@/services/productosService'


export const useTiendaStore = defineStore('tienda', () => {
    const productos = ref([])
    const cargando = ref(false)

    const carrito = ref([])
    
    const getProductos = async () => {
        cargando.value = true 
        productos.value = await obtenerProductos()
        cargando.value = false
    }

    // const agregarAlCarrito = (producto) => {
    //     carrito.push(producto)
    // }

    const agregarAlCarrito = (producto) => {
        console.log('Producto',producto)
        const {nombre, id, precio} = producto
        const itemCarrito = { nombre, id, precio}
        carrito.value.push(itemCarrito)
    }

    return { productos, cargando, getProductos, agregarAlCarrito, carrito}


})


