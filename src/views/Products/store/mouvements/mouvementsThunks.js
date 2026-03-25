// Thunks for mouvements
import { createAsyncThunk } from '@reduxjs/toolkit'
import { fetchAllMouvementsApi } from './mouvementsApi'

const sortByDateDesc = (arr) => [...arr].sort((a, b) => new Date(b.date) - new Date(a.date))

export const fetchAllMouvements = createAsyncThunk(
  'mouvements/fetchAllMouvements',
  async (productId) => {
    const response = await fetchAllMouvementsApi(productId)
    const sales = sortByDateDesc(response.data.filter(item => item.type === 'SALE'))
    const purchases = sortByDateDesc(response.data.filter(item => item.type === 'PURCHASE'))
    return {
      sales,
      purchases,
      totalSales: sales.length,
      totalPurchases: purchases.length,
      filteredSales: sales.slice(0, 10),
      filteredPurchases: purchases.slice(0, 10)
    }
  }
)

export const fetchPaginatedMouvements = createAsyncThunk(
  'mouvements/fetchPaginatedMouvements',
  async (config, { getState }) => {
    const state = getState().mouvements
    const {
      page = 1,
      perPage = 10,
      sort = 'desc',
      sortColumn = 'date',
      type = 'PURCHASE'
    } = config
    let mouvements = type === 'SALE' ? state.sales : state.purchases
    const dataAsc = [...mouvements].sort((a, b) => {
      const valA = a[sortColumn]
      const valB = b[sortColumn]
      if (sortColumn === 'date') return new Date(valA) - new Date(valB)
      const numA = Number(valA)
      const numB = Number(valB)
      if (!isNaN(numA) && !isNaN(numB)) return numA - numB
      return String(valA).localeCompare(String(valB))
    })
    let dataToFilter = sort === 'asc' ? dataAsc : [...dataAsc].reverse()
    let paginateArray = dataToFilter.slice((page - 1) * perPage, page * perPage)
    return type === 'SALE'
      ? {
          sales: mouvements,
          totalSales: mouvements.length,
          filteredSales: paginateArray,
          purchases: state.purchases,
          totalPurchases: state.totalPurchases,
          filteredPurchases: state.filteredPurchases,
          params: config
        }
      : {
          purchases: mouvements,
          totalPurchases: mouvements.length,
          filteredPurchases: paginateArray,
          sales: state.sales,
          totalSales: state.totalSales,
          filteredSales: state.filteredSales,
          params: config
        }
  }
)
