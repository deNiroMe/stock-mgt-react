// ** React Imports
import { Fragment, useEffect, useState } from 'react'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import { setClient, setCurrentStep } from '../../store/index'
import { getAllData } from '../../../Clients/store'

// ** Reactstrap Imports
import { Col, Input, Form, Button, Label, Row, FormFeedback } from 'reactstrap'

// ** Third Party Components
import { useTranslation } from 'react-i18next'
import Select from 'react-select'
import { useForm, Controller } from 'react-hook-form'
import toast from 'react-hot-toast'
import PropTypes from 'prop-types'

const AddClient = ({ stepper }) => {

  // State
  const [clientSelection, setClientSelection] = useState(false)
  const [options, setOptions] = useState([])
  const [selectedClientOption, setSelectedClientOption] = useState(null)
  const [selectError, setSelectError] = useState('')

  // ** Store Vars
  const dispatch = useDispatch()
  const store = useSelector(state => state.clients)
  const client = useSelector(state => state.cart.client)

  // translation
  const { t } = useTranslation()

  // form
  const {
    reset,
    control,
    handleSubmit,
    register,
    setError,
    formState: { errors }
  } = useForm()

  // ** Fetch clients on mount if empty
  useEffect(() => {
    dispatch(getAllData())
  }, [dispatch])

  // ** Rebuild options whenever clients list changes
  useEffect(() => {
    const mapped = store.clients.map(p => ({ value: p.id, label: p.name, ...p }))
    setOptions(mapped)
  }, [store.clients])

  const onSubmit = data => {
    // Guard: existing client must be selected from dropdown
    if (clientSelection === false) {
      if (!selectedClientOption) {
        setSelectError(t('cart.form.errors.no_client_selected'))
        return
      }
    }

    // Guard: new client must have a name
    if (clientSelection === true) {
      if (!data.name || !data.name.trim()) {
        setError('name', { type: 'manual', message: t('cart.form.errors.name_required') })
        return
      }
      // Duplicate check
      const nameLower = data.name.toLowerCase().trim()
      const phone = (data.phonenumber || '').trim()
      const nameMatch = store.clients.find(c => (c.name || '').toLowerCase().trim() === nameLower)
      const phoneMatch = store.clients.find(c => (c.phonenumber || c.phone || '') === phone && phone !== '')
      if (nameMatch) {
        setError('name', { type: 'manual', message: t('cart.form.errors.duplicate_client_name') })
        return
      }
      if (phoneMatch) {
        setError('phonenumber', { type: 'manual', message: t('cart.form.errors.duplicate_client_phone') })
        return
      }
    }

    const clientPayload = clientSelection === false
      ? {
          newClient: false,
          selectedClient: { id: selectedClientOption.value, name: selectedClientOption.label }
        }
      : {
          newClient: true,
          name: data.name,
          city: data.city,
          phonenumber: data.phonenumber
        }

    dispatch(setClient(clientPayload))
    toast.success('Client added to cart successfully!', { position: 'top-center' })
    if (stepper && stepper.next) stepper.next()
    dispatch(setCurrentStep(1))
  }

  const clientConfirmed = !!(
    (client && client.newClient && client.name) ||
    (client && client.selectedClient && client.selectedClient.id)
  )

  const onSelectClient = option => {
    setSelectedClientOption(option)
    setSelectError('')
  }

  const handleRadioBtnCheck = e => {
    setClientSelection(e.target.value === 'yes')
    setSelectedClientOption(null)
    setSelectError('')
  }

  const handleReset = () => {
    reset({ name: '', city: '', phonenumber: '' })
    setSelectedClientOption(null)
    setSelectError('')
  }

  return (
    <Fragment>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row>
          <Col xs={6}>
            <div className='form-check mb-1'>
              <Input
                id='select-client-radio'
                type='radio'
                value='no'
                name='new_client'
                checked={clientSelection === false}
                onClick={handleRadioBtnCheck}
                {...register('new_client')}
              />
              <Label className='form-check-label' for='select-client-radio'>
                {t('cart.form.client.select_client')}
              </Label>
            </div>
          </Col>
          <Col xs={6}>
            <div className='form-check mb-1'>
              <Input
                id='new-client-radio'
                type='radio'
                value='yes'
                name='new_client'
                checked={clientSelection === true}
                onClick={handleRadioBtnCheck}
                {...register('new_client')}
              />
              <Label className='form-check-label' for='new-client-radio'>
                {t('cart.form.client.add_client')}
              </Label>
            </div>
          </Col>
        </Row>

        {clientSelection === true && (
          <Fragment>
            <Row>
              <Col md='12' sm='12' className='mb-1'>
                <Label className='form-label' for='client-name'>
                  {t('cart.form.client.name')}
                </Label>
                <Controller
                  defaultValue=''
                  control={control}
                  id='client-name'
                  name='name'
                  render={({ field }) =>
                    <Input invalid={!!errors.name} {...field} />
                  }
                />
                {errors.name && <FormFeedback>{errors.name.message}</FormFeedback>}
              </Col>
            </Row>
            <Row>
              <Col md='6' sm='12' className='mb-1'>
                <Label className='form-label' for='client-city'>
                  {t('cart.form.client.city')}
                </Label>
                <Controller
                  defaultValue=''
                  control={control}
                  id='client-city'
                  name='city'
                  render={({ field }) =>
                    <Input {...field} />
                  }
                />
              </Col>
              <Col md='6' sm='12' className='mb-1'>
                <Label className='form-label' for='client-phonenumber'>
                  {t('cart.form.client.phonenumber')}
                </Label>
                <Controller
                  defaultValue=''
                  control={control}
                  id='client-phonenumber'
                  name='phonenumber'
                  render={({ field }) =>
                    <Input invalid={!!errors.phonenumber} {...field} />
                  }
                />
                {errors.phonenumber && <FormFeedback>{errors.phonenumber.message}</FormFeedback>}
              </Col>
            </Row>
          </Fragment>
        )}

        {clientSelection === false && (
          <Fragment>
            <Row>
              <Col sm='12' className='mb-4'>
                <Select
                  onChange={onSelectClient}
                  className='react-select'
                  classNamePrefix='select'
                  isClearable={false}
                  options={options}
                />
                {selectError && (
                  <small className='text-danger'>{selectError}</small>
                )}
              </Col>
            </Row>
          </Fragment>
        )}

        {!clientConfirmed && (
          <Row className='mb-50'>
            <Col>
              <small className='text-danger'>{t('cart.steps.hint.select_client')}</small>
            </Col>
          </Row>
        )}

        <Row className='mb-2'>
          <Col className='d-flex flex-row-reverse'>
            <div className='d-flex'>
              <Button outline className='me-1' color='secondary' type='reset' onClick={handleReset}>
                {t('app.buttons.reset')}
              </Button>
              <Button color='primary' type='submit'>
                {t('app.buttons.select')}
              </Button>
            </div>
          </Col>
        </Row>
      </Form>
    </Fragment>
  )
}

AddClient.propTypes = {
  stepper: PropTypes.object
}

export default AddClient
