// Product slice (reducers and state)
import { createSlice } from '@reduxjs/toolkit'
import {
  fetchAllProducts,
  fetchProductById,
  addProduct,
  editProduct,
  removeProduct
} from './productThunks'

const initialState = {
  products: [],
  filteredProducts: [],
  selectedProduct: { suppliers: [] },
  toEditProduct: { suppliers: [] },
  params: {},
  total: 1,
  sidebarOpen: false,
  errors: {},
  showError: false
}

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProductToEdit(state, action) {
      const product = state.products.find(p => p.id === action.payload)
      state.toEditProduct = product || {}
      state.sidebarOpen = !!product
    },
    setToEditDirect(state, action) {
      state.toEditProduct = action.payload
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.total = action.payload.total
        state.products = action.payload.products
        state.filteredProducts = action.payload.filteredProducts
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.showError = action.payload.showError
        state.selectedProduct = action.payload.product
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.errors = action.payload.errors
        state.showError = action.payload.showError
      })
      .addCase(editProduct.fulfilled, (state, action) => {
        state.products = action.payload.products
        state.toEditProduct = action.payload.toEditProduct
      })
      .addCase(removeProduct.fulfilled, (state, action) => {
        state.showError = action.payload.showError
      })
      .addCase(removeProduct.rejected, (state, action) => {
        state.errors = action.payload.errors
        state.showError = action.payload.showError
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.selectedProduct = action.payload.selectedProduct
      })
  }
})

export const { setProductToEdit, setToEditDirect } = productSlice.actions
export default productSlice.reducer
