// ** Re-export shared cart actions (handled by the registered cart reducer)
export {
  addItem,
  setSupplier,
  addCartDetails,
  removeItem,
  setCurrentStep,
  resetCart
} from '../../Cart/store/index'

// ** Redux / axios
import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'

const URL = `${BASE_URL}/purchase-cart`

// ** Add Purchase – reads items / supplier / cartInfo from shared cart state
export const addPurchase = createAsyncThunk(
  'purchases/add',
  async (_, { getState, rejectWithValue }) => {
    const stateCart = getState().cart

    // Build items array
    const items = stateCart.items.map(item => {
      if (item.newProduct) {
        return {
          newProduct: true,
          name: item.product?.name ?? null,
          price: Number(item.price) || 0,
          sellingPrice: Number(item.sellingPrice) || 0,
          quantity: Number(item.quantity) || 1
        }
      }
      return {
        newProduct: false,
        id: String(item.product?.id),
        name: item.product?.name ?? null,
        price: Number(item.price) || 0,
        sellingPrice: Number(item.sellingPrice) || 0,
        quantity: Number(item.quantity) || 1
      }
    })

    // Build supplier object — existing needs id only; new needs name/phone/city
    const supplier = stateCart.supplier.newSupplier
      ? {
          newSupplier: true,
          name: stateCart.supplier.name ?? null,
          phone: stateCart.supplier.phonenumber ?? null,
          city: stateCart.supplier.city ?? null
        }
      : {
          newSupplier: false,
          id: String(stateCart.supplier.selectedSupplier?.id),
          name: stateCart.supplier.selectedSupplier?.name ?? null
        }

    const purchase = {
      payedAmount: Number(stateCart.cartInfo.price) || 0,
      discount:    Number(stateCart.cartInfo.discount) || 0,
      date: stateCart.cartInfo.date,
      time: stateCart.cartInfo.time,
      supplier,
      items
    }

    try {
      const response = await axios.post(`${URL}/add`, purchase)
      return response.data
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Unknown error'
      return rejectWithValue(message)
    }
  }
)
