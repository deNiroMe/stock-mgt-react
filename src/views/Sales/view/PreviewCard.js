// ** Reactstrap Imports
import { Card, CardBody, CardText, Row, Col, Table } from 'reactstrap'
import PropTypes from 'prop-types'
import { useTranslation } from 'react-i18next'
import { formatCurrency } from '@utils'

import InvoiceHeader from './InvoiceHeader'

const PreviewCard = ({ invoice, items }) => {
  const { t, i18n } = useTranslation()
  const subtotal   = (items || []).reduce((sum, item) => sum + (item.price ?? 0) * (item.quantity ?? 0), 0)
  const discount   = Number(invoice?.discount ?? 0)
  const total      = Math.max(0, subtotal - discount)
  const paidAmount = Number(invoice?.payedAmount ?? 0)
  const remaining  = Math.max(0, total - paidAmount)

  return invoice !== null ? (
    <Card className='invoice-preview-card'>
      <CardBody className='invoice-padding pb-0'>
        {/* Header */}
        <div className='d-flex justify-content-between flex-md-row flex-column invoice-spacing mt-0'>
          <div>
            <InvoiceHeader/>
            <CardText className='mb-25'>{t('sales.invoice.address_line1')}</CardText>
            <CardText className='mb-25'>{t('sales.invoice.address_line2')}</CardText>
            <CardText className='mb-0'>{t('sales.invoice.phone')}</CardText>
          </div>
          <div className='mt-md-0 mt-2'>
            <h4 className='invoice-title'>
              {t('sales.invoice.title')} <span className='invoice-number'># {invoice.reference}</span>
            </h4>
            <div className='invoice-date-wrapper'>
              <p className='invoice-date-title'>{t('sales.invoice.date')} :</p>
              <p className='invoice-date'>{invoice.date}</p>
            </div>
            <div className='invoice-date-wrapper'>
              <p className='invoice-date-title'>{t('sales.invoice.invoice_to')} :</p>
              <p className='invoice-date'>{invoice.client.name}</p>
            </div>
          </div>
        </div>
        {/* /Header */}
      </CardBody>

      <hr className='invoice-spacing' />

      {/* Invoice Description */}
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

          {(items || []).map((item, i) => (
            <tr key={i}>
              <td className='py-1'>
                <p className='card-text fw-bold mb-25'>{item.product?.name ?? `Product #${item.productId ?? i + 1}`}</p>
              </td>
              <td className='py-1'>
                <span className='fw-bold'>{formatCurrency(item.price, i18n.language)}</span>
              </td>
              <td className='py-1'>
                <span className='fw-bold'>{item.quantity}</span>
              </td>
              <td className='py-1'>
                <span className='fw-bold'>{formatCurrency((item.price ?? 0) * (item.quantity ?? 0), i18n.language)}</span>
              </td>
            </tr>
          ))}

        </tbody>
      </Table>
      {/* /Invoice Description */}

      {/* Total & Sales Person */}
      <CardBody className='invoice-padding pb-0'>
        <Row className='invoice-sales-total-wrapper align-items-end'>
          <Col className='d-flex flex-column justify-content-end mt-md-0 mt-3' md='6' order={{ md: 1, lg: 2 }}>
            <CardText className='mb-50'>
              <span className='fw-bold'>{t('sales.invoice.payment')}:</span> <span className='ms-75'>{invoice.paymentMethod ?? '—'}</span>
            </CardText>
            <CardText className='mb-0'>
              <span className='fw-bold'>{t('sales.invoice.sales_person')}:</span> <span className='ms-75'>{invoice.salesPerson.name}</span>
            </CardText>
          </Col>
          <Col className='d-flex justify-content-end' md='6' order={{ md: 2, lg: 1 }}>
            <div className='invoice-total-wrapper'>
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>{t('sales.invoice.subtotal')}:</p>
                <p className='invoice-total-amount'>{formatCurrency(subtotal, i18n.language)}</p>
              </div>
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>{t('sales.invoice.discount')}:</p>
                <p className='invoice-total-amount'>{formatCurrency(discount, i18n.language)}</p>
              </div>
              <hr className='my-50' />
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>{t('sales.invoice.total')}:</p>
                <p className='invoice-total-amount'>{formatCurrency(total, i18n.language)}</p>
              </div>
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>{t('sales.invoice.paid_amount')}:</p>
                <p className='invoice-total-amount'>{formatCurrency(paidAmount, i18n.language)}</p>
              </div>
              <hr className='my-50' />
              <div className='invoice-total-item'>
                <p className='invoice-total-title fw-bolder'>{t('sales.invoice.remaining')}:</p>
                <p className='invoice-total-amount fw-bolder'>{formatCurrency(remaining, i18n.language)}</p>
              </div>
            </div>
          </Col>
        </Row>
      </CardBody>
      {/* /Total & Sales Person */}
          
      <span className='invoice-spacing' ></span>

    </Card>
  ) : null
}

PreviewCard.propTypes = {
  invoice: PropTypes.object,
  items: PropTypes.array
}

export default PreviewCard
