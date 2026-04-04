// ** React Imports
import { Fragment } from 'react'

// ** Reactstrap Imports
import { Card, CardBody, Badge, Row } from 'reactstrap'

// ** Third Party
import { DollarSign } from 'react-feather'
import { useTranslation } from 'react-i18next'
import PropTypes from 'prop-types'


const PaymentInfoCard = ({ payment }) => {
  const { t } = useTranslation()

  return (
    <Fragment>
      <Card>
        <CardBody>
          {/* Total amount stat */}
          <div className='d-flex justify-content-around my-2 pt-75'>
            <div className='d-flex align-items-start'>
              <Badge color='light-success' className='rounded p-75'>
                <DollarSign className='font-medium-2' />
              </Badge>
              <div className='ms-75'>
                <h4 className='mb-0'>
                  {Number(payment.totalAmount ?? 0).toLocaleString()}
                </h4>
                <small>{t('payments.card.total')}</small>
              </div>
            </div>
          </div>

          {/* Details list */}
          <h4 className='fw-bolder border-bottom pb-50 mb-1 text-center'>
            {t('payments.card.details')}
          </h4>
          <div className='info-container'>
            <ul className='list-unstyled'>
              <li className='mb-75'>
                <span className='fw-bolder me-25'>{t('payments.card.reference')}</span>
                <span className='float-end pe-2'>{payment.reference}</span>
              </li>
              <li className='mb-75'>
                <span className='fw-bolder me-25'>{t('payments.card.date')}</span>
                <span className='float-end pe-2'>{payment.date}</span>
              </li>
              <li className='mb-75'>
                <span className='fw-bolder me-25'>{t('payments.card.type')}</span>
                <span className='float-end pe-2'>
                  <Badge color='light-primary' pill>{payment.type}</Badge>
                </span>
              </li>
              <li className='mb-75'>
                <span className='fw-bolder me-25'>{t('payments.card.client')}</span>
                <span className='float-end pe-2'>{payment.source?.name ?? '—'}</span>
              </li>
              <li className='mb-75'>
                <span className='fw-bolder me-25'>{t('payments.card.total_amount')}</span>
                <span className='float-end pe-2'>
                  {Number(payment.totalAmount ?? 0).toLocaleString()}
                </span>
              </li>
            </ul>
          </div>
        </CardBody>
      </Card>
    </Fragment>
  )
}

PaymentInfoCard.propTypes = {
  payment: PropTypes.object.isRequired
}

export default PaymentInfoCard
