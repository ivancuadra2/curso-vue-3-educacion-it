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
        // console.log('Producto', carrito.value.includes(item => item.id === producto.id))
        
        if (carrito.value.some(item => item.id === producto.id)){
            const item = carrito.value.find((item) => item.id === producto.id)
            item.cantidad = item.cantidad + 1 
        }
        else {
            const {nombre, id, precio} = producto
            const itemCarrito = { nombre, id, precio, cantidad :1}
            carrito.value.push(itemCarrito ) 
        }
    }

    const quitarProductoDelCarro = (id) => {
        const item = carrito.value.find((item) => item.id === id)
        if (item.cantidad === 1 ) {
            carrito.value = carrito.value.filter(it => it.id !== id)
        } else {
            item.cantidad = item.cantidad - 1
        }
    }

    return { productos, cargando, getProductos, agregarAlCarrito, carrito, quitarProductoDelCarro}


})


