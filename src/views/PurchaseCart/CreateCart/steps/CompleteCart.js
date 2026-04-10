// ** React Imports
import { useState, useEffect } from 'react'
import PropTypes from 'prop-types'

// ** Store & Actions
import { addCartDetails, setCurrentStep } from '../../store/index'
import { useSelector, useDispatch } from 'react-redux'

// ** Reactstrap Imports
import { Row, Col, Input, Form, Button, Label } from 'reactstrap'

// ** Third Party Components
import Flatpickr from 'react-flatpickr'
import Select from 'react-select'

// ** Third Party hooks
import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'
import { ArrowRight } from 'react-feather'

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
    getValues,
    formState: { errors }
  } = useForm({
    defaultValues: {
      price:    cartInfo.price    ?? '',
      discount: cartInfo.discount ?? 0,
      method:   cartInfo.method   ?? 'CASH',
      date:     initialDate,
      time:     initialTime
    }
  })

  useEffect(() => {
    setValue('date', initialDate)
    setValue('time', initialTime)
  }, [])

  const handleContinue = () => {
    dispatch(addCartDetails(getValues()))
    if (stepper && stepper.next) stepper.next()
    dispatch(setCurrentStep(3))
  }

  const onDateChange = date => {
    setPicker(date)
    const d = date[0]
    setValue('date', `${_pad(d.getDate())}/${_pad(d.getMonth() + 1)}/${d.getFullYear()}`)
  }

  const onTimeChange = time => {
    setBasic(time)
    const tm = time[0]
    setValue('time', `${_pad(tm.getHours())}:${_pad(tm.getMinutes())}`)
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
              {t('cart.purchase.form.detail.price')}
            </Label>
            <Controller
              control={control}
              name='price'
              render={({ field }) =>
                <Input
                  type='number'
                  step='0.01'
                  min='0'
                  placeholder='0.00'
                  {...field}
                />
              }
            />
          </Col>

          <Col md='6' sm='12' className='mb-1'>
            <Label className='form-label' for='discount'>
              {t('cart.purchase.form.detail.discount')}
            </Label>
            <Controller
              control={control}
              name='discount'
              rules={{ pattern: { value: /^\d+(\.\d+)?$/, message: t('cart.form.detail.discount_invalid') } }}
              render={({ field }) =>
                <Input
                  type='number'
                  step='0.01'
                  min='0'
                  id='discount'
                  placeholder='0.00'
                  {...field}
                />
              }
            />
          </Col>

          <Col md='6' sm='12' className='mb-1'>
            <Label className='form-label' for='payment_method'>
              {t('cart.purchase.form.detail.payment_method')}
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
              {t('cart.purchase.form.detail.date')}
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
              {t('cart.purchase.form.detail.time')}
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
            <div className='d-flex flex-row-reverse'>
              <Button
                type='button'
                color='primary'
                className='btn-next'
                onClick={handleContinue}
              >
                <span className='align-middle d-sm-inline-block d-none me-25'>
                  {t('app.buttons.next')}
                </span>
                <ArrowRight size={14} className='align-middle' />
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
