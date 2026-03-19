// ** Third Party Components
import { useTranslation } from 'react-i18next'
import { ArrowLeft, ArrowRight, Trash } from 'react-feather'
import { Row, Card, CardHeader, CardTitle, Table, Button } from 'reactstrap'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import { removeItem } from '../store'
import StepNavigation from './StepNavigation'

const ItemsList = ({ stepper }) => {
  // translation 
  const { t } = useTranslation()

  // ** Store Vars
  const items = useSelector(state => state.cart.items)
  const client = useSelector(state => state.cart.client)
  const dispatch = useDispatch()

  // Get current step from Redux store for reliable updates
  const currentStep = useSelector(state => state.cart.currentStep || 0)
  // Determine if a client is selected or new client is filled (for step 1)
  const clientSelected = !!(
    (client && client.newClient && client.name && client.city && client.phonenumber) ||
    (client && client.selectedClient && client.selectedClient.id)
  )

  return (
    <Row className='mb-2'>
      <Card className='overflow-hidden'>
        <CardHeader>
          <CardTitle tag='h4'>{ t('app.cart.table.title') }</CardTitle>
        </CardHeader>
        <Table responsive className='mb-2'>
          <thead>
            <tr>
              <th>{ t('app.cart.table.number') }</th>
              <th>{ t('app.cart.table.product') }</th>
              <th>{ t('app.cart.table.price') }</th>
              <th>{ t('app.cart.table.quantity') }</th>
              <th>Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {
              items.map( (item, index) =>
                <tr key={index}>
                  <td width="10%"> {index+1} </td>
                  <td width="40%"> {item.product.name} </td>
                  <td width="10%"> {item.price} </td>
                  <td width="10%"> {item.quantity} </td>
                  <td width="20%"> {item.quantity * item.price} </td>
                  <td width="10%">
                    <Trash className='me-50' size={15} style={{cursor:'pointer'}} onClick={() => dispatch(removeItem(index))} /> 
                  </td>
                </tr> )
            }
          </tbody>
        </Table>        
        <StepNavigation 
          stepper={stepper}
          step={currentStep}
          itemsLength={items.length}
          clientSelected={clientSelected}
        />
      </Card>
    </Row>
  )
}

export default ItemsList