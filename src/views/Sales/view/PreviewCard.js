// ** Reactstrap Imports
import { Card, CardBody, CardText, Row, Col, Table } from 'reactstrap'
import PropTypes from 'prop-types'

import InvoiceHeader from './InvoiceHeader'

const PreviewCard = ({ invoice, items }) => {
  const subtotal = (items || []).reduce((sum, item) => sum + (item.price ?? 0) * (item.quantity ?? 0), 0)

  return invoice !== null ? (
    <Card className='invoice-preview-card'>
      <CardBody className='invoice-padding pb-0'>
        {/* Header */}
        <div className='d-flex justify-content-between flex-md-row flex-column invoice-spacing mt-0'>
          <div>
            <InvoiceHeader/>
            <CardText className='mb-25'>Office 149, 450 South Brand Brooklyn</CardText>
            <CardText className='mb-25'>San Diego County, CA 91905, USA</CardText>
            <CardText className='mb-0'>+1 (123) 456 7891, +44 (876) 543 2198</CardText>
          </div>
          <div className='mt-md-0 mt-2'>
            <h4 className='invoice-title'>
              Invoice <span className='invoice-number'># {invoice.reference}</span>
            </h4>
            <div className='invoice-date-wrapper'>
              <p className='invoice-date-title'>Date :</p>
              <p className='invoice-date'>{invoice.date}</p>
            </div>
            <div className='invoice-date-wrapper'>
              <p className='invoice-date-title'>Invoice To:</p>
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
            <th className='py-1'>Product</th>
            <th className='py-1'>Price</th>
            <th className='py-1'>quantity</th>
            <th className='py-1'>Total</th>
          </tr>
        </thead>
        <tbody>

          {(items || []).map((item, i) => (
            <tr key={i}>
              <td className='py-1'>
                <p className='card-text fw-bold mb-25'>{item.product?.name ?? `Product #${item.productId ?? i + 1}`}</p>
              </td>
              <td className='py-1'>
                <span className='fw-bold'>{item.price}</span>
              </td>
              <td className='py-1'>
                <span className='fw-bold'>{item.quantity}</span>
              </td>
              <td className='py-1'>
                <span className='fw-bold'>{(item.price ?? 0) * (item.quantity ?? 0)}</span>
              </td>
            </tr>
          ))}

        </tbody>
      </Table>
      {/* /Invoice Description */}

      {/* Total & Sales Person */}
      <CardBody className='invoice-padding pb-0'>
        <Row className='invoice-sales-total-wrapper'>
          <Col className='mt-md-0 mt-3' md='6' order={{ md: 1, lg: 2 }}>
            <CardText className='mb-0'>
              <span className='fw-bold'>Sales Person:</span> <span className='ms-75'>{invoice.salesPerson.name}</span>
            </CardText>
          </Col>
          <Col className='d-flex justify-content-end' md='6' order={{ md: 2, lg: 1 }}>
            <div className='invoice-total-wrapper'>
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>Subtotal:</p>
                <p className='invoice-total-amount'>{subtotal.toLocaleString()}</p>
              </div>
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>Discount:</p>
                <p className='invoice-total-amount'>0</p>
              </div>
              <hr className='my-50' />
              <div className='invoice-total-item'>
                <p className='invoice-total-title'>Total:</p>
                <p className='invoice-total-amount'>{subtotal.toLocaleString()}</p>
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
