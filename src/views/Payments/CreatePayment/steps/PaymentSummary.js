// ** React Imports
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'

// ** i18n
import { useTranslation } from 'react-i18next'

// ** Skin
import { useSkin } from '@hooks/useSkin'

// ** Axios
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'

// ** SweetAlert2
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Reactstrap
import { Row, Col, Table, Button } from 'reactstrap'

// ** Icons
import { ArrowLeft } from 'react-feather'

const MySwal = withReactContent(Swal)
const fmt = n => Number(n ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const PaymentSummary = ({ stepper, paymentSource, paymentInfo, ventilations = [] }) => {
  const { t }    = useTranslation()
  const { skin } = useSkin()
  const navigate = useNavigate()

  const [submitting, setSubmitting] = useState(false)

  const totalAmount = ventilations.reduce((sum, v) => sum + (Number(v.amountToPay) || 0), 0)

  const methodLabel = {
    CASH:     t('payments.info.method.cash'),
    CARD:     t('payments.info.method.card'),
    TRANSFER: t('payments.info.method.transfer'),
    CHECK:    t('payments.info.method.check')
  }[paymentInfo?.method] ?? paymentInfo?.method ?? '—'

  const handleSubmit = async () => {
    const payload = {
      sourceType:    paymentSource.type.toUpperCase(),
      source:        { id: String(paymentSource.id), name: paymentSource.name },
      totalAmount,
      paymentMethod: paymentInfo?.method ?? 'CASH',
      date:          paymentInfo?.date   ?? '',
      time:          paymentInfo?.time   ?? '',
      ventilations:  ventilations.map(v => ({
        reference:  v.reference,
        paidAmount: Number(v.amountToPay) || 0
      }))
    }

    setSubmitting(true)
    try {
      const res = await axios.post(`${BASE_URL}/payments/add`, payload)
      const id  = res.data?.id ?? res.data?.reference ?? ''
      await MySwal.fire({
        icon:               'success',
        title:              t('payments.swal.success.title'),
        text:               t('payments.swal.success.text'),
        confirmButtonText:  t('payments.swal.success.confirmButtonText'),
        confirmButtonColor: '#7367f0',
        customClass:        { popup: skin === 'dark' ? 'dark-layout' : '' }
      })
      navigate(`/payments/view/${id}`)
    } catch {
      MySwal.fire({
        icon:               'error',
        title:              t('payments.swal.error.title'),
        text:               t('payments.swal.error.text'),
        confirmButtonText:  t('payments.swal.error.confirmButtonText'),
        confirmButtonColor: '#7367f0',
        customClass:        { popup: skin === 'dark' ? 'dark-layout' : '' }
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>

      {/* ── Source + Payment Info ── */}
      <Row className='mb-1'>
        <Col md='6' className='mb-1'>
          <h6 className='fw-bold mb-75'>{t('payments.summary.source')}</h6>
          <p className='mb-25'>
            <span className='fw-bold'>{t('payments.summary.type')} :</span>{' '}
            {paymentSource?.type === 'client' ? t('payments.table.client') : t('payments.table.supplier')}
          </p>
          <p className='mb-0'>
            <span className='fw-bold'>{t('payments.summary.name')} :</span>{' '}
            {paymentSource?.name ?? '—'}
          </p>
        </Col>
        <Col md='6' className='mb-1'>
          <h6 className='fw-bold mb-75'>{t('payments.summary.payment_info')}</h6>
          <p className='mb-25'>
            <span className='fw-bold'>{t('payments.info.payed_price')} :</span>{' '}
            {fmt(paymentInfo?.payedPrice)}
          </p>
          <p className='mb-25'>
            <span className='fw-bold'>{t('payments.info.payment_method')} :</span>{' '}
            {methodLabel}
          </p>
          <p className='mb-25'>
            <span className='fw-bold'>{t('payments.info.date')} :</span>{' '}
            {paymentInfo?.date ?? '—'}
          </p>
          <p className='mb-0'>
            <span className='fw-bold'>{t('payments.info.time')} :</span>{' '}
            {paymentInfo?.time ?? '—'}
          </p>
        </Col>
      </Row>

      <hr className='my-1' />

      {/* ── Ventilation table (read-only) ── */}
      <Table responsive className='mb-1'>
        <thead>
          <tr>
            <th className='py-1'>{t('payments.table.reference')}</th>
            <th className='py-1 text-end'>{t('payments.table.total_price')}</th>
            <th className='py-1 text-end'>{t('payments.table.paid_amount')}</th>
            <th className='py-1 text-end'>{t('payments.table.amount_to_pay')}</th>
          </tr>
        </thead>
        <tbody>
          {ventilations.length === 0 ? (
            <tr>
              <td colSpan={4} className='text-center text-muted py-1'>—</td>
            </tr>
          ) : (
            ventilations.map((v, i) => (
              <tr key={i}>
                <td className='py-1'>{v.reference}</td>
                <td className='py-1 text-end'>{fmt(v.totalAmount)}</td>
                <td className='py-1 text-end'>{fmt(v.payedAmount)}</td>
                <td className='py-1 text-end fw-bold'>{fmt(v.amountToPay)}</td>
              </tr>
            ))
          )}
        </tbody>
        <tfoot>
          <tr className='border-top'>
            <td colSpan={3} className='py-1 fw-bold'>{t('payments.summary.total_to_pay')}</td>
            <td className='py-1 text-end fw-bold'>{fmt(totalAmount)}</td>
          </tr>
        </tfoot>
      </Table>

      {/* ── Navigation ── */}
      <div className='d-flex justify-content-between mt-1'>
        <Button outline color='secondary' onClick={() => stepper?.previous()}>
          <ArrowLeft size={14} className='align-middle me-25' />
          <span className='align-middle'>{t('app.buttons.previous')}</span>
        </Button>
        <Button color='success' disabled={submitting} onClick={handleSubmit}>
          {submitting ? t('payments.table.submitting') : t('payments.table.submit')}
        </Button>
      </div>

    </div>
  )
}

PaymentSummary.propTypes = {
  stepper:       PropTypes.object,
  paymentSource: PropTypes.object,
  paymentInfo:   PropTypes.object,
  ventilations:  PropTypes.array
}

export default PaymentSummary
