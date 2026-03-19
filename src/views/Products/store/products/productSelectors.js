// Selectors for products state
export const selectAllProducts = state => state.products.products
export const selectFilteredProducts = state => state.products.filteredProducts
export const selectProductToEdit = state => state.products.toEditProduct
export const selectSelectedProduct = state => state.products.selectedProduct
export const selectProductsError = state => state.products.errors
export const selectProductsTotal = state => state.products.total
