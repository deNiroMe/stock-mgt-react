// ** React Imports
import { Link } from 'react-router-dom'

// ** i18n
import { useTranslation } from 'react-i18next'

// ** Reactstrap Imports
import { Card, CardBody, Button } from 'reactstrap'

const PreviewActions = ({ id, setSendSidebarOpen, setAddPaymentOpen }) => {
  const { t } = useTranslation()
  return (
    <Card className='invoice-action-wrapper'>
      <CardBody>
        <Button color='secondary' tag={Link} to={`/purchases/print/${id}`} target='_blank' block outline className='mb-75'>
          {t('purchases.actions.print')}
        </Button>
        <Button tag={Link} to={`/purchases/edit/${id}`} color='secondary' block outline className='mb-75'>
          {t('purchases.actions.edit')}
        </Button>
        <Button color='primary' block className='mb-75' onClick={() => setSendSidebarOpen(true)}>
          {t('purchases.actions.add_product')}
        </Button>
        <Button color='success' block onClick={() => setAddPaymentOpen(true)}>
          {t('purchases.actions.add_payment')}
        </Button>
      </CardBody>
    </Card>
  )
}

export default PreviewActions
