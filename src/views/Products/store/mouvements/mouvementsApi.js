// API functions for mouvements
import axios from 'axios'
import API_BASE from '@configs/apiConfig'

const BASE_URL = `${API_BASE}/operations`

export const fetchAllMouvementsApi = (productId) => axios.get(`${BASE_URL}/product/${productId}`)
