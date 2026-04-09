// ** React Imports
import { Fragment, useEffect, useState } from 'react'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import { addItem } from '../../store/index'

// ** Reactstrap Imports
import { Col, Input, Form, Button, Label, Row, FormFeedback } from 'reactstrap'

// ** Third Party Components
import { useTranslation } from 'react-i18next'
import Select from 'react-select'
import { useForm, Controller } from 'react-hook-form'
import toast from 'react-hot-toast'

const AddItems = () => {

  // ** Store Vars
  const dispatch = useDispatch()
  // false = select existing product | true = add new product
  const [productSelection, setProductSelection] = useState(false)
  const [selectedProductOption, setSelectedProductOption] = useState(null)
  const [selectError, setSelectError] = useState('')
  const store = useSelector(state => state.products)
  const [options, setOptions] = useState([])

  const { t } = useTranslation()

  const {
    reset,
    control,
    setError,
    setValue,
    handleSubmit,
    register,
    formState: { errors }
  } = useForm()

  // ** Map products to react-select options whenever the store changes
  useEffect(() => {
    const mapped = store.products.map(p => ({ value: p.id, label: p.name, ...p }))
    setOptions(mapped)
  }, [store.products])

  const onSubmit = data => {
    if (productSelection === false) {
      // Existing product — must have selected from dropdown
      if (!selectedProductOption) {
        setSelectError(t('cart.purchase.form.errors.no_product_selected'))
        return
      }
      if (!data.quantity || Number(data.quantity) <= 0) {
        setError('quantity', { type: 'manual', message: t('cart.purchase.form.errors.quantity_required') })
        return
      }
      dispatch(addItem({
        newProduct: false,
        product: { id: selectedProductOption.value, name: selectedProductOption.label },
        price: Number(data.purchasePrice) || 0,
        sellingPrice: Number(data.sellingPrice) || 0,
        quantity: Number(data.quantity) || 1
      }))
    } else {
      // New product — name required
      if (!data.name || !data.name.trim()) {
        setError('name', { type: 'manual', message: t('cart.purchase.form.errors.name_required') })
        return
      }
      if (!data.quantity || Number(data.quantity) <= 0) {
        setError('quantity', { type: 'manual', message: t('cart.purchase.form.errors.quantity_required') })
        return
      }
      dispatch(addItem({
        newProduct: true,
        product: { id: null, name: data.name.trim() },
        price: Number(data.purchasePrice) || 0,
        sellingPrice: Number(data.sellingPrice) || 0,
        quantity: Number(data.quantity) || 1
      }))
    }
    toast.success(t('cart.purchase.form.product.added'), { position: 'top-center' })
    reset({ new_product: productSelection ? 'yes' : 'no', name: '', purchasePrice: '', sellingPrice: '', quantity: '' })
    setSelectedProductOption(null)
    setSelectError('')
  }

  const onSelectProduct = option => {
    setSelectedProductOption(option)
    setSelectError('')
    setValue('purchasePrice', option.purchasePrice ?? '')
    setValue('sellingPrice', option.price ?? '')
    setValue('quantity', 1)
  }

  const handleRadioBtnCheck = e => {
    setProductSelection(e.target.value === 'yes')
    setValue('new_product', e.target.value)
    setSelectedProductOption(null)
    setSelectError('')
  }

  const handleReset = () => {
    reset({ new_product: productSelection ? 'yes' : 'no', name: '', purchasePrice: '', sellingPrice: '', quantity: '' })
    setSelectedProductOption(null)
    setSelectError('')
  }

  return (
    <Fragment>
      <Form onSubmit={handleSubmit(onSubmit)}>

        {/* ── Radio selector ── */}
        <Row>
          <Col xs={6}>
            <div className='form-check mb-1'>
              <Input
                id='select-product-radio'
                type='radio'
                value='no'
                name='new_product'
                checked={productSelection === false}
                onClick={handleRadioBtnCheck}
                {...register('new_product')}
              />
              <Label className='form-check-label' for='select-product-radio'>
                {t('cart.purchase.form.product.select_product')}
              </Label>
            </div>
          </Col>
          <Col xs={6}>
            <div className='form-check mb-1'>
              <Input
                id='new-product-radio'
                type='radio'
                value='yes'
                name='new_product'
                checked={productSelection === true}
                onClick={handleRadioBtnCheck}
                {...register('new_product')}
              />
              <Label className='form-check-label' for='new-product-radio'>
                {t('cart.purchase.form.product.add_product')}
              </Label>
            </div>
          </Col>
        </Row>

        {/* ── Select existing product ── */}
        {productSelection === false && (
          <Fragment>
            <Row className='mb-1'>
              <Label sm='3' for='product'>
                {t('cart.purchase.form.product.name')}
              </Label>
              <Col sm='9'>
                <Select
                  onChange={onSelectProduct}
                  value={selectedProductOption}
                  className='react-select'
                  classNamePrefix='select'
                  options={options}
                />
                {selectError && <small className='text-danger'>{selectError}</small>}
              </Col>
            </Row>
            <Row className='mb-1'>
              <Label sm='3' for='purchasePrice'>
                {t('cart.purchase.form.product.purchasePrice')}
              </Label>
              <Col sm='9'>
                <Controller
                  defaultValue=''
                  control={control}
                  name='purchasePrice'
                  render={({ field }) =>
                    <Input type='number' step='0.01' min='0' placeholder='0.00' {...field} />
                  }
                />
              </Col>
            </Row>
            <Row className='mb-1'>
              <Label sm='3' for='sellingPrice'>
                {t('cart.purchase.form.product.sellingPrice')}
              </Label>
              <Col sm='9'>
                <Controller
                  defaultValue=''
                  control={control}
                  name='sellingPrice'
                  render={({ field }) =>
                    <Input type='number' step='0.01' min='0' placeholder='0.00' {...field} />
                  }
                />
              </Col>
            </Row>
            <Row className='mb-1'>
              <Label sm='3' for='quantity'>
                {t('cart.purchase.form.product.quantity')}
              </Label>
              <Col sm='9'>
                <Controller
                  defaultValue=''
                  control={control}
                  name='quantity'
                  render={({ field }) =>
                    <Input type='number' min='1' placeholder='1' invalid={!!errors.quantity} {...field} />
                  }
                />
                {errors.quantity && <FormFeedback>{errors.quantity.message}</FormFeedback>}
              </Col>
            </Row>
          </Fragment>
        )}

        {/* ── Add new product ── */}
        {productSelection === true && (
          <Fragment>
            <Row className='mb-1'>
              <Label sm='3' for='name'>
                {t('cart.purchase.form.product.name')}
              </Label>
              <Col sm='9'>
                <Controller
                  defaultValue=''
                  control={control}
                  name='name'
                  render={({ field }) =>
                    <Input placeholder={t('cart.purchase.form.product.name')} invalid={!!errors.name} {...field} />
                  }
                />
                {errors.name && <FormFeedback>{errors.name.message}</FormFeedback>}
              </Col>
            </Row>
            <Row className='mb-1'>
              <Label sm='3' for='purchasePrice'>
                {t('cart.purchase.form.product.purchasePrice')}
              </Label>
              <Col sm='9'>
                <Controller
                  defaultValue=''
                  control={control}
                  name='purchasePrice'
                  render={({ field }) =>
                    <Input type='number' step='0.01' min='0' placeholder='0.00' {...field} />
                  }
                />
              </Col>
            </Row>
            <Row className='mb-1'>
              <Label sm='3' for='sellingPrice'>
                {t('cart.purchase.form.product.sellingPrice')}
              </Label>
              <Col sm='9'>
                <Controller
                  defaultValue=''
                  control={control}
                  name='sellingPrice'
                  render={({ field }) =>
                    <Input type='number' step='0.01' min='0' placeholder='0.00' {...field} />
                  }
                />
              </Col>
            </Row>
            <Row className='mb-1'>
              <Label sm='3' for='quantity'>
                {t('cart.purchase.form.product.quantity')}
              </Label>
              <Col sm='9'>
                <Controller
                  defaultValue=''
                  control={control}
                  name='quantity'
                  render={({ field }) =>
                    <Input type='number' min='1' placeholder='1' invalid={!!errors.quantity} {...field} />
                  }
                />
                {errors.quantity && <FormFeedback>{errors.quantity.message}</FormFeedback>}
              </Col>
            </Row>
          </Fragment>
        )}

        <Row className='mb-1'>
          <Col className='d-flex flex-row-reverse'>
            <div className='d-flex'>
              <Button outline className='me-1' color='secondary' type='reset' onClick={handleReset}>
                {t('app.buttons.reset')}
              </Button>
              <Button color='primary' type='submit'>
                {t('app.buttons.add')}
              </Button>
            </div>
          </Col>
        </Row>

      </Form>
    </Fragment>
  )
}

export default AddItems
