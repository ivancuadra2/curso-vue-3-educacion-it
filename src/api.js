import axios from 'axios'
 
export const api = axios.create({
  baseURL: 'https://66b760587f7b1c6d8f1bb778.mockapi.io/api/v1/',
  // headers: { Authorization: 'Bearer TOKEN' }
})

export default api
 

