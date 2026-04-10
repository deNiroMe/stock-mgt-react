// ** React Imports
import { useState, useEffect } from 'react'
import PropTypes from 'prop-types'

// ** Store & Actions
import { addCartDetails, setCurrentStep } from '../../store/index'
import { useSelector, useDispatch } from 'react-redux'

// ** Reactstrap Imports
import {
  Row, Col, Input, Form, Button, Label, FormFeedback
} from 'reactstrap'

// ** Third Party Components
import Flatpickr from 'react-flatpickr'
import Select from 'react-select'

// ** Third Party hooks
import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'

import '@styles/react/libs/flatpickr/flatpickr.scss'

const getPaymentMethods = t => [
  { value: 'CASH',     label: t('payments.info.method.cash') },
  { value: 'CARD',     label: t('payments.info.method.card') },
  { value: 'TRANSFER', label: t('payments.info.method.transfer') },
  { value: 'CHECK',    label: t('payments.info.method.check') }
]

const CompleteCart = ({ stepper }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const items = useSelector(state => state.cart.items)
  // Read persisted cartInfo so Back → step 3 restores values
  const cartInfo = useSelector(state => state.cart.cartInfo)

  const [picker, setPicker] = useState(
    cartInfo.date ? new Date(cartInfo.date) : new Date()
  )
  const [basic, setBasic] = useState(new Date())

  const _now = new Date()
  const _pad = n => String(n).padStart(2, '0')
  const initialTime = cartInfo.time ?? `${_pad(_now.getHours())}:${_pad(_now.getMinutes())}`
  const initialDate = cartInfo.date ?? `${_pad(_now.getDate())}/${_pad(_now.getMonth() + 1)}/${_now.getFullYear()}`

  const {
    control,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      price: cartInfo.price ?? '',
      discount: cartInfo.discount ?? 0,
      method: cartInfo.method ?? 'CASH',
      date: initialDate,
      time: initialTime
    }
  })

  // Register date & time in RHF immediately on mount so handleSubmit always includes them
  useEffect(() => {
    setValue('date', initialDate)
    setValue('time', initialTime)
  }, [])

  // Validate that every cart item already has a non-zero price
  const allPricesValid = items.length > 0 && items.every(
    item => item.price && !isNaN(Number(item.price)) && Number(item.price) > 0
  )

  // Validate form then persist to Redux and advance to Summary step
  const handleContinue = () => {
    handleSubmit(data => {
      dispatch(addCartDetails(data))
      if (stepper && stepper.next) stepper.next()
      dispatch(setCurrentStep(3))
    })()
  }

  const onDateChange = date => {
    setPicker(date)
    const d = date[0]
    setValue('date', `${_pad(d.getDate())}/${_pad(d.getMonth() + 1)}/${d.getFullYear()}`)
  }

  const onTimeChange = time => {
    setBasic(time)
    const t = time[0]
    setValue('time', `${_pad(t.getHours())}:${_pad(t.getMinutes())}`)
  }

  const onMethodChange = method => {
    setValue('method', method.value)
  }

  const paymentMethods = getPaymentMethods(t)
  const defaultMethod  = paymentMethods.find(m => m.value === (cartInfo.method ?? 'CASH')) ?? paymentMethods[0]

  return (
    <div>
      <Form>
        <Row>
          <Col md='6' sm='12' className='mb-1'>
            <Label className='form-label' for='price'>
              {t('cart.form.detail.price')}
            </Label>
            <Controller
              control={control}
              name='price'
              id='price'
              rules={{
                required: t('cart.form.errors.price_required'),
                pattern: {
                  value: /^\d+(\.\d+)?$/,
                  message: t('cart.form.errors.price_invalid')
                }
              }}
              render={({ field }) =>
                <Input
                  type='number'
                  step='0.01'
                  min='0'
                  name='price'
                  id='price'
                  placeholder='0.00'
                  invalid={!!errors.price}
                  {...field}
                />
              }
            />
            {errors.price && <FormFeedback>{errors.price.message}</FormFeedback>}
          </Col>

          <Col md='6' sm='12' className='mb-1'>
            <Label className='form-label' for='discount'>
              {t('cart.form.detail.discount')}
            </Label>
            <Controller
              control={control}
              name='discount'
              rules={{
                pattern: {
                  value: /^\d+(\.\d+)?$/,
                  message: t('cart.form.errors.price_invalid')
                }
              }}
              render={({ field }) =>
                <Input
                  type='number'
                  step='0.01'
                  min='0'
                  id='discount'
                  placeholder='0.00'
                  invalid={!!errors.discount}
                  {...field}
                />
              }
            />
            {errors.discount && <FormFeedback>{errors.discount.message}</FormFeedback>}
          </Col>

          <Col md='6' sm='12' className='mb-1'>
            <Label className='form-label' for='payment_method'>
              {t('cart.form.detail.payment_method')}
            </Label>
            <Select
              isClearable={false}
              onChange={onMethodChange}
              defaultValue={defaultMethod}
              name='method'
              options={paymentMethods}
              className='react-select'
              classNamePrefix='select'
            />
          </Col>

          <Col md='6' sm='12' className='mb-1'>
            <Label className='form-label' for='date'>
              {t('cart.form.detail.date')}
            </Label>
            <Flatpickr
              id='date'
              name='date'
              className='form-control'
              value={picker}
              options={{ allowInput: true, dateFormat: 'd/m/Y' }}
              onChange={onDateChange}
            />
          </Col>

          <Col md='6' sm='12' className='mb-1'>
            <Label className='form-label' for='time'>
              {t('cart.form.detail.time')}
            </Label>
            <Flatpickr
              className='form-control'
              value={basic}
              id='timepicker'
              name='time'
              readOnly={false}
              options={{
                allowInput: true,
                enableTime: true,
                noCalendar: true,
                dateFormat: 'H:i',
                time_24hr: true
              }}
              onChange={onTimeChange}
            />
          </Col>

          <Col sm='12' className='mb-1'>
            {!allPricesValid && items.length > 0 && (
              <small className='text-danger d-block mb-50'>
                {t('cart.steps.hint.set_prices')}
              </small>
            )}
            <div className='d-flex flex-row-reverse'>
              <Button
                color='primary'
                onClick={handleContinue}
                disabled={!allPricesValid}
              >
                {t('cart.steps.continue_to_summary')}
              </Button>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  )
}

CompleteCart.propTypes = {
  stepper: PropTypes.object
}

export default CompleteCart
