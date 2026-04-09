// ** React Imports
import { useRef, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

// ** Store & Actions
import { edit } from '../store'
import { useSelector, useDispatch } from 'react-redux'

// ** i18n
import { useTranslation } from 'react-i18next'

// ** Skin
import { useSkin } from '@hooks/useSkin'

// ** SweetAlert2
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Reactstrap Imports
import { Alert, Row, Col } from 'reactstrap'

// ** Sub-components
import EditCard    from './EditCard'
import EditActions from './EditActions'

// ** Styles
import '@styles/react/apps/app-invoice.scss'

const MySwal = withReactContent(Swal)

// Normalise any date string to dd/MM/yyyy for the API
const toApiDate = dateStr => {
  if (!dateStr) return dateStr
  // yyyy-MM-dd  →  dd/MM/yyyy
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const [yyyy, mm, dd] = dateStr.split('-')
    return `${dd}/${mm}/${yyyy}`
  }
  // already dd/MM/yyyy — return as-is
  return dateStr
}

const PaymentEdit = () => {
  const { t }    = useTranslation()
  const { skin } = useSkin()
  const { id }   = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const store   = useSelector(state => state.payments)
  const cardRef = useRef(null)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    if (!cardRef.current) return

    const { date, time, totalAmount, method, amountError, ventilations } = cardRef.current.getData()

    // Validate amount
    if (amountError) {
      cardRef.current.setAmountError(amountError)
      return
    }

    // Validate at least one ventilation row is selected
    if (!ventilations.length) {
      MySwal.fire({
        icon:               'warning',
        title:              t('payments.swal.warning.title'),
        text:               t('payments.swal.warning.text'),
        confirmButtonText:  t('payments.swal.warning.confirmButtonText'),
        confirmButtonColor: '#7367f0',
        customClass:        { popup: skin === 'dark' ? 'dark-layout' : '' }
      })
      return
    }

    // Validate paid amount matches the sum of selected ventilation amounts exactly
    const ventilationSum = Math.round(ventilations.reduce((sum, v) => sum + Number(v.paidAmount), 0) * 100) / 100
    const roundedTotal   = Math.round(Number(totalAmount) * 100) / 100
    if (roundedTotal !== ventilationSum) {
      MySwal.fire({
        icon:               'warning',
        title:              t('payments.swal.ventilation_mismatch.title'),
        text:               t('payments.swal.ventilation_mismatch.text', {
          total: roundedTotal,
          sum:   ventilationSum
        }),
        confirmButtonText:  t('payments.swal.ventilation_mismatch.confirmButtonText'),
        confirmButtonColor: '#7367f0',
        customClass:        { popup: skin === 'dark' ? 'dark-layout' : '' }
      })
      return
    }

    const payment = store.payment
    const payload = {
      sourceType:    String(payment.type ?? '').toUpperCase(),
      source:        { id: String(payment.source?.id ?? ''), name: payment.source?.name ?? '' },
      totalAmount,
      paymentMethod: method,
      date: toApiDate(date),
      time,
      ventilations
    }

    setSaving(true)
    try {
      await dispatch(edit({ id, data: payload })).unwrap()
      await MySwal.fire({
        icon:               'success',
        title:              t('payments.edit.swal.success.title'),
        text:               t('payments.edit.swal.success.text'),
        confirmButtonText:  t('payments.edit.swal.success.confirmButtonText'),
        confirmButtonColor: '#7367f0',
        customClass:        { popup: skin === 'dark' ? 'dark-layout' : '' }
      })
      navigate(`/payments/view/${id}`)
    } catch {
      MySwal.fire({
        icon:               'error',
        title:              t('payments.edit.swal.error.title'),
        text:               t('payments.edit.swal.error.text'),
        confirmButtonText:  t('payments.edit.swal.error.confirmButtonText'),
        confirmButtonColor: '#7367f0',
        customClass:        { popup: skin === 'dark' ? 'dark-layout' : '' }
      })
    } finally {
      setSaving(false)
    }
  }

  if (!store.payment?.id) {
    return (
      <Alert color='danger'>
        <h4 className='alert-heading'>{t('payments.view.not_found')}</h4>
        <div className='alert-body'>
          <Link to='/payments'>{t('payments.view.back_to_list')}</Link>
        </div>
      </Alert>
    )
  }

  return (
    <div className='invoice-edit-wrapper'>
      <Row className='invoice-edit'>
        <Col xl={9} md={8} sm={12}>
          <EditCard ref={cardRef} payment={store.payment} />
        </Col>
        <Col xl={3} md={4} sm={12}>
          <EditActions id={id} onSave={handleSave} saving={saving} />
        </Col>
      </Row>
    </div>
  )
}

export default PaymentEdit
