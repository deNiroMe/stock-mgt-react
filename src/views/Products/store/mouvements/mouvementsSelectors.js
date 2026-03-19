// Selectors for mouvements state
export const selectAllSales = state => state.mouvements.sales
export const selectAllPurchases = state => state.mouvements.purchases
export const selectFilteredSales = state => state.mouvements.filteredSales
export const selectFilteredPurchases = state => state.mouvements.filteredPurchases
export const selectMouvementsParams = state => state.mouvements.params
export const selectTotalSales = state => state.mouvements.totalSales
export const selectTotalPurchases = state => state.mouvements.totalPurchases
