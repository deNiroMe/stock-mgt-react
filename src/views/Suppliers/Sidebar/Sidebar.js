// ** React Import
import { useState, useEffect } from 'react'

// ** Third Party Components
import { useForm, Controller } from 'react-hook-form'

// ** Reactstrap Imports
import { Button, Label, Form, Input, Modal, ModalHeader, ModalBody } from 'reactstrap'

import { useTranslation } from 'react-i18next'

// ** Store & Actions
import { add, edit, setElementToEdit } from '../store'
import { useDispatch, useSelector } from 'react-redux'

const defaultValues = {
  id: -1,
  phone: '',
  city: '',
  name: ''
}

const SupplierModal = ({ open, toggleSidebar }) => {
  // ** States
  const store = useSelector(state => state.suppliers)
  const [data, setData] = useState(null)
  const [action, setAction] = useState('add')

  // ** Store Vars
  const dispatch = useDispatch()

  // ** translation
  const { t } = useTranslation()

  // ** Vars
  const {
    control,
    setValue,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues })

  useEffect(() => {
    if (!open) return
    if (store.toEditSupplier && Object.keys(store.toEditSupplier).length !== 0) {
      setAction('edit')
      setValue('id', store.toEditSupplier.id)
      setValue('name', store.toEditSupplier.name)
      setValue('city', store.toEditSupplier.city)
      setValue('phone', store.toEditSupplier.phone)
    } else {
      setAction('add')
    }
  }, [open])

  // ** Function to handle form submit
  const onSubmit = data => {
    setData(data)
    if (checkIsValid(data)) {
      if (action === 'edit') {
        dispatch(
          edit({
            id: data.id,
            city: data.city,
            phone: data.phone,
            name: data.name
          })
        )
      } else {
        dispatch(
          add({
            id: Math.floor(Math.random() * 900),
            city: data.city,
            phone: data.phone,
            name: data.name
          })
        )
      }
      toggleSidebar()
    }
  }

  const checkIsValid = data => {
    if (data.name === null || data.name === '') {
      setError('name', {
        type: 'manual'
      })
      return false
    } else if (store.suppliers.map(supplier => supplier.name).includes(data.name) && action != 'edit') {
      setError('name', {
        type: 'manual',
        message: 'supplier déja existant'
      })
      return false
    }
    return true
  }

  const handleModalClosed = () => {
    for (const key in defaultValues) {
      setValue(key, '')
    }
    setAction('add')
    dispatch(setElementToEdit(-1))
  }

  return (
    <Modal
      isOpen={open}
      toggle={toggleSidebar}
      className='modal-dialog-centered'
      onClosed={handleModalClosed}
    >
      <ModalHeader className='bg-transparent' toggle={toggleSidebar}>
        {action === 'add' ? t('suppliers.form.add') : t('suppliers.form.edit')}
      </ModalHeader>
      <ModalBody className='px-sm-4 pb-4'>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <div className='mb-1'>
            <Label className='form-label' for='name'>
              {t('suppliers.form.name')} <span className='text-danger'>*</span>
            </Label>
            <Controller
              name='name'
              control={control}
              render={({ field }) => (
                <Input id='name' placeholder='John Doe' invalid={errors.name && true} {...field} />
              )}
            />
            {errors.name && (
              <p className='text-danger mt-25'>{errors.name.message}</p>
            )}
          </div>

          <div className='mb-1'>
            <Label className='form-label' for='phone'>
              {t('suppliers.form.phone')} <span className='text-danger'>*</span>
            </Label>
            <Controller
              name='phone'
              control={control}
              render={({ field }) => (
                <Input id='phone' placeholder='(397) 294-5153' invalid={errors.phone && true} {...field} />
              )}
            />
          </div>

          <div className='mb-1'>
            <Label className='form-label' for='city'>
              {t('suppliers.form.city')} <span className='text-danger'>*</span>
            </Label>
            <Controller
              name='city'
              control={control}
              render={({ field }) => (
                <Input id='city' placeholder='Casablanca' invalid={errors.city && true} {...field} />
              )}
            />
          </div>

          <div className='d-flex justify-content-end mt-2'>
            <Button type='reset' color='secondary' outline className='me-1' onClick={toggleSidebar}>
              {t('suppliers.buttons.cancel')}
            </Button>
            <Button type='submit' color='primary'>
              {action === 'add' ? t('suppliers.buttons.submit') : t('suppliers.buttons.edit')}
            </Button>
          </div>
        </Form>
      </ModalBody>
    </Modal>
  )
}

export default SupplierModal
