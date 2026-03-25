// API functions for mouvements
import axios from 'axios'

const BASE_URL = 'http://localhost:8090/api/v1/operations'

export const fetchAllMouvementsApi = (productId) => axios.get(`${BASE_URL}/product/${productId}`)
