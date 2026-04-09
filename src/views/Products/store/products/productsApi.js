// API functions for products
import axios from 'axios'
import API_BASE from '@configs/apiConfig'

const BASE_URL = `${API_BASE}/products`

export const fetchAllProductsApi = () => axios.get(BASE_URL)
export const fetchProductByIdApi = (id) => axios.get(`${BASE_URL}/${id}`)
export const addProductApi = (product) => axios.post(`${BASE_URL}/add`, product)
export const editProductApi = (product) => axios.put(`${BASE_URL}/edit`, product)
export const removeProductApi = (id) => axios.delete(`${BASE_URL}/remove/${id}`)
