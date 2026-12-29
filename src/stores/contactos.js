import { defineStore } from 'pinia'

export const useContactosStore = defineStore('contactos', {
  state: () => ({ contactos: [], id : 1 }),
  getters: {
    cantidadDeContactos: (state) => state.contactos.length ,
  },
  actions: {
    agregarContacto(contacto) {
      this.contactos.push({...contacto, id: this.id})
      this.id++
    },
  },
})