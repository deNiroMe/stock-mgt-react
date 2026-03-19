// API functions for products
import axios from 'axios'

const BASE_URL = 'http://localhost:8090/api/v1/products'

export const fetchAllProductsApi = () => axios.get(BASE_URL)
export const fetchProductByIdApi = (id) => axios.get(`${BASE_URL}/${id}`)
export const addProductApi = (product) => axios.post(`${BASE_URL}/add`, product)
export const editProductApi = (product) => axios.put(`${BASE_URL}/edit`, product)
export const removeProductApi = (id) => axios.delete(`${BASE_URL}/remove/${id}`)
