// Mouvements slice (reducers and state)
import { createSlice } from '@reduxjs/toolkit'
import { fetchAllMouvements, fetchPaginatedMouvements } from './mouvementsThunks'

const initialState = {
  sales: [],
  purchases: [],
  filteredSales: [],
  filteredPurchases: [],
  totalPurchases: 1,
  totalSales: 1,
  params: {}
}

const mouvementsSlice = createSlice({
  name: 'mouvements',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchAllMouvements.fulfilled, (state, action) => {
        state.sales = action.payload.sales
        state.purchases = action.payload.purchases
        state.totalSales = action.payload.totalSales
        state.filteredSales = action.payload.filteredSales
        state.totalPurchases = action.payload.totalPurchases
        state.filteredPurchases = action.payload.filteredPurchases
      })
      .addCase(fetchPaginatedMouvements.fulfilled, (state, action) => {
        state.params = action.payload.params
        state.purchases = action.payload.purchases
        state.totalSales = action.payload.totalSales
        state.filteredSales = action.payload.filteredSales
        state.totalPurchases = action.payload.totalPurchases
        state.filteredPurchases = action.payload.filteredPurchases
      })
  }
})

export default mouvementsSlice.reducer
