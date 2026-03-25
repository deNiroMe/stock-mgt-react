import React, { Suspense, useEffect } from "react"
import { useDispatch } from "react-redux"

// ** Router Import
import Router from "./router/Router"

// ** Store Actions
import { getAllData as getAllSuppliers } from "./views/Suppliers/store"
import { getAllData as getAllClients } from "./views/Clients/store"

const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getAllSuppliers())
    dispatch(getAllClients())
  }, [dispatch])

  return (
    <Suspense fallback={null}>
      <Router />
    </Suspense>
  )
}

export default App
