// ** React Imports
import { useState } from 'react'
import PropTypes from 'prop-types'

// ** Reactstrap Imports
import {
  Modal, ModalHeader, ModalBody,
  Form, Row, Col, Label, Input, Button, Alert
} from 'reactstrap'

// ** Third Party
import Flatpickr from 'react-flatpickr'
import { useTranslation } from 'react-i18next'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'
import { Info } from 'react-feather'

// ** Styles
import '@styles/react/libs/flatpickr/flatpickr.scss'

const _pad = n => String(n).padStart(2, '0')

const AdjustQuantityModal = ({ show, setShow, productId, onSuccess }) => {
  const { t } = useTranslation()
  const MySwal = withReactContent(Swal)

  const now = new Date()

  const [actionType, setActionType]   = useState('ADD')
  const [date, setDate]               = useState(now)
  const [time, setTime]               = useState(`${_pad(now.getHours())}:${_pad(now.getMinutes())}`)
  const [quantity, setQuantity]       = useState('')
  const [quantityError, setQuantityError] = useState('')

  const resetForm = () => {
    const d = new Date()
    setActionType('ADD')
    setDate(d)
    setTime(`${_pad(d.getHours())}:${_pad(d.getMinutes())}`)
    setQuantity('')
    setQuantityError('')
  }

  const handleClose = () => {
    resetForm()
    setShow(false)
  }

  const formatDate = d => {
    const dt = Array.isArray(d) ? d[0] : d
    return `${dt.getFullYear()}-${_pad(dt.getMonth() + 1)}-${_pad(dt.getDate())}`
  }

  const handleSubmit = () => {
    if (!quantity || Number(quantity) <= 0 || isNaN(Number(quantity))) {
      setQuantityError(t('products.adjust.form.errors.quantity'))
      return
    }
    setQuantityError('')

    const payload = {
      action: actionType,
      date: formatDate(date),
      time,
      quantity: Number(quantity)
    }

    axios.post(`${BASE_URL}/products/${productId}/adjust-quantity`, payload)
      .then(() => {
        handleClose()
        MySwal.fire({
          icon: 'success',
          title: t('products.adjust.swal.success.title'),
          text: t('products.adjust.swal.success.text'),
          confirmButtonText: t('app.buttons.submit'),
          customClass: { confirmButton: 'btn btn-success' }
        }).then(() => {
          if (onSuccess) onSuccess()
        })
      })
      .catch(err => {
        MySwal.fire({
          icon: 'error',
          title: t('products.adjust.swal.error.title'),
          text: err?.response?.data?.message || t('products.adjust.swal.error.text'),
          confirmButtonText: t('app.buttons.cancel'),
          customClass: { confirmButton: 'btn btn-danger' }
        })
      })
  }

  return (
    <Modal isOpen={show} toggle={handleClose} className='modal-dialog-centered modal-md'>
      <ModalHeader className='bg-transparent' toggle={handleClose} />
      <ModalBody className='px-sm-5 pt-50 pb-5'>
        <div className='text-center mb-2'>
          <h1 className='mb-1'>{t('products.adjust.title')}</h1>
          <p>{t('products.adjust.subtitle')}</p>
        </div>

        {/* Info banner */}
        <Alert color='info' className='d-flex align-items-start mb-2'>
          <Info size={16} className='me-75 mt-25 flex-shrink-0' />
          <span>{t('products.adjust.info.text')}</span>
        </Alert>

        <Form>
          {/* Action type */}
          <Row className='mb-1'>
            <Col xs={12}>
              <Label className='form-label d-block'>{t('products.adjust.form.type')}</Label>
              <div className='d-flex gap-2'>
                <div className='form-check me-2'>
                  <Input
                    id='adjust-add'
                    type='radio'
                    name='adjustType'
                    value='ADD'
                    checked={actionType === 'ADD'}
                    onChange={e => setActionType(e.target.value)}
                  />
                  <Label className='form-check-label' for='adjust-add'>
                    {t('products.adjust.form.type.add')}
                  </Label>
                </div>
                <div className='form-check'>
                  <Input
                    id='adjust-reduce'
                    type='radio'
                    name='adjustType'
                    value='REDUCE'
                    checked={actionType === 'REDUCE'}
                    onChange={e => setActionType(e.target.value)}
                  />
                  <Label className='form-check-label' for='adjust-reduce'>
                    {t('products.adjust.form.type.reduce')}
                  </Label>
                </div>
              </div>
            </Col>
          </Row>

          {/* Date */}
          <Row className='mb-1'>
            <Col xs={12}>
              <Label className='form-label' for='adjust-date'>
                {t('products.adjust.form.date')}
              </Label>
              <Flatpickr
                id='adjust-date'
                value={date}
                onChange={d => setDate(d)}
                options={{ dateFormat: 'd/m/Y' }}
                className='form-control'
              />
            </Col>
          </Row>

          {/* Time */}
          <Row className='mb-1'>
            <Col xs={12}>
              <Label className='form-label' for='adjust-time'>
                {t('products.adjust.form.time')}
              </Label>
              <Flatpickr
                id='adjust-time'
                value={time}
                onChange={t => {
                  const d = Array.isArray(t) ? t[0] : t
                  setTime(`${_pad(d.getHours())}:${_pad(d.getMinutes())}`)
                }}
                options={{ enableTime: true, noCalendar: true, dateFormat: 'H:i', time_24hr: true }}
                className='form-control'
              />
            </Col>
          </Row>

          {/* Quantity */}
          <Row className='mb-2'>
            <Col xs={12}>
              <Label className='form-label' for='adjust-quantity'>
                {t('products.adjust.form.quantity')}
              </Label>
              <Input
                id='adjust-quantity'
                type='number'
                min='1'
                value={quantity}
                onChange={e => {
                  setQuantity(e.target.value)
                  if (quantityError) setQuantityError('')
                }}
                invalid={!!quantityError}
              />
              {quantityError && <div className='invalid-feedback d-block'>{quantityError}</div>}
            </Col>
          </Row>

          <div className='d-flex justify-content-end'>
            <Button className='me-1' color='secondary' outline onClick={handleClose}>
              {t('app.buttons.cancel')}
            </Button>
            <Button color='primary' onClick={handleSubmit}>
              {t('app.buttons.submit')}
            </Button>
          </div>
        </Form>
      </ModalBody>
    </Modal>
  )
}

AdjustQuantityModal.propTypes = {
  show: PropTypes.bool.isRequired,
  setShow: PropTypes.func.isRequired,
  productId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onSuccess: PropTypes.func
}

export default AdjustQuantityModal
