// ** Reducers Imports
import layout from "./layout"
import navbar from "./navbar"
import products from "../views/Products/store/products"
import items from "../views/ItemLines/store"
import clients from "../views/Clients/store"
import suppliers from "../views/Suppliers/store"
import cart from "../views/Cart/store"
import invoices from "../views/Sales/store"
import purchases from "../views/Purchases/store"
import payments from "../views/Payments/store"

import mouvements from "../views/Products/store/mouvements"

import users from "../views/Users/store"

const rootReducer = { 
    navbar, 
    layout, 
    products,
    items,
    clients,
    suppliers,
    cart,
    invoices,
    purchases,
    payments,
    users,
    mouvements
}

export default rootReducer
