import { Home, Package, ShoppingCart, FilePlus, TrendingUp, ShoppingBag, Clipboard, CreditCard, PlusCircle, Users, Truck, UserCheck } from "react-feather"

export default [
  {
    id: "home",
    title: "app.sidebar.home",
    icon: <Home size={20} />,
    navLink: "/home"
  },

  // ── Catalog ──────────────────────────────────────────────────────────────
  {
    id: "productsGroup",
    title: "app.sidebar.products",
    icon: <Package size={20} />,
    children: [
      {
        id: "productsPaginated",
        title: "app.sidebar.products_paginated",
        navLink: "/products/paginated"
      },
      {
        id: "productsAll",
        title: "app.sidebar.products_all",
        navLink: "/products"
      }
    ]
  },

  // ── Sales ─────────────────────────────────────────────────────────────────
  {
    id: "salesGroup",
    title: "app.sidebar.sales",
    icon: <ShoppingCart size={20} />,
    children: [
      {
        id: "salesPaginated",
        title: "app.sidebar.sales_paginated",
        navLink: "/sales/paginated"
      },
      {
        id: "salesList",
        title: "app.sidebar.sales_list",
        navLink: "/sales"
      }
    ]
  },
  {
    id: "createCart",
    title: "app.sidebar.create_cart",
    icon: <FilePlus size={20} />,
    navLink: "/create-cart"
  },
  {
    id: "benefits",
    title: "app.sidebar.benifits",
    icon: <TrendingUp size={20} />,
    navLink: "/benefits"
  },

  // ── Purchases ─────────────────────────────────────────────────────────────
  {
    id: "purchasesGroup",
    title: "app.sidebar.purchases",
    icon: <ShoppingBag size={20} />,
    children: [
      {
        id: "purchasesPaginated",
        title: "app.sidebar.purchases_paginated",
        navLink: "/purchases/paginated"
      },
      {
        id: "purchasesList",
        title: "app.sidebar.purchases_list",
        navLink: "/purchases"
      }
    ]
  },
  {
    id: "createPurchaseCart",
    title: "app.sidebar.create_purchase_cart",
    icon: <Clipboard size={20} />,
    navLink: "/create-purchase-cart"
  },

  // ── Payments ──────────────────────────────────────────────────────────────
  {
    id: "paymentsGroup",
    title: "app.sidebar.payments",
    icon: <CreditCard size={20} />,
    children: [
      {
        id: "paymentsPaginated",
        title: "app.sidebar.payments_paginated",
        navLink: "/payments/paginated"
      },
      {
        id: "paymentsList",
        title: "app.sidebar.payments_list",
        navLink: "/payments"
      }
    ]
  },
  {
    id: "createPayment",
    title: "app.sidebar.create_payment",
    icon: <PlusCircle size={20} />,
    navLink: "/create-payment"
  },

  // ── Contacts ──────────────────────────────────────────────────────────────
  {
    id: "clientsGroup",
    title: "app.sidebar.clients",
    icon: <Users size={20} />,
    children: [
      {
        id: "clientsPaginated",
        title: "app.sidebar.clients_paginated",
        navLink: "/clients/paginated"
      },
      {
        id: "clientsList",
        title: "app.sidebar.clients_list",
        navLink: "/clients"
      }
    ]
  },
  {
    id: "suppliersGroup",
    title: "app.sidebar.suppliers",
    icon: <Truck size={20} />,
    children: [
      {
        id: "suppliersPaginated",
        title: "app.sidebar.suppliers_paginated",
        navLink: "/suppliers/paginated"
      },
      {
        id: "suppliersList",
        title: "app.sidebar.suppliers_list",
        navLink: "/suppliers"
      }
    ]
  },

  // ── Admin ─────────────────────────────────────────────────────────────────
  {
    id: "users",
    title: "app.sidebar.users",
    icon: <UserCheck size={20} />,
    navLink: "/users"
  }
]
