// ** React Imports
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import PropTypes from 'prop-types'

// ** Third Party Components
import Flatpickr from 'react-flatpickr'
import { X, Hash } from 'react-feather'

import { update } from '../store'

// ** Reactstrap Imports
import { Row, Col, Card, Input, Label, Button, CardBody, CardText, InputGroup, InputGroupText } from 'reactstrap'

// ** Styles
import 'react-slidedown/lib/slidedown.css'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'

import InvoiceHeader from './InvoiceHeader'

const InvoiceEditCard = ({ invoice, items, onSave }) => {

  const dispatch = useDispatch()

  // Use local state for all editable fields
  const [editedItems, setEditedItems] = useState(items)
  const [salesperson, setSalesperson] = useState(invoice.salesPerson || '')
  const [date, setDate] = useState(invoice.date ? new Date(invoice.date) : new Date())
  const [dueDate, setDueDate] = useState(invoice.dueDate ? new Date(invoice.dueDate) : new Date())

  // Handle item field changes
  const handleItemChange = (index, field, value) => {
    setEditedItems(prev =>
      prev.map((item, i) =>
        i === index
          ? field === 'name'
            ? { ...item, product: { ...item.product, name: value } }
            : { ...item, [field]: value }
          : item
      )
    )
  }

  // Deletes item
  const deleteForm = (e, index) => {
    e.preventDefault()
    setEditedItems(prev => prev.filter((_, i) => i !== index))
  }

  // Salesperson change
  const handleSalespersonChange = e => {
    setSalesperson(e.target.value)
  }

  // Date change
  const handleDateChange = dateArr => {
    setDate(dateArr[0])
  }

  // Due date change
  const handleDueDateChange = dateArr => {
    setDueDate(dateArr[0])
  }

  // Save
  const handleSaveClick = async () => {
    await dispatch(update({
      items: editedItems,
      salesPerson: salesperson,
      date,
      dueDate,
      invoiceId: invoice.id
    }))
  }

  return (
    <Card className='invoice-preview-card'>
      {/* Header */}
      <CardBody className='invoice-padding pb-0'>
        <div className='d-flex justify-content-between flex-md-row flex-column invoice-spacing mt-0'>
          <div>
            <InvoiceHeader />
            <p className='card-text mb-25'>Office 149, 450 South Brand Brooklyn</p>
            <p className='card-text mb-25'>San Diego County, CA 91905, USA</p>
            <p className='card-text mb-0'>+1 (123) 456 7891, +44 (876) 543 2198</p>
          </div>
          <div className='invoice-number-date mt-md-0 mt-2'>
            <div className='d-flex align-items-center justify-content-md-end mb-1'>
              <h4 className='invoice-title'>Invoice</h4>
              <InputGroup className='input-group-merge invoice-edit-input-group disabled'>
                <InputGroupText>
                  <Hash size={15} />
                </InputGroupText>
                <Input
                  type='number'
                  className='invoice-edit-input'
                  value={invoice.id}
                  placeholder='53634'
                  disabled
                />
              </InputGroup>
            </div>
            <div className='d-flex align-items-center mb-1'>
              <span className='title'>Date:</span>
              <Flatpickr
                value={date}
                onChange={handleDateChange}
                className='form-control invoice-edit-input date-picker'
              />
            </div>
            <div className='d-flex align-items-center'>
              <span className='title'>Due Date:</span>
              <Flatpickr
                value={dueDate}
                onChange={handleDueDateChange}
                className='form-control invoice-edit-input due-date-picker'
              />
            </div>
          </div>
        </div>
      </CardBody>
      {/* /Header */}

      <hr className='invoice-spacing' />

      {/* Product Details */}
      <CardBody className='invoice-padding invoice-product-details'>
        {editedItems.map((item, i) => (
          <Row className='repeater-wrapper' key={i}>
            <Col className='d-flex product-details-border position-relative pe-0' sm='12'>
              <Row className='w-100 pe-lg-0 pe-1 py-2'>
                <Col className='mb-lg-0 mt-2' lg='5' sm='12'>
                  <CardText className='col-title mb-md-50 mb-0'>Item</CardText>
                  <Input 
                    type='text' 
                    value={item.product.name} 
                    onChange={e => handleItemChange(i, 'name', e.target.value)}
                  />
                </Col>
                <Col className='my-lg-0 mt-2' lg='2' sm='12' style={{ marginTop: '1.5rem !important' }} >
                  <CardText className='col-title mb-md-50 mb-0' >Price</CardText>
                  <Input 
                    type='number' 
                    value={item.price}
                    onChange={e => handleItemChange(i, 'price', e.target.value)} 
                  />
                </Col>
                <Col className='my-lg-0 my-2' lg='2' sm='12'>
                  <CardText className='col-title mb-md-2 mb-0'>Qty</CardText>
                  <Input 
                    type='number' 
                    value={item.quantity}  
                    onChange={e => handleItemChange(i, 'quantity', e.target.value)}
                  />
                </Col>
              </Row>
              <div className='d-flex justify-content-center border-start invoice-product-actions py-50 px-25'>
                <X size={18} className='cursor-pointer' onClick={e => deleteForm(e, i)} />
              </div>
            </Col>
          </Row>
        ))}
      </CardBody>
      {/* /Product Details */}

      {/* Invoice Total */}
      <CardBody className='invoice-padding'>
        <Row className='invoice-sales-total-wrapper'>
          <Col className='mt-md-0 mt-3' md={{ size: '6', order: 1 }} xs={{ size: 12, order: 2 }}>
            <div className='d-flex align-items-center mb-1'>
              <Label for='salesperson' className='form-label'>
                Salesperson:
              </Label>
              <Input
                type='text'
                className='ms-50'
                id='salesperson'
                value={salesperson}
                onChange={handleSalespersonChange}
                placeholder='Edward Crowley'
              />
            </div>
          </Col>
          <Col className='d-flex justify-content-end' md={{ size: '6', order: 2 }} xs={{ size: 12, order: 1 }}>
            <div className='invoice-total-wrapper'>
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>Subtotal:</p>
                <p className='invoice-total-amount'>$1800</p>
              </div>
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>Discount:</p>
                <p className='invoice-total-amount'>$28</p>
              </div>
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>Tax:</p>
                <p className='invoice-total-amount'>21%</p>
              </div>
              <hr className='my-50' />
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>Total:</p>
                <p className='invoice-total-amount'>$1690</p>
              </div>
            </div>
          </Col>
        </Row>
        <Button color='primary' onClick={handleSaveClick}>Save</Button>
      </CardBody>
      {/* /Invoice Total */}

      <span className='invoice-spacing mt-0' ></span>

    </Card>
  )
}

InvoiceEditCard.propTypes = {
  invoice: PropTypes.object,
  items: PropTypes.array
}

export default InvoiceEditCard
