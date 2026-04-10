// ** React Imports
import { useState } from 'react'
import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'

// ** i18n
import { useTranslation } from 'react-i18next'

// ** Reactstrap Imports
import { Card, CardHeader, CardBody, Collapse, Table } from 'reactstrap'

// ** Icons
import { ChevronDown, ChevronUp } from 'react-feather'

const PaymentsCard = ({ payments = [] }) => {
  const { t } = useTranslation()
  const [open, setOpen] = useState(true)

  const total = payments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0)

  return (
    <Card className='mt-1'>
      <CardHeader
        className='d-flex justify-content-between align-items-center py-75'
        onClick={() => setOpen(o => !o)}
        style={{ cursor: 'pointer' }}
      >
        <h6 className='mb-0'>{t('sales.payments_card.title')}</h6>
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </CardHeader>

      <Collapse isOpen={open}>
        <CardBody className='p-0'>
          <Table className='mb-0' size='sm' responsive>
            <thead>
              <tr>
                <th className='ps-1'>{t('sales.payments_card.reference')}</th>
                <th className='text-end pe-1'>{t('sales.payments_card.amount')}</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr>
                  <td colSpan={2} className='text-center text-muted py-1'>
                    {t('sales.payments_card.empty')}
                  </td>
                </tr>
              ) : (
                payments.map(p => {
                  const paymentId = p.paymentRef ? Number(p.paymentRef.replace(/^[A-Z]+0*/, '')) : p.id
                  return (
                  <tr key={paymentId ?? p.paymentRef}>
                    <td className='ps-1'>
                      <Link to={`/payments/view/${paymentId}`}>{p.paymentRef}</Link>
                    </td>
                    <td className='text-end pe-1 fw-bold'>
                      {Number(p.amount || 0).toLocaleString()}
                    </td>
                  </tr>
                  )
                })
              )}
            </tbody>
            {payments.length > 0 && (
              <tfoot>
                <tr className='border-top fw-bold'>
                  <td className='ps-1'>{t('sales.payments_card.total')}</td>
                  <td className='text-end pe-1'>{total.toLocaleString()}</td>
                </tr>
              </tfoot>
            )}
          </Table>
        </CardBody>
      </Collapse>
    </Card>
  )
}

PaymentsCard.propTypes = {
  payments: PropTypes.array
}

export default PaymentsCard
