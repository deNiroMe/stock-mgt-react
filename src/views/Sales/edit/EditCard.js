// ** React Imports
import { useState, useEffect, forwardRef, useImperativeHandle } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'

// ** Third Party Components
import Flatpickr from 'react-flatpickr'
import { Trash2, Hash } from 'react-feather'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { useTranslation } from 'react-i18next'

// ** Store Actions
import { editCart } from '../../../views/Cart/store/index'

// ** Reactstrap Imports
import { Row, Col, Card, Input, Label, Button, CardBody, CardText, InputGroup, InputGroupText } from 'reactstrap'

// ** Styles
import 'react-slidedown/lib/slidedown.css'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'

import InvoiceHeader from './InvoiceHeader'

const _pad = n => String(n).padStart(2, '0')
const formatDate = d => `${_pad(d.getDate())}/${_pad(d.getMonth() + 1)}/${d.getFullYear()}`

const InvoiceEditCard = forwardRef(({ invoice, items }, ref) => {
  const MySwal = withReactContent(Swal)
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [editedItems, setEditedItems] = useState(items || [])
  const [salesperson, setSalesperson] = useState(invoice.salesPerson?.name || '')
  const [date,        setDate]        = useState(invoice.date ? new Date(invoice.date) : new Date())
  const [time,        setTime]        = useState(invoice.time ?? '')
  const [discount,    setDiscount]    = useState(Number(invoice.discount ?? 0))

  useEffect(() => {
    setEditedItems(items || [])
  }, [items])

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

  const deleteForm = (e, index) => {
    e.preventDefault()
    setEditedItems(prev => prev.filter((_, i) => i !== index))
  }

  const handleSalespersonChange = e => setSalesperson(e.target.value)
  const handleDateChange = dateArr => setDate(dateArr[0])
  const handleTimeChange = timeArr => {
    const t = timeArr[0]
    setTime(`${_pad(t.getHours())}:${_pad(t.getMinutes())}`)
  }

  const handleSaveClick = () => {
    const payload = {
      id: String(invoice.id),
      payedAmount: String(invoice.payedAmount ?? ''),
      discount: Number(discount) || 0,
      date: formatDate(date),
      time,
      paymentMethod: invoice.paymentMethod ?? 'CASH',
      items: editedItems.map(item => ({
        price: item.price,
        quantity: item.quantity,
        id: String(item.product?.id ?? item.id ?? ''),
        name: item.product?.name ?? item.name ?? ''
      }))
    }

    dispatch(editCart(payload))
      .unwrap()
      .then(() => {
        MySwal.fire({
          icon: 'success',
          title: t('sales.edit.swal.success.title'),
          text: t('sales.edit.swal.success.text'),
          confirmButtonText: t('sales.edit.swal.success.confirmButtonText'),
          customClass: { confirmButton: 'btn btn-success' }
        }).then(() => navigate(`/sales/view/${invoice.id}`))
      })
      .catch(errMsg => {
        MySwal.fire({
          icon: 'error',
          title: t('sales.edit.swal.error.title'),
          text: errMsg || t('sales.edit.swal.error.text'),
          confirmButtonText: t('sales.edit.swal.error.confirmButtonText'),
          customClass: { confirmButton: 'btn btn-danger' }
        })
      })
  }

  useImperativeHandle(ref, () => ({
    triggerSave: handleSaveClick
  }))

  const subtotal = editedItems.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  )
  const total    = Math.max(0, subtotal - (Number(discount) || 0))

  return (
    <Card className='invoice-preview-card'>
      {/* Header */}
      <CardBody className='invoice-padding pb-0'>
        <div className='d-flex justify-content-between flex-md-row flex-column invoice-spacing mt-0'>
          <div>
            <InvoiceHeader />
            <p className='card-text mb-25'>{t('sales.invoice.address_line1')}</p>
            <p className='card-text mb-25'>{t('sales.invoice.address_line2')}</p>
            <p className='card-text mb-0'>{t('sales.invoice.phone')}</p>
          </div>
          <div className='invoice-number-date mt-md-0 mt-2'>
            <div className='d-flex align-items-center justify-content-md-end mb-1'>
              <h4 className='invoice-title'>{t('sales.invoice.title')}</h4>
              <InputGroup className='input-group-merge invoice-edit-input-group disabled'>
                <InputGroupText>
                  <Hash size={15} />
                </InputGroupText>
                <Input
                  type='text'
                  className='invoice-edit-input'
                  value={invoice.reference ?? ''}
                  placeholder='INV-001'
                  disabled
                />
              </InputGroup>
            </div>
            <div className='d-flex align-items-center mb-1'>
              <span className='title'>{t('sales.invoice.date')}:</span>
              <Flatpickr
                value={date}
                onChange={handleDateChange}
                className='form-control invoice-edit-input date-picker'
                options={{ dateFormat: 'd/m/Y' }}
              />
            </div>
            <div className='d-flex align-items-center'>
              <span className='title'>{t('sales.invoice.time')}:</span>
              <Flatpickr
                value={time}
                onChange={handleTimeChange}
                className='form-control invoice-edit-input'
                options={{ enableTime: true, noCalendar: true, dateFormat: 'H:i', time_24hr: true }}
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
              <Row className='w-100 pe-lg-0 pe-1 py-2 align-items-end'>
                <Col className='mb-lg-0 mb-2' lg='5' sm='12'>
                  <CardText className='col-title mb-1'>{t('sales.invoice.table.item')}</CardText>
                  <Input
                    type='text'
                    value={item.product?.name ?? `Product #${i + 1}`}
                    disabled
                  />
                </Col>
                <Col className='mb-lg-0 mb-2' lg='2' sm='12'>
                  <CardText className='col-title mb-1'>{t('sales.invoice.table.price')}</CardText>
                  <Input
                    type='number'
                    value={item.price}
                    onChange={e => handleItemChange(i, 'price', e.target.value)}
                  />
                </Col>
                <Col className='mb-lg-0 mb-2' lg='2' sm='12'>
                  <CardText className='col-title mb-1'>{t('sales.invoice.table.qty')}</CardText>
                  <Input
                    type='number'
                    value={item.quantity}
                    onChange={e => handleItemChange(i, 'quantity', e.target.value)}
                  />
                </Col>
              </Row>
              <div className='d-flex align-items-center justify-content-center border-start invoice-product-actions px-25'>
                <Trash2 size={18} className='cursor-pointer text-danger' onClick={e => deleteForm(e, i)} />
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
                {t('sales.invoice.salesperson')}:
              </Label>
              <Input
                type='text'
                className='ms-50'
                id='salesperson'
                value={salesperson}
                onChange={handleSalespersonChange}
                placeholder='Edward Crowley'
                disabled
              />
            </div>
          </Col>
          <Col className='d-flex justify-content-end' md={{ size: '6', order: 2 }} xs={{ size: 12, order: 1 }}>
            <div className='invoice-total-wrapper'>
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>{t('sales.invoice.subtotal')}:</p>
                <p className='invoice-total-amount'>{subtotal.toLocaleString()}</p>
              </div>
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>{t('sales.invoice.discount')}:</p>
                <Input
                  type='number'
                  bsSize='sm'
                  min='0'
                  step='0.01'
                  style={{ width: '110px', textAlign: 'right' }}
                  value={discount}
                  onChange={e => setDiscount(e.target.value)}
                />
              </div>
              <hr className='my-50' />
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>{t('sales.invoice.total')}:</p>
                <p className='invoice-total-amount'>{total.toLocaleString()}</p>
              </div>
            </div>
          </Col>
        </Row>
        <div className='d-flex justify-content-end mt-1'>
          <Button color='primary' onClick={handleSaveClick}>{t('sales.actions.save')}</Button>
        </div>
      </CardBody>
      {/* /Invoice Total */}

      <span className='invoice-spacing mt-0'></span>
    </Card>
  )
})

InvoiceEditCard.propTypes = {
  invoice: PropTypes.object,
  items: PropTypes.array
}

export default InvoiceEditCard
