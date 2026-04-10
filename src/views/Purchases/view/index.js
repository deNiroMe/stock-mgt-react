// ** React Imports
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

// ** Store Actions
import { find, findOperations } from '../store'
import { useSelector, useDispatch } from 'react-redux'

// ** Reactstrap Imports
import { Row, Col, Alert } from 'reactstrap'

// ** Invoice Preview Components
import PreviewCard from './PreviewCard'
import PreviewActions from './PreviewActions'
import AddPaymentSidebar from '../shared-sidebar/SidebarAddPayment'
import SendInvoiceSidebar from '../shared-sidebar/SidebarSendInvoice'
import PaymentsCard from '../../Sales/view/PaymentsCard'

// ** Styles
import '@styles/base/pages/app-invoice.scss'

const PurchasePreview = () => {
  
  // ** HooksVars
  const { id } = useParams()

  // * Store
  const dispatch = useDispatch()
  const store = useSelector(state => state.purchases)

  // ** States
  const [sendSidebarOpen, setSendSidebarOpen] = useState(false)
  const [addPaymentOpen, setAddPaymentOpen] = useState(false)

  // ** Functions to toggle add & send sidebar
  const toggleSendSidebar = () => setSendSidebarOpen(!sendSidebarOpen)
  const toggleAddSidebar = () => setAddPaymentOpen(!addPaymentOpen)

  // ** Fetch purchase by id on mount
  useEffect(() => {
    dispatch(find(id))
  }, [dispatch, id])

  // ** Once purchase loads, fetch its operations by reference
  useEffect(() => {
    if (store.purchase?.reference) {
      dispatch(findOperations(store.purchase.reference))
    }
  }, [dispatch, store.purchase?.reference])

  return store.purchase !== null && store.purchase !== undefined ? (
    <div className='invoice-preview-wrapper'>
      <Row className='invoice-preview'>
        <Col xl={9} md={8} sm={12}>
          <PreviewCard purchase={store.purchase} items={store.operations} />
        </Col>
        <Col xl={3} md={4} sm={12}>
          <PreviewActions id={id} setSendSidebarOpen={setSendSidebarOpen} setAddPaymentOpen={setAddPaymentOpen} />
          <PaymentsCard payments={store.purchase?.payments ?? []} />
        </Col>
      </Row>
      <SendInvoiceSidebar
        toggleSidebar={toggleSendSidebar}
        open={sendSidebarOpen}
        purchase={store.purchase}
        existingItems={store.operations}
        onOperationsRefresh={() => dispatch(findOperations(store.purchase?.reference))}
      />
      <AddPaymentSidebar
        toggleSidebar={toggleAddSidebar}
        open={addPaymentOpen}
        purchase={store.purchase}
        operations={store.operations}
        onPaymentAdded={() => {
          dispatch(find(id)).then(action => {
            const reference = action.payload?.purchase?.reference
            if (reference) dispatch(findOperations(reference))
          })
        }}
      />
    </div>
  ) : (
    <Alert color='danger'>
      <h4 className='alert-heading'>Purchase not found</h4>
      <div className='alert-body'>
        Purchase with id: {id} doesn't exist. Check list of all purchases:{' '}
        <Link to='/sales'>Purchase List</Link>
      </div>
    </Alert>
  )
}

export default PurchasePreview
