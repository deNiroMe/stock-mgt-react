// Selectors for mouvements state
export const selectAllSales = state => state.mouvements.sales
export const selectAllPurchases = state => state.mouvements.purchases
export const selectAllAdjustments = state => state.mouvements.adjustments
export const selectFilteredSales = state => state.mouvements.filteredSales
export const selectFilteredPurchases = state => state.mouvements.filteredPurchases
export const selectFilteredAdjustments = state => state.mouvements.filteredAdjustments
export const selectMouvementsParams = state => state.mouvements.params
export const selectTotalSales = state => state.mouvements.totalSales
export const selectTotalPurchases = state => state.mouvements.totalPurchases
export const selectTotalAdjustments = state => state.mouvements.totalAdjustments

// Computed totals: sum of (price * quantity) across all records
export const selectTotalSalesAmount = state =>
  state.mouvements.sales.reduce((sum, item) => sum + (item.price ?? 0) * (item.quantity ?? 0), 0)

export const selectTotalPurchasesAmount = state =>
  state.mouvements.purchases.reduce((sum, item) => sum + (item.price ?? 0) * (item.quantity ?? 0), 0)
