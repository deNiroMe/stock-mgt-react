// ** React Imports
import PropTypes from 'prop-types'
// ** Reactstrap Imports
import { Modal, ModalHeader, ModalBody, Badge, Table } from 'reactstrap'
// ** Translation
import { useTranslation } from 'react-i18next'

const TYPE_LABEL = { PURCHASE: 'ADD', SALE: 'REDUCE' }
const TYPE_COLOR = { PURCHASE: 'light-success', SALE: 'light-danger', ADD: 'light-success', REDUCE: 'light-danger' }

const OperationDetailModal = ({ open, toggle, operation }) => {
  const { t } = useTranslation()

  if (!operation) return null

  const isAdjustment = !operation.referenceId
  const typeLabel    = isAdjustment ? (TYPE_LABEL[operation.type] ?? operation.type) : operation.type
  const typeColor    = TYPE_COLOR[typeLabel] ?? 'light-secondary'
  const totalAmount  = (Number(operation.price) || 0) * (Number(operation.quantity) || 0)

  return (
    <Modal isOpen={open} toggle={toggle} className='modal-dialog-centered modal-md'>
      <ModalHeader className='bg-transparent' toggle={toggle}>
        {t('products.view.operation.title')} #{operation.id}
      </ModalHeader>
      <ModalBody className='pb-3'>
        <Table borderless responsive size='sm'>
          <tbody>
            <tr>
              <th style={{ width: '40%' }}>{t('products.view.table.id')}</th>
              <td>{operation.id}</td>
            </tr>
            <tr>
              <th>{t('products.view.table.type')}</th>
              <td>
                <Badge color={typeColor} pill>{typeLabel}</Badge>
              </td>
            </tr>
            <tr>
              <th>{t('products.view.table.date')}</th>
              <td>{operation.date}</td>
            </tr>
            <tr>
              <th>{t('products.view.table.price')}</th>
              <td>{Number(operation.price).toLocaleString()}</td>
            </tr>
            <tr>
              <th>{t('products.view.table.quantity')}</th>
              <td>{operation.quantity}</td>
            </tr>
            <tr>
              <th>{t('products.view.table.total_amount')}</th>
              <td>{totalAmount.toLocaleString()}</td>
            </tr>
            {operation.referenceId && (
              <tr>
                <th>{t('products.view.operation.reference')}</th>
                <td>{operation.referenceId}</td>
              </tr>
            )}
          </tbody>
        </Table>
      </ModalBody>
    </Modal>
  )
}

OperationDetailModal.propTypes = {
  open: PropTypes.bool.isRequired,
  toggle: PropTypes.func.isRequired,
  operation: PropTypes.object
}

export default OperationDetailModal
