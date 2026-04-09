// ** React Imports
import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

// ** Store & Actions
import { find } from '../store'
import { useSelector, useDispatch } from 'react-redux'

// ** Reactstrap Imports
import { Row, Col, Alert, Card, CardBody, Button } from 'reactstrap'

// ** i18n
import { useTranslation } from 'react-i18next'

// ** Sub-components
import PaymentInfoCard from './PaymentInfoCard'
import PaymentItems from './PaymentItems'

// ** Styles
import '@styles/react/apps/app-users.scss'

const PaymentView = () => {
  const { t } = useTranslation()
  const store = useSelector(state => state.payments)
  const dispatch = useDispatch()
  const { id } = useParams()

  useEffect(() => {
    dispatch(find(id))
  }, [dispatch, id])

  if (!store.payment || !store.payment.id) {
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
    <div className='app-user-view'>
      <Row>
        <Col xl='4' lg='5' xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
          <PaymentInfoCard payment={store.payment} />
          <Card className='invoice-action-wrapper'>
            <CardBody>
              <Button
                tag={Link}
                to={`/payments/edit/${id}`}
                color='primary'
                block
                className='mb-75'
              >
                {t('payments.view.edit')}
              </Button>
            </CardBody>
          </Card>
        </Col>
        <Col xl='8' lg='7' xs={{ order: 0 }} md={{ order: 1, size: 7 }}>
          <PaymentItems />
        </Col>
      </Row>
    </div>
  )
}

export default PaymentView
