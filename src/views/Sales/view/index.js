// ** React Imports
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

// ** Store Actions
import { find } from '../store'
import { useSelector, useDispatch } from 'react-redux'

// ** Axios
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'

// ** Reactstrap Imports
import { Row, Col, Alert } from 'reactstrap'

// ** Invoice Preview Components
import { PreviewCard, PreviewActions } from './'
import PaymentsCard from './PaymentsCard'

// ** Shared Sidebar Components
import AddPaymentSidebar from '../shared-sidebar/SidebarAddPayment'
import SendInvoiceSidebar from '../shared-sidebar/SidebarSendInvoice'

// ** Styles
import '@styles/base/pages/app-invoice.scss'

const InvoicePreview = () => {

  // ** HooksVars
  const { id } = useParams()

  // * Store
  const dispatch = useDispatch()
  const store = useSelector(state => state.invoices)

  // ** States
  const [sendSidebarOpen, setSendSidebarOpen] = useState(false)
  const [addPaymentOpen, setAddPaymentOpen]   = useState(false)
  const [operations, setOperations]           = useState([])

  // ** Functions to toggle add & send sidebar
  const toggleSendSidebar = () => setSendSidebarOpen(!sendSidebarOpen)
  const toggleAddSidebar = () => setAddPaymentOpen(!addPaymentOpen)

  const fetchOperations = (reference) => {
    axios.get(`${BASE_URL}/operations/reference/${reference}`)
      .then(res => setOperations(res.data))
      .catch(() => setOperations([]))
  }

  // ** Get invoice then fetch its operations using the invoice reference
  useEffect(() => {
    dispatch(find(id)).then((action) => {
      const reference = action.payload?.invoice?.reference
      if (reference) fetchOperations(reference)
    })
  }, [id])

  return store.invoice !== null && store.invoice !== undefined ? (
    <div className='invoice-preview-wrapper'>
      <Row className='invoice-preview'>
        <Col xl={9} md={8} sm={12}>
          <PreviewCard invoice={store.invoice} items={operations} />
        </Col>
        <Col xl={3} md={4} sm={12}>
          <PreviewActions id={id} setSendSidebarOpen={setSendSidebarOpen} setAddPaymentOpen={setAddPaymentOpen} />
          <PaymentsCard payments={store.invoice?.payments ?? []} />
        </Col>
      </Row>
      <SendInvoiceSidebar
        toggleSidebar={toggleSendSidebar}
        open={sendSidebarOpen}
        invoice={store.invoice}
        existingItems={operations}
        onOperationsRefresh={() => fetchOperations(store.invoice?.reference)}
      />
      <AddPaymentSidebar
        toggleSidebar={toggleAddSidebar}
        open={addPaymentOpen}
        invoice={store.invoice}
        operations={operations}
        onPaymentAdded={() => {
          dispatch(find(id)).then(action => {
            const reference = action.payload?.invoice?.reference
            if (reference) fetchOperations(reference)
          })
        }}
      />
    </div>
  ) : (
    <Alert color='danger'>
      <h4 className='alert-heading'>Invoice not found</h4>
      <div className='alert-body'>
        Invoice with id: {id} doesn't exist. Check list of all invoices:{' '}
        <Link to='/sales'>Invoice List</Link>
      </div>
    </Alert>
  )
}

export default InvoicePreview

export { default as PreviewCard } from './PreviewCard'
export { default as PreviewActions } from './PreviewActions'
