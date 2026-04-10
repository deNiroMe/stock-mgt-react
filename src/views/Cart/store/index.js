// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// ** axios
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'

const URL = `${BASE_URL}/cart`

export const addCart = createAsyncThunk(
  'cart/add',
  async (_, { getState, rejectWithValue }) => {

    const stateCart = getState().cart

    // Prepare client object
    let client
    if (stateCart.client.newClient) {
      client = {
        newClient: true,
        id: stateCart.client.id,
        name: stateCart.client.name,
        phone: stateCart.client.phone || null,
        city: stateCart.client.city || null
      }
    } else {
      client = {
        newClient: false,
        id: stateCart.client.selectedClient.id,
        name: stateCart.client.selectedClient.name,
        phone: stateCart.client.selectedClient.phone || null,
        city: stateCart.client.selectedClient.city || null
      }
    }

    // Prepare items array
    const items = stateCart.items.map(item => ({
      price: item.price,
      quantity: item.quantity,
      id: item.product.id,
      name: item.product.name
    }))

    // Prepare cart body
    const cart = {
      payedAmount: stateCart.cartInfo.price,
      discount: Number(stateCart.cartInfo.discount) || 0,
      date: stateCart.cartInfo.date,
      time: stateCart.cartInfo.time,
      paymentMethod: stateCart.cartInfo.method,
      items,
      client
    }

    try {
      const response = await axios.post(`${URL}/add`, cart)
      return response.data
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Unknown error'
      return rejectWithValue(message)
    }
  }
)

export const editCart = createAsyncThunk(
  'cart/edit',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.patch(`${URL}/edit`, payload)
      return response.data
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Unknown error'
      return rejectWithValue(message)
    }
  }
)

export const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    client: {},
    supplier: {},
    cartInfo: {},
    currentStep: 0
  },
  reducers: {
    addItem: (state, action) => {
      console.log(action.payload)
      state.items.push(action.payload)
    },
    setClient: (state, action) => {
      console.log(action.payload)
      state.client = action.payload
    },
    setSupplier: (state, action) => {
      console.log(action.payload)
      state.supplier = action.payload
    },
    addCartDetails: (state, action) => {
      console.log(action.payload)
      state.cartInfo  = action.payload
    },
    removeItem: (state, action) => {
      state.items.splice(action.payload, 1)
    },
    setCurrentStep: (state, action) => {
      state.currentStep = action.payload
    },
    resetCart: (state) => {
      state.items = []
      state.client = {}
      state.supplier = {}
      state.cartInfo = {}
      state.currentStep = 0
    }
  }
})

export const {
  addItem,
  setClient,
  setSupplier,
  addCartDetails,
  removeItem,
  setCurrentStep,
  resetCart
} = cartSlice.actions

export default cartSlice.reducer
