// Thunks for products
import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  fetchAllProductsApi,
  fetchProductByIdApi,
  addProductApi,
  editProductApi,
  removeProductApi
} from './productsApi'

export const fetchAllProducts = createAsyncThunk(
  'products/fetchAllProducts',
  async () => {
    const response = await fetchAllProductsApi()
    return {
      products: response.data,
      total: response.data.length,
      filteredTotal: response.data.length,
      filteredProducts: response.data.slice(0, 10)
    }
  }
)

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id) => {
    const response = await fetchProductByIdApi(id)
    let product = response.data
    if (!product.suppliers) product.suppliers = []
    return { selectedProduct: product }
  }
)

export const addProduct = createAsyncThunk(
  'products/addProduct',
  async (product, { dispatch, rejectWithValue }) => {
    try {
      const response = await addProductApi(product)
      dispatch(fetchAllProducts())
      return { product: response.data, showError: false }
    } catch (e) {
      return rejectWithValue({ errors: e.response?.data ?? e.message, showError: true })
    }
  }
)

export const editProduct = createAsyncThunk(
  'products/editProduct',
  async (product, { dispatch, rejectWithValue }) => {
    try {
      const response = await editProductApi(product)
      dispatch(fetchAllProducts())
      return { product: response.data, toEditProduct: {}, showError: false }
    } catch (e) {
      return rejectWithValue({ errors: e.response?.data ?? e.message, showError: true })
    }
  }
)

export const removeProduct = createAsyncThunk(
  'products/removeProduct',
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await removeProductApi(id)
      dispatch(fetchAllProducts())
      return { showError: false }
    } catch (e) {
      return rejectWithValue({ errors: e.response?.data ?? e.message, showError: true })
    }
  }
)
