import { Home, Package, ShoppingCart, FilePlus, TrendingUp, ShoppingBag, Clipboard, CreditCard, PlusCircle, Users, Truck, UserCheck } from "react-feather"

export default [
  {
    id: "home",
    title: "app.sidebar.home",
    icon: <Home size={20} />,
    navLink: "/home"
  },
  {
    id: "products",
    title: "app.sidebar.products",
    icon: <Package size={20} />,
    navLink: "/products"
  },
  {
    id: "sales",
    title: "app.sidebar.sales",
    icon: <ShoppingCart size={20} />,
    navLink: "/sales"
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
  {
    id: "purchases",
    title: "app.sidebar.purchases",
    icon: <ShoppingBag size={20} />,
    navLink: "/purchases"
  },
  {
    id: "createPurchaseCart",
    title: "app.sidebar.create_purchase_cart",
    icon: <Clipboard size={20} />,
    navLink: "/create-purchase-cart"
  },
  {
    id: "payments",
    title: "app.sidebar.payments",
    icon: <CreditCard size={20} />,
    navLink: "/payments"
  },
  {
    id: "createPayment",
    title: "app.sidebar.create_payment",
    icon: <PlusCircle size={20} />,
    navLink: "/create-payment"
  },
  {
    id: "clients",
    title: "app.sidebar.clients",
    icon: <Users size={20} />,
    navLink: "/clients"
  },
  {
    id: "suppliers",
    title: "app.sidebar.suppliers",
    icon: <Truck size={20} />,
    navLink: "/suppliers"
  },
  {
    id: "users",
    title: "app.sidebar.users",
    icon: <UserCheck size={20} />,
    navLink: "/users"
  }
]
