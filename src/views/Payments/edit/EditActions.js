// ** React Imports
import { Fragment } from 'react'
import { Link } from 'react-router-dom'

// ** i18n
import { useTranslation } from 'react-i18next'

// ** Reactstrap Imports
import { Card, CardBody, Button } from 'reactstrap'

// ** PropTypes
import PropTypes from 'prop-types'

const EditActions = ({ id, onSave, saving }) => {
  const { t } = useTranslation()

  return (
    <Fragment>
      <Card className='invoice-action-wrapper'>
        <CardBody>
          <Button
            tag={Link}
            to={`/payments/view/${id}`}
            color='primary'
            block
            outline
            className='mb-75'
          >
            {t('payments.edit.actions.preview')}
          </Button>
          <Button
            color='primary'
            block
            className='mb-75'
            disabled={saving}
            onClick={onSave}
          >
            {saving ? t('payments.edit.actions.saving') : t('payments.edit.actions.save')}
          </Button>
        </CardBody>
      </Card>
    </Fragment>
  )
}

EditActions.propTypes = {
  id:     PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onSave: PropTypes.func,
  saving: PropTypes.bool
}

EditActions.defaultProps = {
  saving: false
}

export default EditActions
