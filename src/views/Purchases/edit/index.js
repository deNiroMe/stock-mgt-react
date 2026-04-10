// ** React Imports
import { useRef, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

// ** Store
import { useSelector } from 'react-redux'

// ** Axios
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'

// ** Toast
import toast from 'react-hot-toast'

// ** Reactstrap Imports
import { Alert, Row, Col } from 'reactstrap'

// ** Edit Components
import EditCard from './EditCard'
import EditActions from './EditActions'
import SendInvoiceSidebar from '../shared-sidebar/SidebarSendInvoice'
import AddPaymentSidebar from '../shared-sidebar/SidebarAddPayment'

const PurchaseEdit = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  // ** Data already in store from the view page — no extra API call needed
  const store = useSelector(state => state.purchases)

  // ** Ref to EditCard so we can read payload on save
  const cardRef = useRef(null)

  // ** States
  const [sendSidebarOpen, setSendSidebarOpen] = useState(false)
  const [addPaymentOpen, setAddPaymentOpen]   = useState(false)

  const toggleSendSidebar = () => setSendSidebarOpen(!sendSidebarOpen)
  const toggleAddSidebar  = () => setAddPaymentOpen(!addPaymentOpen)

  const handleSave = async () => {
    if (!cardRef.current) return
    const payload = cardRef.current.getPayload()
    try {
      await axios.patch(`${BASE_URL}/purchase-cart/edit`, payload)
      toast.success('Purchase saved successfully', { position: 'top-center' })
      navigate(`/purchases/view/${id}`)
    } catch (err) {
      toast.error('Failed to save purchase', { position: 'top-center' })
    }
  }

  return store.purchase?.id || store.purchase?.reference ? (
    <div className='invoice-edit-wrapper'>
      <Row className='invoice-edit'>
        <Col xl={9} md={8} sm={12}>
          <EditCard ref={cardRef} purchase={store.purchase} items={store.operations} onSave={handleSave} />
        </Col>
        <Col xl={3} md={4} sm={12}>
          <EditActions
            id={id}
            onSave={handleSave}
            setSendSidebarOpen={setSendSidebarOpen}
            setAddPaymentOpen={setAddPaymentOpen}
          />
        </Col>
      </Row>
      <SendInvoiceSidebar
        toggleSidebar={toggleSendSidebar}
        open={sendSidebarOpen}
        purchase={store.purchase}
        existingItems={store.operations}
        onOperationsRefresh={() => {}}
      />
      <AddPaymentSidebar
        toggleSidebar={toggleAddSidebar}
        open={addPaymentOpen}
        purchase={store.purchase}
        operations={store.operations}
      />
    </div>
  ) : (
    <Alert color='danger'>
      <h4 className='alert-heading'>Purchase not found</h4>
      <div className='alert-body'>
        Purchase with id: {id} doesn't exist. Go back to{' '}
        <Link to='/purchases'>Purchase List</Link>
      </div>
    </Alert>
  )
}

export default PurchaseEdit
