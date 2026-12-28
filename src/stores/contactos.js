import { defineStore } from 'pinia'

export const useCounterStore = defineStore('contactos', {
  state: () => ({ contactos: [] }),
  getters: {
    cantidadDeContactos: (state) => state.contactos.length ,
  },
  actions: {
    agregarContacto(contacto) {
      this.contactos.push(contacto)
    },
  },
})