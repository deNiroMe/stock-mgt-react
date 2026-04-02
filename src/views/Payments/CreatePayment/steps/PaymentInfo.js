// ** React Imports
import { useState, useEffect, Fragment } from 'react'

// ** Reactstrap Imports
import { Row, Col, Input, Form, Button, Label, FormFeedback } from 'reactstrap'

// ** Third Party Components
import Flatpickr from 'react-flatpickr'
import Select from 'react-select'
import { useForm, Controller } from 'react-hook-form'

import '@styles/react/libs/flatpickr/flatpickr.scss'

const PaymentInfo = ({ stepper, onPaymentInfoConfirmed }) => {

  const {
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      payedPrice: '',
      method: 'CASH',
      date: '',
      time: ''
    }
  })

  const [picker,      setPicker]      = useState(new Date())
  const [timePicker,  setTimePicker]  = useState(new Date())

  const paymentMethods = [
    { value: 'CASH',        label: 'Cash' },
    { value: 'CREDIT_CARD', label: 'Credit Card' },
    { value: 'VIREMENT',    label: 'Virement' }
  ]

  useEffect(() => {
    setValue('date', new Date().toLocaleDateString())
    setValue('time', new Date().toLocaleTimeString().substring(0, 5))
  }, [])

  const payedPrice   = watch('payedPrice')
  const isNextEnabled = payedPrice !== '' && Number(payedPrice) > 0 && !errors.payedPrice

  const onDateChange = date => {
    setPicker(date)
    setValue('date', date[0].toLocaleDateString())
  }

  const onTimeChange = time => {
    setTimePicker(time)
    setValue('time', time[0].toLocaleTimeString().substring(0, 5))
  }

  const onMethodChange = method => {
    setValue('method', method.value)
  }

  const onSubmit = data => {
    if (onPaymentInfoConfirmed) {
      onPaymentInfoConfirmed({
        payedPrice: Number(data.payedPrice) || 0,
        method:     data.method,
        date:       data.date,
        time:       data.time
      })
    }
    if (stepper) stepper.next()
  }

  return (
    <Fragment>
      <Form onSubmit={handleSubmit(onSubmit)}>

        <Row>
          <Col md='6' sm='12' className='mb-1'>
            <Label className='form-label' for='payedPrice'>
              Payed Price <span className='text-danger'>*</span>
            </Label>
            <Controller
              control={control}
              name='payedPrice'
              rules={{
                required: 'Payed price is required',
                validate: val => Number(val) > 0 || 'Price must be greater than 0'
              }}
              render={({ field }) => (
                <Input
                  type='number'
                  id='payedPrice'
                  placeholder='Enter price'
                  invalid={!!errors.payedPrice}
                  {...field}
                />
              )}
            />
            {errors.payedPrice && (
              <FormFeedback>{errors.payedPrice.message}</FormFeedback>
            )}
          </Col>

          <Col md='6' sm='12' className='mb-1'>
            <Label className='form-label' for='payment_method'>
              Payment Method
            </Label>
            <Select
              isClearable={false}
              onChange={onMethodChange}
              defaultValue={paymentMethods[0]}
              name='method'
              options={paymentMethods}
              className='react-select'
              classNamePrefix='select'
            />
          </Col>

          <Col md='6' sm='12' className='mb-1'>
            <Label className='form-label' for='date'>
              Date
            </Label>
            <Flatpickr
              id='date'
              name='date'
              className='form-control'
              value={picker}
              options={{ allowInput: true }}
              onChange={onDateChange}
            />
          </Col>

          <Col md='6' sm='12' className='mb-1'>
            <Label className='form-label' for='timepicker'>
              Time
            </Label>
            <Flatpickr
              id='timepicker'
              name='time'
              className='form-control'
              value={timePicker}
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
        </Row>

        <Row className='mb-1'>
          <Col className='d-flex flex-row-reverse' md={{ size: 9, offset: 3 }}>
            <Button
              className='me-1'
              color='primary'
              type='submit'
              disabled={!isNextEnabled}
            >
              Next
            </Button>
            <Button className='me-1' outline color='secondary' type='reset'>
              Cancel
            </Button>
          </Col>
        </Row>

      </Form>
    </Fragment>
  )
}

export default PaymentInfo
