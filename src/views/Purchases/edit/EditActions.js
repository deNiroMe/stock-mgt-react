// ** React Imports
import { Fragment } from 'react'
import { Link } from 'react-router-dom'

// ** i18n
import { useTranslation } from 'react-i18next'

// ** Reactstrap Imports
import { Card, CardBody, Button } from 'reactstrap'

const EditActions = ({ id, onSave, setSendSidebarOpen, setAddPaymentOpen }) => {
  const { t } = useTranslation()
  return (
    <Fragment>
      <Card className='invoice-action-wrapper'>
        <CardBody>
          <Button tag={Link} to={`/purchases/view/${id}`} color='primary' block outline className='mb-75'>
            {t('purchases.actions.preview')}
          </Button>
          <Button color='primary' block outline className='mb-75' onClick={onSave}>
            {t('purchases.actions.save')}
          </Button>
          <Button color='primary' block className='mb-75' onClick={() => setSendSidebarOpen(true)}>
            {t('purchases.actions.add_product')}
          </Button>
          <Button color='success' block onClick={() => setAddPaymentOpen(true)}>
            {t('purchases.actions.add_payment')}
          </Button>
        </CardBody>
      </Card>
    </Fragment>
  )
}

export default EditActions
