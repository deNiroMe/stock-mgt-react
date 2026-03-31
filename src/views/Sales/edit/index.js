// ** React Imports
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

// ** Axios
import axios from 'axios'

// ** Store Actions
import { find } from '../store'
import { useSelector, useDispatch } from 'react-redux'
import { update } from '../store'

// ** Reactstrap Imports
import { Alert, Row, Col } from 'reactstrap'

// ** Invoice Edit Components
import EditCard from './EditCard'
import EditActions from './EditActions'

import SendInvoiceSidebar from '../shared-sidebar/SidebarSendInvoice'
import AddPaymentSidebar from '../shared-sidebar/SidebarAddPayment'

const InvoiceEdit = () => {
  // ** Hooks
  const { id } = useParams()

  // * Store
  const dispatch = useDispatch()
  const store = useSelector(state => state.invoices)

  // ** States
  const [operations, setOperations] = useState([])
  const [sendSidebarOpen, setSendSidebarOpen] = useState(false)
  const [addPaymentOpen, setAddPaymentOpen] = useState(false)

  // ** Functions to toggle add & send sidebar
  const toggleSendSidebar = () => setSendSidebarOpen(!sendSidebarOpen)
  const toggleAddSidebar = () => setAddPaymentOpen(!addPaymentOpen)

  const handleSave = async (editedItems, salesperson) => {
    await dispatch(update({
      invoiceId: store.invoice.id,
      items: editedItems,
      salesperson
    }))
    // Optionally show a toast/message here
  }

  // ** Get invoice then fetch its operations using the invoice reference
  useEffect(() => {
    dispatch(find(id)).then((action) => {
      const reference = action.payload?.invoice?.reference
      if (reference) {
        axios.get(`http://localhost:8090/api/v1/operations/reference/${reference}`)
          .then(res => setOperations(res.data))
          .catch(() => setOperations([]))
      }
    })
  }, [id])

  return store.invoice !== null && store.invoice !== undefined ? (
    <div className='invoice-edit-wrapper'>
      <Row className='invoice-edit'>
        <Col xl={9} md={8} sm={12}>
          <EditCard invoice={store.invoice} items={operations} onSave={handleSave}/>
        </Col>
        <Col xl={3} md={4} sm={12}>
          <EditActions id={id} setSendSidebarOpen={setSendSidebarOpen} setAddPaymentOpen={setAddPaymentOpen} onSave={handleSave}/>
        </Col>
      </Row>
      <SendInvoiceSidebar toggleSidebar={toggleSendSidebar} open={sendSidebarOpen} />
      <AddPaymentSidebar toggleSidebar={toggleAddSidebar} open={addPaymentOpen} />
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

export default InvoiceEdit
