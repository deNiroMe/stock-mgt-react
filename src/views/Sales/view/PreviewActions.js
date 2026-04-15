// ** React Imports
import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import { useTranslation } from 'react-i18next'

// ** Reactstrap Imports
import { Card, CardBody, Button } from 'reactstrap'

export const PreviewActions = ({ id, setSendSidebarOpen, setAddPaymentOpen }) => {
  const { t } = useTranslation()
  return (
    <Card className='invoice-action-wrapper'>
      <CardBody>
        <Button color='secondary' tag={Link} to={`/sales/print/${id}`} target='_blank' block outline className='mb-75'>
          {t('sales.actions.print')}
        </Button>
        <Button tag={Link} to={`/sales/edit/${id}`} color='secondary' block outline className='mb-75'>
          {t('sales.actions.edit')}
        </Button>
        <Button color='primary' block className='mb-75' onClick={() => setSendSidebarOpen(true)}>
          {t('sales.actions.add_product')}
        </Button>
        <Button color='success' block onClick={() => setAddPaymentOpen(true)}>
          {t('sales.actions.add_payment')}
        </Button>
      </CardBody>
    </Card>
  )
}

PreviewActions.propTypes = {
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  setSendSidebarOpen: PropTypes.func,
  setAddPaymentOpen: PropTypes.func
}

export default PreviewActions
