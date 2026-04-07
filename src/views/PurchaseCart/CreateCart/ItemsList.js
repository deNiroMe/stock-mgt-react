// ** Third Party Components
import { useTranslation } from 'react-i18next'
import { Trash } from 'react-feather'
import { Row, Card, CardHeader, CardTitle, Table } from 'reactstrap'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import { removeItem } from '../store'
import StepNavigation from './StepNavigation'

const ItemsList = ({ stepper, wizardStep }) => {

  const { t } = useTranslation()

  // ** Store Vars
  const items    = useSelector(state => state.cart.items)
  const supplier = useSelector(state => state.cart.supplier)
  const dispatch = useDispatch()

  // Redux step for normal flow; wizardStep prop (from bs-stepper event) covers
  // direct sidebar navigation which bypasses Redux dispatch
  const currentStep = useSelector(state => state.cart.currentStep || 0)
  const visibleStep = (wizardStep !== undefined && wizardStep !== null) ? wizardStep : currentStep

  // PurchaseSummary owns the full layout on the last step — hide the cart panel
  if (visibleStep === 3) return null

  // Supplier is confirmed when a new supplier has a name, or an existing one is selected
  const supplierSelected = !!(
    (supplier && supplier.newSupplier && supplier.name) ||
    (supplier && supplier.selectedSupplier && supplier.selectedSupplier.id)
  )

  return (
    <Row className='mb-2'>
      <Card className='overflow-hidden'>
        <CardHeader>
          <CardTitle tag='h4'>{t('app.cart.table.title')}</CardTitle>
        </CardHeader>
        <Table responsive className='mb-2'>
          <thead>
            <tr>
              <th>{t('app.cart.table.number')}</th>
              <th>{t('app.cart.table.product')}</th>
              <th>{t('app.cart.table.price')}</th>
              <th>{t('app.cart.table.quantity')}</th>
              <th>{t('app.cart.table.total')}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index}>
                <td width='10%'>{index + 1}</td>
                <td width='40%'>{item.product?.name}</td>
                <td width='10%'>{item.price}</td>
                <td width='10%'>{item.quantity}</td>
                <td width='20%'>{(Number(item.quantity) || 0) * (Number(item.price) || 0)}</td>
                <td width='10%'>
                  <Trash
                    className='me-50'
                    size={15}
                    style={{ cursor: 'pointer' }}
                    onClick={() => dispatch(removeItem(index))}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
        <StepNavigation
          stepper={stepper}
          step={visibleStep}
          itemsLength={items.length}
          supplierSelected={supplierSelected}
        />
      </Card>
    </Row>
  )
}

export default ItemsList
