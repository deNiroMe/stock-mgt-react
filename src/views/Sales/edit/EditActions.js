// ** React Imports
import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

// ** Reactstrap Imports
import { Card, CardBody, Button, Input } from 'reactstrap'
import PropTypes from 'prop-types'

export const EditActions = ({ id, setSendSidebarOpen, setAddPaymentOpen, onSave }) => {
  const { t } = useTranslation()

  return (
    <Fragment>
      <Card className='invoice-action-wrapper'>
        <CardBody>
          <Button tag={Link} to={`/sales/view/${id}`} color='primary' block outline className='mb-75'>
            {t('sales.actions.preview')}
          </Button>
          <Button color='primary' block outline className='mb-75' onClick={onSave}>
            {t('sales.actions.save')}
          </Button>
          <Button color='primary' block className='mb-75' onClick={() => setSendSidebarOpen(true)}>
            {t('sales.actions.add_product')}
          </Button>
          <Button color='success' block onClick={() => setAddPaymentOpen(true)}>
            {t('sales.actions.add_payment')}
          </Button>
        </CardBody>
      </Card>
    </Fragment>
  )
}

EditActions.propTypes = {
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  setSendSidebarOpen: PropTypes.func,
  setAddPaymentOpen: PropTypes.func
}

export default EditActions
