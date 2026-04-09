// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// ** axios
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'

const URL = `${BASE_URL}/sales`

export const find = createAsyncThunk(
  'invoices/find', 
  async (id) => {   
    const response = await axios.get(`${URL}/${id}`)
    let invoice = response.data
    return {
      invoice: invoice
    } 
})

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
})

export const update = createAsyncThunk(
  'sales/update',
  async (order, { dispatch, rejectWithValue }) => {
    try {
      // Structure payload like the add method in the cart store
      // Example: { invoice: { ... }, items: [...] }
      const items = order.items.map(item => ({
      price: item.price,
      quantity: item.quantity,
      id: item.product.id,
      name: item.product.name
    }))
      const payload = {
        invoice: {
          id: order.invoiceId,
          salesPerson: order.salesPerson,
          date: order.date,
          dueDate: order.dueDate,
          // ...add other invoice fields as needed
        },
        items: items
      }
      // Uncomment and use your API endpoint as needed
      // const response = await axios.put(`${URL}/${order.invoiceId}`, payload)
      // return response.data
      console.log(payload)
      return payload
    } catch (error) {
      return rejectWithValue(error.response?.data || error)
    }
  }
)


export const getAllData = createAsyncThunk(
  'invoices/getAllData',
  async () => {
    const response = await axios.get(`${URL}`)
    const sorted = [...response.data].sort((a, b) =>
      String(b.reference).localeCompare(String(a.reference), undefined, { numeric: true })
    )
    return {
      invoices: sorted,
      filteredInvoices: sorted,
      total: sorted.length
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

    const queryLowered = q.toLowerCase()
    const dataAsc = [...orders].sort((a, b) =>
      String(a[sortColumn]).localeCompare(String(b[sortColumn]), undefined, { numeric: true })
    )

    let dataToFilter = sort === 'asc' ? dataAsc : dataAsc.reverse()
    let filteredData = dataToFilter.filter(order =>
      order.reference.toLowerCase().includes(queryLowered) ||
      (order.client?.name ?? '').toLowerCase().includes(queryLowered) ||
      (order.date ?? '').toLowerCase().includes(queryLowered)
    )
    let paginateArray = filteredData.slice((page - 1) * perPage, page * perPage)
    
    return {
      total: filteredData.length,
      filteredInvoices: paginateArray,
      params: config
    }
})

export const invoicesSlice = createSlice({
  name: 'invoices',
  initialState: {
    invoices: [],
    filteredInvoices:[],
    invoice: {
      client: {},
      salesPerson: {}
    },
    params: {},
    total: 1
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getAllData.fulfilled, (state, action) => {
        state.invoices = action.payload.invoices
        state.total = action.payload.total,
        state.filteredInvoices = action.payload.filteredInvoices
      })
      .addCase(add.fulfilled, (state, action) => {
        state.invoices = action.payload.invoices
      })
      .addCase(getPaginatedData.fulfilled, (state, action) => {
        state.filteredInvoices = action.payload.filteredInvoices
        state.total = action.payload.total
        state.params = action.payload.params
      })
      .addCase(find.fulfilled, (state, action) => {
        state.invoice = action.payload.invoice
      })
      .addCase(update.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(update.fulfilled, (state, action) => {
        state.loading = false
        // Optionally update invoices in state here
      })
      .addCase(update.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  }
})

export { default as salesReducer } from './salesSlice'
export * from './salesThunks'

export default invoicesSlice.reducer
