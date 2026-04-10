// ** React Imports
import PropTypes from 'prop-types'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import { addCart, resetCart, setCurrentStep } from '../../store/index'

// ** Reactstrap Imports
import {
  CardText, Row, Col, Table, Button
} from 'reactstrap'

// ** Third Party
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'react-feather'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

import InvoiceHeader from '../../../Sales/view/InvoiceHeader'

const SaleSummary = ({ stepper }) => {
  const MySwal = withReactContent(Swal)
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const items    = useSelector(state => state.cart.items)
  const client   = useSelector(state => state.cart.client)
  const cartInfo = useSelector(state => state.cart.cartInfo)

  const isNewClient = !!client.newClient
  const clientName  = isNewClient ? (client.name ?? '—') : (client.selectedClient?.name ?? '—')

  const subtotal  = items.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  )
  const discount   = Number(cartInfo.discount) || 0
  const total      = Math.max(0, subtotal - discount)
  const paidAmount = Number(cartInfo.price) || 0
  const remaining  = Math.max(0, total - paidAmount)

  const displayDate   = cartInfo.date   ?? new Date().toLocaleDateString()
  const displayMethod = cartInfo.method ?? 'CASH'

  const handlePrev = () => {
    if (stepper && stepper.previous) stepper.previous()
    dispatch(setCurrentStep(2))
  }

  const handleSubmitSale = () => {
    dispatch(addCart())
      .unwrap()
      .then((sale) => {
        MySwal.fire({
          icon: 'success',
          title: t('cart.swal.success.title'),
          text:  t('cart.swal.success.text'),
          confirmButtonText: t('cart.swal.success.confirmButtonText'),
          customClass: { confirmButton: 'btn btn-success' }
        }).then(() => {
          dispatch(resetCart())
          navigate(`/sales/view/${sale?.id ?? sale}`)
        })
      })
      .catch(err => {
        const errMsg = typeof err === 'string' ? err : (err?.message || t('cart.swal.error.text'))
        MySwal.fire({
          icon: 'error',
          title: t('cart.swal.error.title'),
          text:  errMsg,
          confirmButtonText: t('cart.swal.error.confirmButtonText'),
          customClass: { confirmButton: 'btn btn-danger' }
        })
      })
  }

  return (
    <div>

      {/* ── Header: logo + invoice meta ── */}
      <div className='d-flex justify-content-between flex-md-row flex-column invoice-spacing mt-0'>
        <div>
          <InvoiceHeader />
          <CardText className='mb-25'>{t('sales.invoice.address_line1')}</CardText>
          <CardText className='mb-25'>{t('sales.invoice.address_line2')}</CardText>
          <CardText className='mb-0'>{t('sales.invoice.phone')}</CardText>
        </div>
        <div className='mt-md-0 mt-2'>
          <h4 className='invoice-title mb-1'>
            {t('sales.invoice.title')} <span className='invoice-number'># —</span>
          </h4>
          <div className='mb-25'>
            <span className='fw-bold'>{t('sales.invoice.date')} :</span>
            <span className='ms-75'>{displayDate}</span>
          </div>
          <div className='mb-25'>
            <span className='fw-bold'>{t('sales.invoice.invoice_to')} :</span>
            <span className='ms-75'>{clientName}</span>
          </div>
          <div className='mb-0'>
            <span className='fw-bold'>{t('sales.invoice.payment')} :</span>
            <span className='ms-75'>{displayMethod}</span>
          </div>
        </div>
      </div>

      <hr className='invoice-spacing' />

      {/* ── Product table ── */}
      <Table responsive>
        <thead>
          <tr>
            <th className='py-1'>{t('sales.invoice.table.product')}</th>
            <th className='py-1'>{t('sales.invoice.table.price')}</th>
            <th className='py-1'>{t('sales.invoice.table.quantity')}</th>
            <th className='py-1'>{t('sales.invoice.table.total')}</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i}>
              <td className='py-1'>
                <p className='card-text fw-bold mb-25'>{item.product?.name ?? `Product #${i + 1}`}</p>
              </td>
              <td className='py-1'><span className='fw-bold'>{item.price}</span></td>
              <td className='py-1'><span className='fw-bold'>{item.quantity}</span></td>
              <td className='py-1'>
                <span className='fw-bold'>{(Number(item.price) || 0) * (Number(item.quantity) || 0)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* ── Totals + buttons ── */}
      <Row className='invoice-sales-total-wrapper align-items-end mb-2'>
        <Col className='d-flex flex-column justify-content-end' md='6'>
          <CardText className='mb-50'>
            <span className='fw-bold'>{t('sales.invoice.payment')} :</span>
            <span className='ms-75'>{displayMethod}</span>
          </CardText>
          <CardText className='mb-0'>
            <span className='fw-bold'>{t('cart.summary.paid_amount')} :</span>
            <span className='ms-75'>{cartInfo.price}</span>
          </CardText>
        </Col>
        <Col className='d-flex justify-content-end' md='6'>
          <div style={{ minWidth: '160px' }}>
            <div className='d-flex justify-content-between mb-25'>
              <span>{t('sales.invoice.subtotal')} :</span>
              <span className='fw-bold ms-2'>{subtotal.toLocaleString()}</span>
            </div>
            <div className='d-flex justify-content-between mb-25'>
              <span>{t('sales.invoice.discount')} :</span>
              <span className='fw-bold ms-2'>{discount.toLocaleString()}</span>
            </div>
            <hr className='my-50' />
            <div className='d-flex justify-content-between mb-25'>
              <span className='fw-bold'>{t('sales.invoice.total')} :</span>
              <span className='fw-bold ms-2'>{total.toLocaleString()}</span>
            </div>
            <div className='d-flex justify-content-between mb-25'>
              <span>{t('sales.invoice.paid_amount')} :</span>
              <span className='fw-bold ms-2'>{paidAmount.toLocaleString()}</span>
            </div>
            <hr className='my-50' />
            <div className='d-flex justify-content-between'>
              <span className='fw-bolder'>{t('sales.invoice.remaining')} :</span>
              <span className='fw-bolder ms-2'>{remaining.toLocaleString()}</span>
            </div>
          </div>
        </Col>
      </Row>

      <hr className='my-50' />

      {/* ── Navigation buttons ── */}
      <div className='d-flex justify-content-between pt-50'>
        <Button color='secondary' outline onClick={handlePrev}>
          <ArrowLeft size={14} className='align-middle me-25' />
          <span className='align-middle'>{t('app.buttons.previous')}</span>
        </Button>
        <Button color='success' onClick={handleSubmitSale}>
          {t('cart.summary.submit')}
        </Button>
      </div>

    </div>
  )
}

SaleSummary.propTypes = {
  stepper: PropTypes.object
}

export default SaleSummary
