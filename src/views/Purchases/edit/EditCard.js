// ** React Imports
import { useState, forwardRef, useImperativeHandle } from 'react'
import PropTypes from 'prop-types'

// ** i18n
import { useTranslation } from 'react-i18next'

// ** Third Party Components
import Flatpickr from 'react-flatpickr'
import { Trash2, Hash } from 'react-feather'

// ** Reactstrap Imports
import {
  Row, Col, Card, Input, Label, Button,
  CardBody, CardText, InputGroup, InputGroupText
} from 'reactstrap'

// ** Styles
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'

const InvoiceEditCard = forwardRef(({ purchase, items = [], onSave }, ref) => {

  const { t } = useTranslation()

  // Pre-fill date from purchase — parse "dd/mm/yyyy" if needed
  const parseDate = str => {
    if (!str) return new Date()
    const parts = str.split('/')
    if (parts.length === 3) return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`)
    return new Date(str)
  }

  const [picker, setPicker]         = useState(parseDate(purchase?.date))
  const [timePicker, setTimePicker] = useState(new Date())
  const [rows, setRows]             = useState(
    items.map(item => ({ ...item, price: item.price ?? 0, quantity: item.quantity ?? 1 }))
  )
  const [paidAmount, setPaidAmount] = useState(purchase?.payedAmount ?? purchase?.totalAmount ?? '')
  const [discount,   setDiscount]   = useState(Number(purchase?.discount ?? 0))

  const deleteRow = index => setRows(prev => prev.filter((_, i) => i !== index))

  const updateRow = (index, field, value) => {
    setRows(prev => prev.map((row, i) => i === index ? { ...row, [field]: value } : row))
  }

  const formatDate = date => {
    if (!date) return ''
    const d = Array.isArray(date) ? date[0] : date
    const day   = String(d.getDate()).padStart(2, '0')
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const year  = d.getFullYear()
    return `${day}/${month}/${year}`
  }

  const formatTime = date => {
    if (!date) return ''
    const d = Array.isArray(date) ? date[0] : date
    const h = String(d.getHours()).padStart(2, '0')
    const m = String(d.getMinutes()).padStart(2, '0')
    return `${h}:${m}`
  }

  // Expose payload builder to parent via ref
  useImperativeHandle(ref, () => ({
    getPayload: () => ({
      id: String(purchase?.id ?? ''),
      date: formatDate(picker),
      time: formatTime(timePicker),
      payedAmount: Number(paidAmount) || 0,
      discount: Number(discount) || 0,
      items: rows.map(row => ({
        id: String(row.id ?? ''),
        price: Number(row.price) || 0,
        quantity: Number(row.quantity) || 1
      }))
    })
  }))

  const subtotal = rows.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  )
  const total = Math.max(0, subtotal - (Number(discount) || 0))

  return (
    <Card className='invoice-preview-card'>

      {/* ── Header ── */}
      <CardBody className='invoice-padding pb-0'>
        <div className='d-flex justify-content-between flex-md-row flex-column invoice-spacing mt-0'>
          <div>
            <div className='logo-wrapper'>
              <svg viewBox='0 0 139 95' version='1.1' height='24'>
                <defs>
                  <linearGradient id='invoice-linearGradient-1' x1='100%' y1='10.5120544%' x2='50%' y2='89.4879456%'>
                    <stop stopColor='#000000' offset='0%'></stop>
                    <stop stopColor='#FFFFFF' offset='100%'></stop>
                  </linearGradient>
                  <linearGradient id='invoice-linearGradient-2' x1='64.0437835%' y1='46.3276743%' x2='37.373316%' y2='100%'>
                    <stop stopColor='#EEEEEE' stopOpacity='0' offset='0%'></stop>
                    <stop stopColor='#FFFFFF' offset='100%'></stop>
                  </linearGradient>
                </defs>
                <g stroke='none' strokeWidth='1' fill='none' fillRule='evenodd'>
                  <g transform='translate(-400.000000, -178.000000)'>
                    <g transform='translate(400.000000, 178.000000)'>
                      <path className='text-primary'
                        d='M-5.68434189e-14,2.84217094e-14 L39.1816085,2.84217094e-14 L69.3453773,32.2519224 L101.428699,2.84217094e-14 L138.784583,2.84217094e-14 L138.784199,29.8015838 C137.958931,37.3510206 135.784352,42.5567762 132.260463,45.4188507 C128.736573,48.2809251 112.33867,64.5239941 83.0667527,94.1480575 L56.2750821,94.1480575 L6.71554594,44.4188507 C2.46876683,39.9813776 0.345377275,35.1089553 0.345377275,29.8015838 C0.345377275,24.4942122 0.230251516,14.560351 -5.68434189e-14,2.84217094e-14 Z'
                        style={{ fill: 'currentColor' }}></path>
                      <path
                        d='M69.3453773,32.2519224 L101.428699,1.42108547e-14 L138.784583,1.42108547e-14 L138.784199,29.8015838 C137.958931,37.3510206 135.784352,42.5567762 132.260463,45.4188507 C128.736573,48.2809251 112.33867,64.5239941 83.0667527,94.1480575 L56.2750821,94.1480575 L32.8435758,70.5039241 L69.3453773,32.2519224 Z'
                        fill='url(#invoice-linearGradient-1)' opacity='0.2'></path>
                      <polygon fill='#000000' opacity='0.049999997' points='69.3922914 32.4202615 32.8435758 70.5039241 54.0490008 16.1851325'></polygon>
                      <polygon fill='#000000' opacity='0.099999994' points='69.3922914 32.4202615 32.8435758 70.5039241 58.3683556 20.7402338'></polygon>
                      <polygon fill='url(#invoice-linearGradient-2)' opacity='0.099999994' points='101.428699 0 83.0667527 94.1480575 130.378721 47.0740288'></polygon>
                    </g>
                  </g>
                </g>
              </svg>
              <h3 className='text-primary invoice-logo'>{t('purchases.invoice.logo')}</h3>
            </div>
            <p className='card-text mb-25'>{t('purchases.invoice.address_line1')}</p>
            <p className='card-text mb-25'>{t('purchases.invoice.address_line2')}</p>
            <p className='card-text mb-0'>{t('purchases.invoice.phone')}</p>
          </div>

          <div className='invoice-number-date mt-md-0 mt-2'>
            <div style={{ minWidth: '220px' }}>
              <div className='d-flex align-items-center mb-1'>
                <span className='fw-bold me-1' style={{ minWidth: '80px' }}>{t('purchases.invoice.title')}</span>
                <InputGroup className='input-group-merge invoice-edit-input-group disabled'>
                  <InputGroupText>
                    <Hash size={15} />
                  </InputGroupText>
                  <Input
                    className='invoice-edit-input'
                    value={purchase?.reference ?? ''}
                    disabled
                  />
                </InputGroup>
              </div>
              <div className='d-flex align-items-center mb-1'>
                <span className='fw-bold me-1' style={{ minWidth: '80px' }}>{t('purchases.invoice.date')}:</span>
                <Flatpickr
                  value={picker}
                  onChange={date => setPicker(date)}
                  options={{ dateFormat: 'd/m/Y' }}
                  className='form-control invoice-edit-input date-picker'
                />
              </div>
              <div className='d-flex align-items-center mb-1'>
                <span className='fw-bold me-1' style={{ minWidth: '80px' }}>{t('purchases.invoice.time')}:</span>
                <Flatpickr
                  value={timePicker}
                  onChange={date => setTimePicker(date)}
                  options={{
                    enableTime: true,
                    noCalendar: true,
                    dateFormat: 'H:i',
                    time_24hr: true
                  }}
                  className='form-control invoice-edit-input'
                />
              </div>
            </div>
          </div>
        </div>
      </CardBody>

      <hr className='invoice-spacing' />

      {/* ── Product rows ── */}
      <CardBody className='invoice-padding invoice-product-details'>
        {rows.map((item, i) => (
          <Row key={i} className='repeater-wrapper'>
            <Col className='d-flex product-details-border position-relative pe-0' sm='12'>
              <Row className='w-100 pe-lg-0 pe-1 py-2 align-items-end'>
                <Col className='mb-lg-0 mb-2' lg='5' sm='12'>
                  <CardText className='col-title mb-md-50 mb-0'>{t('purchases.invoice.table.item')}</CardText>
                  <Input value={item.product?.name ?? ''} disabled />
                </Col>
                <Col className='mb-lg-0 mb-2' lg='3' sm='12'>
                  <CardText className='col-title mb-md-50 mb-0'>{t('purchases.invoice.table.price')}</CardText>
                  <Input
                    type='number'
                    value={item.price}
                    onChange={e => updateRow(i, 'price', e.target.value)}
                  />
                </Col>
                <Col className='mb-lg-0 mb-2' lg='3' sm='12'>
                  <CardText className='col-title mb-md-50 mb-0'>{t('purchases.invoice.table.qty')}</CardText>
                  <Input
                    type='number'
                    value={item.quantity}
                    onChange={e => updateRow(i, 'quantity', e.target.value)}
                  />
                </Col>
              </Row>
              <div className='d-flex align-items-center justify-content-center border-start invoice-product-actions px-25'>
                <Trash2 size={18} className='cursor-pointer text-danger' onClick={() => deleteRow(i)} />
              </div>
            </Col>
          </Row>
        ))}
      </CardBody>

      {/* ── Totals ── */}
      <CardBody className='invoice-padding'>
        <Row className='invoice-sales-total-wrapper'>
          <Col className='mt-md-0 mt-3' md={{ size: '6', order: 1 }} xs={{ size: 12, order: 2 }}>
            <div className='d-flex align-items-center mb-1'>
              <Label for='paid-amount' className='form-label mb-0 me-50 text-nowrap'>
                {t('purchases.invoice.paid_amount')}:
              </Label>
              <Input
                type='number'
                id='paid-amount'
                value={paidAmount}
                onChange={e => setPaidAmount(e.target.value)}
              />
            </div>
          </Col>
          <Col className='d-flex justify-content-end' md={{ size: '6', order: 2 }} xs={{ size: 12, order: 1 }}>
            <div className='invoice-total-wrapper'>
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>{t('purchases.invoice.subtotal')}:</p>
                <p className='invoice-total-amount'>{subtotal.toLocaleString()}</p>
              </div>
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>{t('purchases.invoice.discount')}:</p>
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
                <p className='invoice-total-title'>{t('purchases.invoice.total')}:</p>
                <p className='invoice-total-amount'>{total.toLocaleString()}</p>
              </div>
            </div>
          </Col>
        </Row>
        <div className='d-flex justify-content-end mt-1'>
          <Button color='primary' onClick={onSave}>{t('app.buttons.save')}</Button>
        </div>
      </CardBody>

      <span className='invoice-spacing mt-0'></span>

    </Card>
  )
})

InvoiceEditCard.propTypes = {
  purchase: PropTypes.object,
  items: PropTypes.array,
  onSave: PropTypes.func
}

export default InvoiceEditCard
