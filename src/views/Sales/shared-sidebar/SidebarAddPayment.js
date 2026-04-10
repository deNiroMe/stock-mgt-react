// ** React Imports
import { useState } from 'react'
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

// ** Third Party Components
import Flatpickr from 'react-flatpickr'
import Select from 'react-select'

// ** Reactstrap Imports
import { Form, Label, Button, Input, FormFeedback } from 'reactstrap'

// ** Custom Components
import Sidebar from '@components/sidebar'

// ** Styles
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'

const MySwal = withReactContent(Swal)

const _pad = n => String(n).padStart(2, '0')
const fmt  = n => Number(n ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const SidebarAddPayment = ({ open, toggleSidebar, invoice, operations, onPaymentAdded }) => {
  const { t }    = useTranslation()
  const { skin } = useSkin()

  const now = new Date()

  const [date,        setDate]        = useState(new Date())
  const [time,        setTime]        = useState(`${_pad(now.getHours())}:${_pad(now.getMinutes())}`)
  const [amount,      setAmount]      = useState('')
  const [method,      setMethod]      = useState('CASH')
  const [amountError, setAmountError] = useState(null)
  const [submitting,  setSubmitting]  = useState(false)

  const paymentMethods = [
    { value: 'CASH',     label: t('payments.info.method.cash') },
    { value: 'CARD',     label: t('payments.info.method.card') },
    { value: 'TRANSFER', label: t('payments.info.method.transfer') },
    { value: 'CHECK',    label: t('payments.info.method.check') }
  ]

  // Compute totals from invoice + operations (same logic as PreviewCard)
  const subtotal  = (operations || []).reduce(
    (s, item) => s + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0
  )
  const discount  = Number(invoice?.discount ?? 0)
  const total     = Math.max(0, subtotal - discount)
  const paid      = Number(invoice?.payedAmount ?? 0)
  const remaining = Math.max(0, total - paid)

  const handleSubmit = async () => {
    const numAmount = Number(amount)

    if (!amount || numAmount <= 0) {
      setAmountError(t('payments.info.payed_price_required'))
      return
    }
    if (numAmount > remaining) {
      setAmountError(t('sidebar.add_payment.amount_exceeds_remaining'))
      return
    }
    setAmountError(null)

    // Format date as dd/MM/yyyy
    const d             = Array.isArray(date) ? date[0] : date
    const formattedDate = `${_pad(d.getDate())}/${_pad(d.getMonth() + 1)}/${d.getFullYear()}`

    const payload = {
      sourceType:    'CLIENT',
      source:        { id: String(invoice?.client?.id ?? ''), name: invoice?.client?.name ?? '' },
      totalAmount:   numAmount,
      paymentMethod: method,
      date:          formattedDate,
      time,
      ventilations:  [{ reference: invoice?.reference, paidAmount: numAmount }]
    }

    setSubmitting(true)
    try {
      await axios.post(`${BASE_URL}/payments/add`, payload)
      await MySwal.fire({
        icon:               'success',
        title:              t('payments.swal.success.title'),
        text:               t('payments.swal.success.text'),
        confirmButtonText:  t('payments.swal.success.confirmButtonText'),
        confirmButtonColor: '#7367f0',
        customClass:        { popup: skin === 'dark' ? 'dark-layout' : '' }
      })
      if (onPaymentAdded) onPaymentAdded()
      toggleSidebar()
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
    <Sidebar
      size='lg'
      open={open}
      title={t('sidebar.add_payment.title')}
      headerClassName='mb-1'
      contentClassName='p-0'
      toggleSidebar={toggleSidebar}
    >
      <Form>

        {/* Invoice Total */}
        <div className='mb-1'>
          <p className='mb-0'>
            <span className='fw-bold'>{t('sidebar.add_payment.invoice_total')} :</span>
            <span className='ms-75'>{fmt(total)}</span>
          </p>
        </div>

        {/* Remaining to Pay */}
        <div className='mb-1'>
          <p className='mb-0'>
            <span className='fw-bold'>{t('sidebar.add_payment.remaining')} :</span>
            <span className='ms-75'>{fmt(remaining)}</span>
          </p>
        </div>

        {/* Amount */}
        <div className='mb-1'>
          <Label for='sidebar-amount' className='form-label'>
            {t('sidebar.add_payment.amount')}
          </Label>
          <Input
            type='number'
            id='sidebar-amount'
            placeholder='0.00'
            value={amount}
            invalid={!!amountError}
            onChange={e => { setAmount(e.target.value); setAmountError(null) }}
          />
          {amountError && <FormFeedback>{amountError}</FormFeedback>}
        </div>

        {/* Payment Method */}
        <div className='mb-1'>
          <Label for='sidebar-method' className='form-label'>
            {t('sidebar.add_payment.method')}
          </Label>
          <Select
            inputId='sidebar-method'
            isClearable={false}
            options={paymentMethods}
            value={paymentMethods.find(m => m.value === method) ?? paymentMethods[0]}
            onChange={opt => setMethod(opt.value)}
            className='react-select'
            classNamePrefix='select'
          />
        </div>

        {/* Date */}
        <div className='mb-1'>
          <Label for='sidebar-date' className='form-label'>
            {t('sidebar.add_payment.date')}
          </Label>
          <Flatpickr
            id='sidebar-date'
            className='form-control'
            value={date}
            options={{ allowInput: true, dateFormat: 'd/m/Y' }}
            onChange={d => setDate(d[0])}
          />
        </div>

        {/* Time */}
        <div className='mb-1'>
          <Label for='sidebar-time' className='form-label'>
            {t('sidebar.add_payment.time')}
          </Label>
          <Flatpickr
            id='sidebar-time'
            className='form-control'
            value={time}
            options={{
              allowInput: true,
              enableTime: true,
              noCalendar: true,
              dateFormat: 'H:i',
              time_24hr:  true
            }}
            onChange={d => setTime(`${_pad(d[0].getHours())}:${_pad(d[0].getMinutes())}`)}
          />
        </div>

        {/* Buttons */}
        <div className='d-flex flex-wrap mb-0 justify-content-end'>
          <Button color='secondary' outline className='me-1' onClick={toggleSidebar}>
            {t('app.buttons.cancel')}
          </Button>
          <Button color='primary' disabled={submitting} onClick={handleSubmit}>
            {submitting ? t('sidebar.add_payment.sending') : t('sidebar.add_payment.send')}
          </Button>
        </div>

      </Form>
    </Sidebar>
  )
}

SidebarAddPayment.propTypes = {
  toggleSidebar: PropTypes.func,
  open:          PropTypes.bool,
  invoice:        PropTypes.object,
  operations:     PropTypes.array,
  onPaymentAdded: PropTypes.func
}

export default SidebarAddPayment
