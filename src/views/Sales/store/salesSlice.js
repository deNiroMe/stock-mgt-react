// Redux slice for sales (invoices)
import { createSlice } from '@reduxjs/toolkit'
import { find, add, getAllData, getPaginatedData } from './salesThunks'

const initialState = {
  invoices: [],
  filteredInvoices: [],
  total: 0,
  invoice: null,
  showError: false,
  errors: null
}

const salesSlice = createSlice({
  name: 'invoices',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(find.fulfilled, (state, action) => {
        state.invoice = action.payload.invoice
      })
      .addCase(add.fulfilled, (state, action) => {
        state.showError = action.payload.showError
        state.errors = action.payload.errors
      })
      .addCase(getAllData.fulfilled, (state, action) => {
        state.invoices = action.payload.invoices
        state.filteredInvoices = action.payload.filteredInvoices
        state.total = action.payload.total
      })
      .addCase(getPaginatedData.fulfilled, (state, action) => {
        state.filteredInvoices = action.payload.filteredInvoices
        state.total = action.payload.total
      })
  }
})

export default salesSlice.reducer
