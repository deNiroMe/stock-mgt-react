// ** React Imports
import { useState, useEffect, Fragment } from 'react'

// ** Store & Actions
import { useSelector } from 'react-redux'

// ** Reactstrap Imports
import { Row, Col, Input, Form, Button, Label } from 'reactstrap'

// ** Third Party Components
import Select from 'react-select'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

const PaymentSource = ({ stepper, onSourceSelected }) => {

  const { t } = useTranslation()

  const { setValue, register } = useForm({
    defaultValues: {
      payment_for: 'client',
      client: {},
      supplier: {}
    }
  })

  const clients   = useSelector(state => state.clients)
  const suppliers = useSelector(state => state.suppliers)

  const [clientOrSupplierSelection, setClientOrSupplierSelection] = useState(true)
  const [clientsOptions,   setClientsoptions]   = useState([])
  const [suppliersOptions, setSuppliersoptions] = useState([])
  const [selectedEntity,   setSelectedEntity]   = useState(null)

  useEffect(() => {
    setClientsoptions(clients.clients.map(p => ({ value: p.id, label: p.name, ...p })))
    setSuppliersoptions(suppliers.suppliers.map(p => ({ value: p.id, label: p.name, ...p })))
    setValue('client', {})
    setValue('supplier', {})
    setValue('payment_for', 'client')
  }, [clients.clients])

  const onSelectPaymentSource = option => {
    const attr = clientOrSupplierSelection ? 'client' : 'supplier'
    setValue(attr, { id: option.id, name: option.name })
    setSelectedEntity(option)
  }

  const handleRadioBtnCheck = e => {
    setClientOrSupplierSelection(e.target.value === 'client')
    setValue('payment_for', e.target.value)
    setSelectedEntity(null)
  }

  const handleNext = () => {
    if (!selectedEntity) return
    const type = clientOrSupplierSelection ? 'client' : 'supplier'
    if (onSourceSelected) onSourceSelected(type, selectedEntity.id, selectedEntity.name)
    if (stepper) stepper.next()
  }

  return (
    <Fragment>
      <Form>
        <Row>
          <Col xs={4}>
            <div className='form-check mb-1'>
              <Input
                id='payment-for-client'
                type='radio'
                value='client'
                name='payment_for'
                checked={clientOrSupplierSelection === true}
                onClick={handleRadioBtnCheck}
                {...register('payment_for')}
              />
              <Label className='form-check-label' for='payment-for-client'>
                {t('payments.source.client')}
              </Label>
            </div>
          </Col>
          <Col xs={4}>
            <div className='form-check mb-1'>
              <Input
                id='payment-for-supplier'
                type='radio'
                value='supplier'
                name='payment_for'
                checked={clientOrSupplierSelection === false}
                onClick={handleRadioBtnCheck}
                {...register('payment_for')}
              />
              <Label className='form-check-label' for='payment-for-supplier'>
                {t('payments.source.supplier')}
              </Label>
            </div>
          </Col>
        </Row>

        <Row className='mb-2'>
          {clientOrSupplierSelection === true && (
            <Col sm='6'>
              <Label for='select-client'>{t('payments.source.select_client')}</Label>
              <Select
                inputId='select-client'
                onChange={onSelectPaymentSource}
                className='react-select'
                classNamePrefix='select'
                options={clientsOptions}
                value={selectedEntity}
              />
            </Col>
          )}
          {clientOrSupplierSelection === false && (
            <Col sm='6'>
              <Label for='select-supplier'>{t('payments.source.select_supplier')}</Label>
              <Select
                inputId='select-supplier'
                onChange={onSelectPaymentSource}
                className='react-select'
                classNamePrefix='select'
                options={suppliersOptions}
                value={selectedEntity}
              />
            </Col>
          )}
        </Row>

        <Row className='mb-1'>
          <Col className='d-flex flex-row-reverse' md={{ size: 9, offset: 3 }}>
            <Button
              className='me-1'
              color='primary'
              type='button'
              disabled={!selectedEntity}
              onClick={handleNext}
            >
              {t('app.buttons.next')}
            </Button>
            <Button className='me-1' outline color='secondary' type='reset'>
              {t('app.buttons.cancel')}
            </Button>
          </Col>
        </Row>
      </Form>
    </Fragment>
  )
}

export default PaymentSource
