// ** React Imports
import { useState, useEffect, Fragment } from 'react'

// ** i18n
import { useTranslation } from 'react-i18next'

// ** Axios
import axios from 'axios'

// ** Router
import { useNavigate } from 'react-router-dom'

// ** SweetAlert2
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Reactstrap Imports
import { Row, Col, Input, Button, Spinner } from 'reactstrap'
import DataTable from 'react-data-table-component'
import { ChevronDown } from 'react-feather'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'

const BASE_URL = 'http://localhost:8090/api/v1'

const fmt = n => Number(n ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/**
 * Distribute a total paid amount across a list of unpaid rows.
 * Returns rows with `amountToPay`, `distributedAmount` and `selected` fields.
 */
const distributeAmount = (rows, total) => {
  let remaining = Number(total) || 0
  return rows.map(row => {
    const needed          = (Number(row.totalAmount) || 0) - (Number(row.payedAmount) || 0)
    const amountToPay     = Math.round(Math.min(remaining, needed) * 100) / 100
    remaining             = Math.max(0, remaining - amountToPay)
    return { ...row, amountToPay, distributedAmount: amountToPay, selected: true }
  })
}

const MySwal = withReactContent(Swal)

const PaymentTable = ({ stepper, paymentSource, paymentInfo }) => {
  const navigate      = useNavigate()
  const { t }         = useTranslation()
  const payedPrice    = paymentInfo?.payedPrice ?? 0

  const [rows,       setRows]       = useState([])
  const [loading,    setLoading]    = useState(false)
  const [error,      setError]      = useState(null)
  const [submitting, setSubmitting] = useState(false)

  // Fetch unpaid sales or purchases when the source/price changes
  useEffect(() => {
    if (!paymentSource?.id) return

    const url = paymentSource.type === 'client'
      ? `${BASE_URL}/sales/client/${paymentSource.id}`
      : `${BASE_URL}/purchases/supplier/${paymentSource.id}`

    setLoading(true)
    setError(null)

    axios.get(url)
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : []

        // Keep only unpaid entries
        const unpaid = data.filter(
          item => Number(item.totalAmount) !== Number(item.payedAmount)
        )

        // Sort by reference descending
        const sorted = [...unpaid].sort((a, b) =>
          (b.reference ?? '').localeCompare(a.reference ?? '')
        )

        setRows(distributeAmount(sorted, payedPrice))
      })
      .catch(() => setError('Failed to load data'))
      .finally(() => setLoading(false))
  }, [paymentSource, payedPrice])

  const toggleSelected = index => {
    setRows(prev => prev.map((row, i) => {
      if (i !== index) return row
      const nowSelected = !row.selected
      return {
        ...row,
        selected:    nowSelected,
        amountToPay: nowSelected ? row.distributedAmount : 0
      }
    }))
  }

  const handleSubmit = async () => {
    const selected = rows.filter(r => r.selected && Number(r.amountToPay) > 0)
    if (!selected.length) {
      MySwal.fire({
        icon:              'warning',
        title:             t('payments.swal.warning.title'),
        text:              t('payments.swal.warning.text'),
        confirmButtonText: t('payments.swal.warning.confirmButtonText'),
        confirmButtonColor: '#7367f0'
      })
      return
    }

    // Validate total paid amount does not exceed sum of ventilation amounts
    const ventilationSum = selected.reduce((sum, r) => sum + Number(r.amountToPay), 0)
    if (Number(payedPrice) > ventilationSum) {
      MySwal.fire({
        icon:              'warning',
        title:             t('payments.swal.ventilation_exceeds.title'),
        text:              t('payments.swal.ventilation_exceeds.text'),
        confirmButtonText: t('payments.swal.ventilation_exceeds.confirmButtonText'),
        confirmButtonColor: '#7367f0'
      })
      return
    }

    const payload = {
      sourceType:    paymentSource.type.toUpperCase(),
      source:        { id: String(paymentSource.id), name: paymentSource.name },
      totalAmount:   ventilationSum,
      paymentMethod: paymentInfo?.method ?? 'CASH',
      date:          paymentInfo?.date ?? '',
      time:          paymentInfo?.time ?? '',
      ventilations:  selected.map(r => ({
        reference:  r.reference,
        paidAmount: Number(r.amountToPay) || 0
      }))
    }

    setSubmitting(true)
    try {
      const res = await axios.post(`${BASE_URL}/payments/add`, payload)
      const id  = res.data?.id ?? res.data?.reference ?? ''
      await MySwal.fire({
        icon:              'success',
        title:             t('payments.swal.success.title'),
        text:              t('payments.swal.success.text'),
        confirmButtonText: t('payments.swal.success.confirmButtonText'),
        confirmButtonColor: '#7367f0'
      })
      navigate(`/payments/view/${id}`)
    } catch {
      MySwal.fire({
        icon:              'error',
        title:             t('payments.swal.error.title'),
        text:              t('payments.swal.error.text'),
        confirmButtonText: t('payments.swal.error.confirmButtonText'),
        confirmButtonColor: '#7367f0'
      })
    } finally {
      setSubmitting(false)
    }
  }

  const updateAmountToPay = (index, value) => {
    setRows(prev => prev.map((row, i) =>
      i === index ? { ...row, amountToPay: value } : row
    ))
  }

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
      width: '16%',
      sortable: true,
      selector: row => row.date
    },
    {
      name: t('payments.table.total_price'),
      width: '16%',
      sortable: true,
      selector: row => fmt(row.totalAmount)
    },
    {
      name: t('payments.table.paid_amount'),
      width: '16%',
      sortable: true,
      selector: row => fmt(row.payedAmount)
    },
    {
      name: t('payments.table.remaining'),
      width: '13%',
      selector: row => fmt(Number(row.totalAmount) - Number(row.payedAmount))
    },
    {
      name: t('payments.table.amount_to_pay'),
      width: '16%',
      cell: (row, index) => (
        <Input
          type='number'
          bsSize='sm'
          value={Number(row.amountToPay ?? 0).toFixed(2)}
          min={0}
          max={Number(row.totalAmount) - Number(row.payedAmount)}
          disabled={!row.selected}
          onChange={e => updateAmountToPay(index, e.target.value)}
        />
      )
    }
  ]

  return (
    <Fragment>
      {!paymentSource && (
        <p className='text-muted text-center py-2'>
          {t('payments.table.incomplete_steps')}
        </p>
      )}

      {paymentSource && (
        <>
          <p className='mb-1'>
            <strong>{paymentSource.type === 'client' ? t('payments.table.client') : t('payments.table.supplier')}:</strong>{' '}
            {paymentSource.name}
            {' · '}
            <strong>{t('payments.table.budget')}:</strong> {fmt(payedPrice)}
          </p>

          {loading && (
            <div className='d-flex justify-content-center py-3'>
              <Spinner color='primary' />
            </div>
          )}

          {error && <p className='text-danger'>{error}</p>}

          {!loading && !error && (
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
                  <p className='text-muted py-2'>
                    {paymentSource.type === 'client' ? t('payments.table.no_unpaid_sales') : t('payments.table.no_unpaid_purchases')}
                  </p>
                }
              />
            </div>
          )}

          <Row className='mt-1 mb-1'>
            <Col className='d-flex flex-row-reverse'>
              <Button color='success' type='button' disabled={submitting} onClick={handleSubmit}>
                {submitting ? t('payments.table.submitting') : t('payments.table.submit')}
              </Button>
            </Col>
          </Row>
        </>
      )}
    </Fragment>
  )
}

export default PaymentTable
