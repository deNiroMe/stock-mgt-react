// ** React Imports
import { forwardRef, useImperativeHandle, useState, useEffect, useCallback } from 'react'

// ** i18n
import { useTranslation } from 'react-i18next'

// ** Axios
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'

// ** Third Party Components
import Flatpickr from 'react-flatpickr'
import Select from 'react-select'
import DataTable from 'react-data-table-component'
import { ChevronDown } from 'react-feather'
import PropTypes from 'prop-types'

// ** Reactstrap Imports
import { Card, CardBody, Row, Col, Form, Input, Label, Spinner, FormFeedback } from 'reactstrap'

// ** Styles
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'


const fmt = n => Number(n ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// Local input that keeps its own state while typing and only
// commits the value to the parent table on blur — prevents
// react-data-table-component from remounting the input on every keystroke.
const AmountInput = ({ value, max, disabled, onCommit }) => {
  const [local, setLocal] = useState(value)

  useEffect(() => { setLocal(value) }, [value])

  return (
    <Input
      type='number'
      bsSize='sm'
      value={local}
      min={0}
      max={max}
      disabled={disabled}
      onChange={e => setLocal(e.target.value)}
      onBlur={e => onCommit(e.target.value)}
    />
  )
}

const EditCard = forwardRef(({ payment }, ref) => {
  const { t } = useTranslation()

  // Form state — prefilled from existing payment
  const [date,        setDate]        = useState(payment.date ?? '')
  const [time,        setTime]        = useState(payment.time ?? '')
  const [totalAmount, setTotalAmount] = useState(String(payment.totalAmount ?? ''))
  const [method,      setMethod]      = useState(payment.paymentMethod ?? 'CASH')
  const [amountError, setAmountError] = useState(null)

  // Table state
  const [rows,    setRows]    = useState([])
  const [loading, setLoading] = useState(false)

  const paymentMethods = [
    { value: 'CASH',     label: t('payments.info.method.cash') },
    { value: 'CARD',     label: t('payments.info.method.card') },
    { value: 'TRANSFER', label: t('payments.info.method.transfer') },
    { value: 'CHECK',    label: t('payments.info.method.check') }
  ]

  // Fetch sales / purchases for this payment's source and prefill ventilation
  useEffect(() => {
    if (!payment?.source?.id) return

    const isSupplier = ['SUPPLIER', 'PURCHASE', 'PURACHASE'].includes(
      String(payment.type ?? '').toUpperCase()
    )
    const url = isSupplier
      ? `${BASE_URL}/purchases/supplier/${payment.source.id}`
      : `${BASE_URL}/sales/client/${payment.source.id}`

    // Build a map of existing ventilation amounts keyed by reference
    const vMap = {}
    ;(payment.ventilation ?? []).forEach(v => {
      vMap[String(v.reference)] = Number(v.payedAmount ?? v.paidAmount ?? v.amount ?? 0)
    })

    setLoading(true)
    axios
      .get(url)
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : []

        // Include rows that are either already ventilated or still have an unpaid balance
        const relevant = data.filter(item => {
          const refKey = String(item.reference ?? item.id ?? '')
          return (refKey in vMap) || (Number(item.totalAmount) !== Number(item.payedAmount))
        })

        const sorted = [...relevant].sort((a, b) =>
          (b.reference ?? '').localeCompare(a.reference ?? '')
        )

        setRows(
          sorted.map(item => {
            const refKey          = String(item.reference ?? item.id ?? '')
            const inVentilation   = refKey in vMap
            const ventilatedAmt   = vMap[refKey] ?? 0
            // For ventilated items, add back the previously allocated amount so the
            // user can see the true available balance (backend will undo old allocation on save)
            const available = (Number(item.totalAmount) - Number(item.payedAmount)) +
                              (inVentilation ? ventilatedAmt : 0)
            return {
              reference:         item.reference ?? item.id,
              date:              item.date ?? '—',
              totalAmount:       item.totalAmount ?? 0,
              payedAmount:       item.payedAmount ?? 0,
              available,
              amountToPay:       inVentilation ? ventilatedAmt : 0,
              distributedAmount: inVentilation ? ventilatedAmt : 0,
              selected:          inVentilation
            }
          })
        )
      })
      .catch(() => setRows([]))
      .finally(() => setLoading(false))
  }, [payment?.id])

  // Expose getData() and setAmountError() to parent via ref
  useImperativeHandle(ref, () => ({
    getData: () => ({
      date,
      time,
      totalAmount: Number(totalAmount),
      method,
      amountError: (!totalAmount || Number(totalAmount) <= 0) ? t('payments.info.price_min') : null,
      ventilations: rows
        .filter(r => r.selected && Number(r.amountToPay) > 0)
        .map(r => ({ reference: r.reference, paidAmount: Number(r.amountToPay) }))
    }),
    setAmountError
  }))

  const toggleSelected = index => {
    setRows(prev =>
      prev.map((row, i) => {
        if (i !== index) return row
        const nowSelected = !row.selected
        return { ...row, selected: nowSelected, amountToPay: nowSelected ? row.distributedAmount : 0 }
      })
    )
  }

  const updateAmountToPay = useCallback((index, value) => {
    setRows(prev => prev.map((row, i) => (i === index ? { ...row, amountToPay: value } : row)))
  }, [])

  const columns = [
    {
      name: '',
      width: '5%',
      cell: (row, index) => (
        <div className='form-check form-check-success'>
          <Input
            type='checkbox'
            checked={row.selected}
            onChange={() => toggleSelected(index)}
          />
        </div>
      )
    },
    {
      name: t('payments.table.reference'),
      width: '18%',
      sortable: true,
      selector: row => row.reference
    },
    {
      name: t('payments.table.date'),
      width: '15%',
      sortable: true,
      selector: row => row.date
    },
    {
      name: t('payments.table.total_price'),
      width: '15%',
      sortable: true,
      selector: row => fmt(row.totalAmount)
    },
    {
      name: t('payments.table.paid_amount'),
      width: '15%',
      sortable: true,
      selector: row => fmt(row.payedAmount)
    },
    {
      name: t('payments.table.remaining'),
      width: '13%',
      selector: row => fmt(row.available)
    },
    {
      name: t('payments.table.amount_to_pay'),
      width: '19%',
      cell: (row, index) => (
        <AmountInput
          value={row.amountToPay ?? 0}
          max={row.available}
          disabled={!row.selected}
          onCommit={val => updateAmountToPay(index, val)}
        />
      )
    }
  ]

  return (
    <Card>
      <CardBody>
        {/* ── Form Fields ─────────────────────────────────── */}
        <Form>
          <Row>
            <Col md='6' sm='12' className='mb-1'>
              <Label className='form-label' for='edit-total-amount'>
                {t('payments.info.payed_price')} <span className='text-danger'>*</span>
              </Label>
              <Input
                type='number'
                id='edit-total-amount'
                value={totalAmount}
                invalid={!!amountError}
                onChange={e => {
                  setTotalAmount(e.target.value)
                  setAmountError(null)
                }}
              />
              {amountError && <FormFeedback>{amountError}</FormFeedback>}
            </Col>

            <Col md='6' sm='12' className='mb-1'>
              <Label className='form-label' for='edit-method'>
                {t('payments.info.payment_method')}
              </Label>
              <Select
                inputId='edit-method'
                isClearable={false}
                onChange={opt => setMethod(opt.value)}
                value={paymentMethods.find(m => m.value === method) ?? paymentMethods[0]}
                options={paymentMethods}
                className='react-select'
                classNamePrefix='select'
              />
            </Col>

            <Col md='6' sm='12' className='mb-1'>
              <Label className='form-label' for='edit-date'>
                {t('payments.info.date')}
              </Label>
              <Flatpickr
                id='edit-date'
                className='form-control'
                value={date}
                options={{ allowInput: true }}
                onChange={d => setDate(d[0].toLocaleDateString())}
              />
            </Col>

            <Col md='6' sm='12' className='mb-1'>
              <Label className='form-label' for='edit-time'>
                {t('payments.info.time')}
              </Label>
              <Flatpickr
                id='edit-time'
                className='form-control'
                value={time}
                options={{
                  allowInput: true,
                  enableTime: true,
                  noCalendar: true,
                  dateFormat: 'H:i',
                  time_24hr:  true
                }}
                onChange={d => setTime(d[0].toLocaleTimeString().substring(0, 5))}
              />
            </Col>
          </Row>
        </Form>

        {/* ── Ventilation Table ───────────────────────────── */}
        <h6 className='fw-bolder mt-2 mb-1'>{t('payments.ventilations.title')}</h6>

        {loading && (
          <div className='d-flex justify-content-center py-3'>
            <Spinner color='primary' />
          </div>
        )}

        {!loading && (
          <div className='react-dataTable'>
            <DataTable
              noHeader
              responsive
              pagination
              columns={columns}
              data={rows}
              className='react-dataTable'
              sortIcon={<ChevronDown size={10} />}
              noDataComponent={
                <p className='text-muted py-2'>{t('app.tables.no_data')}</p>
              }
            />
          </div>
        )}
      </CardBody>
    </Card>
  )
})

EditCard.displayName = 'EditCard'

EditCard.propTypes = {
  payment: PropTypes.object.isRequired
}

export default EditCard
