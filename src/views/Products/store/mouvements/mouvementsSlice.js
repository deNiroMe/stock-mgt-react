// Mouvements slice (reducers and state)
import { createSlice } from '@reduxjs/toolkit'
import { fetchAllMouvements, fetchPaginatedMouvements } from './mouvementsThunks'

const initialState = {
  sales: [],
  purchases: [],
  adjustments: [],
  filteredSales: [],
  filteredPurchases: [],
  filteredAdjustments: [],
  totalPurchases: 1,
  totalSales: 1,
  totalAdjustments: 0,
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
        state.adjustments = action.payload.adjustments
        state.totalSales = action.payload.totalSales
        state.filteredSales = action.payload.filteredSales
        state.totalPurchases = action.payload.totalPurchases
        state.filteredPurchases = action.payload.filteredPurchases
        state.totalAdjustments = action.payload.totalAdjustments
        state.filteredAdjustments = action.payload.filteredAdjustments
      })
      .addCase(fetchPaginatedMouvements.fulfilled, (state, action) => {
        state.params = action.payload.params
        if (action.payload.sales !== undefined)       state.sales = action.payload.sales
        if (action.payload.purchases !== undefined)   state.purchases = action.payload.purchases
        if (action.payload.adjustments !== undefined) state.adjustments = action.payload.adjustments
        state.totalSales = action.payload.totalSales
        state.filteredSales = action.payload.filteredSales
        state.totalPurchases = action.payload.totalPurchases
        state.filteredPurchases = action.payload.filteredPurchases
        state.totalAdjustments = action.payload.totalAdjustments
        state.filteredAdjustments = action.payload.filteredAdjustments
      })
  }
})

export default mouvementsSlice.reducer
