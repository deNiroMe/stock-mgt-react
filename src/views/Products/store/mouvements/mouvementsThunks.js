// Thunks for mouvements
import { createAsyncThunk } from '@reduxjs/toolkit'
import { fetchAllMouvementsApi } from './mouvementsApi'

const sortByDateDesc = (arr) => [...arr].sort((a, b) => new Date(b.date) - new Date(a.date))

export const fetchAllMouvements = createAsyncThunk(
  'mouvements/fetchAllMouvements',
  async (productId) => {
    const response = await fetchAllMouvementsApi(productId)
    const sales       = sortByDateDesc(response.data.filter(item => item.type === 'SALE'     && (item.referenceId !== null && item.referenceId !== undefined && item.referenceId !== '')))
    const purchases   = sortByDateDesc(response.data.filter(item => item.type === 'PURCHASE' && (item.referenceId !== null && item.referenceId !== undefined && item.referenceId !== '')))
    const adjustments = sortByDateDesc(response.data.filter(item => !item.referenceId))
    return {
      sales,
      purchases,
      adjustments,
      totalSales: sales.length,
      totalPurchases: purchases.length,
      totalAdjustments: adjustments.length,
      filteredSales: sales.slice(0, 10),
      filteredPurchases: purchases.slice(0, 10),
      filteredAdjustments: adjustments.slice(0, 10)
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
    const sourceMap = { SALE: state.sales, PURCHASE: state.purchases, ADJUSTMENT: state.adjustments }
    let mouvements = sourceMap[type] ?? state.purchases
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
    const base = {
      sales: state.sales, totalSales: state.totalSales, filteredSales: state.filteredSales,
      purchases: state.purchases, totalPurchases: state.totalPurchases, filteredPurchases: state.filteredPurchases,
      adjustments: state.adjustments, totalAdjustments: state.totalAdjustments, filteredAdjustments: state.filteredAdjustments,
      params: config
    }
    if (type === 'SALE')       return { ...base, sales: mouvements, totalSales: mouvements.length, filteredSales: paginateArray }
    if (type === 'ADJUSTMENT') return { ...base, adjustments: mouvements, totalAdjustments: mouvements.length, filteredAdjustments: paginateArray }
    return { ...base, purchases: mouvements, totalPurchases: mouvements.length, filteredPurchases: paginateArray }
  }
)
