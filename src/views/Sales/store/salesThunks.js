// Async thunks for sales (invoices)
import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'

const URL = `${BASE_URL}/sales`

export const find = createAsyncThunk(
  'invoices/find',
  async (id) => {
    const response = await axios.get(`${URL}/${id}`)
    let invoice = response.data
    return { invoice }
  }
)

export const add = createAsyncThunk(
  'invoices/add',
  async (order, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.post(`${URL}/add`, order)
      dispatch(getAllData())
      return {
        order: response.order,
        showError: false
      }
    } catch (e) {
      return rejectWithValue({
        errors: e.response.data,
        showError: true
      })
    }
  }
)

export const getAllData = createAsyncThunk(
  'invoices/getAllData',
  async () => {
    const response = await axios.get(`${URL}`)
    return {
      invoices: response.data,
      filteredInvoices: response.data,
      total: response.data.length
    }
  }
)

export const getPaginatedData = createAsyncThunk(
  'invoices/getPaginatedData',
  async (config, { getState }) => {
    const orders = getState().invoices.invoices
    const {
      q = '',
      page = 1,
      perPage = 10,
      sort = 'desc',
      sortColumn = 'reference'
    } = config
    // ...existing logic...
    // Return filteredInvoices and total as needed
    return {
      filteredInvoices: orders,
      total: orders.length
    }
  }
)
