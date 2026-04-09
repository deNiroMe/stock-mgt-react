// ** React Imports
import { useEffect, useState } from 'react'

// ** Reactstrap Imports
import { Row, Col, Form, Button, Modal, Input, Label, ModalBody, ModalHeader, FormFeedback } from 'reactstrap'
import Select from 'react-select'
import { useTranslation } from 'react-i18next'

// ** Store & Actions
import { useDispatch, useSelector } from 'react-redux'
import { edit } from '../store/products'

// ** Third Party Components
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { useNavigate } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import PropTypes from 'prop-types'

// ** Utils
import { selectThemeColors } from '@utils'
import { useSkin } from '@hooks/useSkin'

export const EditProduct = ({ products, show, setShow }) => {

  const suppliers = useSelector(state => state.suppliers.suppliers)
  const product = useSelector(state => state.products.toEditProduct)
  const [options, setOptions] = useState([])

  const { t } = useTranslation()
  const { skin } = useSkin()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const MySwal = withReactContent(Swal)

  const {
    reset,
    control,
    setError,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm()

  useEffect(() => {
    const options = suppliers.map(p => ({ value: p.id, label: p.name }))
    setOptions(options)
    // Set suppliers based on selected product if exists, else empty
    let selectedSuppliers = []
    if (product && Array.isArray(product.suppliers) && product.suppliers.length > 0) {
      selectedSuppliers = options.filter(opt => product.suppliers.some(s => s.id === opt.value))
    }
    setValue('suppliers', selectedSuppliers)
    setValue('id', product.id)
    setValue('date', product.date)
    setValue('name', product.name)
    setValue('price', product.price)
    setValue('purchasePrice', product.purchasePrice)
    setValue('quantity', product.quantity)
  }, [product, suppliers])

  const onSubmit = data => {
    // Transform suppliers to array of {id, name}
    const transformedData = {
      ...data,
      suppliers: Array.isArray(data.suppliers)
        ? data.suppliers.map(s => ({ id: s.value, name: s.label }))
        : []
    }
    if(validateFormdata(transformedData)) {
      dispatch(
        edit(transformedData)
      ).then((action) => {   
        if(action.payload.showError === true){
          return MySwal.fire({
            icon: 'error',
            title: t('products.edit.swal.error.title'),
            text: t('products.edit.swal.error.text'),
            confirmButtonText: t('products.edit.swal.error.confirmButtonText'),
            customClass: {
              confirmButton: 'btn btn-danger',
              popup: skin === 'dark' ? 'dark-layout' : ''
            }
          })
        } else {
          return MySwal.fire({
            icon: 'success',
            title: t('products.edit.swal.success.title'),
            text: t('products.edit.swal.success.text'),
            confirmButtonText: t('products.edit.swal.confirmButtonText'),
            customClass: {
              confirmButton: 'btn btn-success',
              popup: skin === 'dark' ? 'dark-layout' : ''
            }
          }).then(function () { navigate(`/products/view/${product.id}`); })
        }
        
      })
    }
  }

  const onSuppliersSelect = (selectedOptions) => {
    // Store the full option objects for react-select
    setValue('suppliers', selectedOptions)
  }

  const validateFormdata = (data) => {
    let isValid = true
    if (!data.name || data.name.length === 0) {
      setError('name', {
        type: 'manual',
        message: t('products.form.errors.name')
      })
      isValid = false
    }
    if (products.filter(p => p.name != product.name).map(p => p.name).includes(data.name)) {
      setError('name', {
        type: 'manual',
        message: t('products.form.errors.name_exists')
      })
    }
    if (data.quantity <= 0) {
      setError('quantity', {
        type: 'manual',
        message: t('products.form.errors.quantity')
      })
      isValid = false
    }
    if (data.price <= 0) {
      setError('price', {
        type: 'manual',
        message: t('products.form.errors.price')
      })
      isValid = false
    }
    if (data.purchasePrice <= 0) {
      setError('purchasePrice', {
        type: 'manual',
        message: t('products.form.errors.purchasePrice')
      })
      isValid = false
    }
    console.log(data)
    return isValid
  }

  const handleReset = () => {
    reset({
      name: '',
      price: 0.0,
      purchasePrice: 0.0,
      quantity: 0
    })
  }

  return (
    <Modal isOpen={show} toggle={() => setShow(!show)} className='modal-dialog-centered modal-lg'>
      <ModalHeader className='bg-transparent' toggle={() => setShow(!show)}></ModalHeader>
      <ModalBody className='px-sm-5 pt-50 pb-5'>
        <div className='text-center mb-2'>
          <h1 className='mb-1'>{t('products.form.edit.title')}</h1>
          <p>{t('products.form.edit.subtitle')}</p>
        </div>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Controller
                control={control}
                id='id'
                name='id'
                render={({ field }) => (
                  <Input {...field}
                    id='id'
                    type='hidden'
                    invalid={errors.id && true} />
                )}
              />
          <Row className='gy-1 pt-75'>
            <Col md={6} xs={12}>
              <Label className='form-label' for='name'>
                {t('products.form.name')}
              </Label>
              <Controller
                control={control}
                id='name'
                name='name'
                render={({ field }) => (
                  <Input {...field}
                    id='name'
                    type='text'
                    invalid={errors.name && true} />
                )}
              />
              {errors.name && <FormFeedback>{errors.name.message}</FormFeedback>}
            </Col>
            <Col md={6} xs={12}>
              <Label className='form-label' for='price'>
                {t('products.form.price')}
              </Label>
              <Controller
                control={control}
                id='price'
                name='price'
                type='number'
                render={({ field }) => (
                  <Input {...field} id='price' type='number' step='any' invalid={errors.price && true} />
                )}
              />
              {errors.price && <FormFeedback>{errors.price.message}</FormFeedback>}
            </Col>
            <Col xs={6}>
              <Label className='form-label' for='purchasePrice'>
                {t('products.form.purchasePrice')}
              </Label>
              <Controller
                control={control}
                id='purchasePrice'
                name='purchasePrice'
                type='number'
                render={({ field }) => (
                  <Input {...field} id='purchasePrice' type='number' step='any' invalid={errors.purchasePrice && true} />
                )}
              />
              {errors.purchasePrice && <FormFeedback>{errors.purchasePrice.message}</FormFeedback>}
            </Col>
            <Col xs={6}>
              <Label className='form-label' for='quantity'>
                {t('products.form.quantity')}
              </Label>
              <Controller
                control={control}
                id='quantity'
                name='quantity'
                type='number'
                render={({ field }) => (
                  <Input {...field} id='quantity' type='number' placeholder='100' disabled />
                )}
              />
              {errors.quantity && <FormFeedback>{errors.quantity.message}</FormFeedback>}
            </Col>
            <Col md={12} xs={12}>
              <Label className='form-label' for='status'>
                {t('products.form.supplier')}
              </Label>
              <Controller
                control={control}
                name='suppliers'
                render={({ field }) => (
                  <Select
                    {...field}
                    id='status'
                    isMulti
                    isClearable={false}
                    onChange={options => {
                      field.onChange(options)
                      onSuppliersSelect(options)
                    }}
                    className='react-select'
                    classNamePrefix='select'
                    options={options}
                    theme={selectThemeColors}
                    value={field.value || []}
                  />
                )}
              />
            </Col>
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                {t('app.buttons.submit')}
              </Button>
              <Button
                type='reset'
                color='secondary'
                outline
                onClick={() => {
                  handleReset()
                  setShow(false)
                }}
              >
                {t('app.buttons.discard')}
              </Button>
            </Col>
          </Row>
        </Form>
      </ModalBody>
    </Modal>
  )
}

EditProduct.propTypes = {
  products: PropTypes.array.isRequired,
  show: PropTypes.bool.isRequired,
  setShow: PropTypes.func.isRequired
}
