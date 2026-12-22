import { ref, onMounted } from 'vue'
import { api } from '@/api'
 
export function useProductos() {
  const productos = ref([])
  const cargando = ref(true)
 
  onMounted(async () => {
    const { data } = await api.get('/productos')
    productos.value = data
    cargando.value = false
  })
 
  return { productos, cargando }
}
