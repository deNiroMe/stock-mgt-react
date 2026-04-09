// ** React Imports
import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'

// ** Redux
import { useSelector, useDispatch } from 'react-redux'
import { getAllData as fetchProducts } from '../../Products/store/products/index'

// ** Axios
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'

// ** Third Party
import Select from 'react-select'
import { useTranslation } from 'react-i18next'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Custom Components
import Sidebar from '@components/sidebar'

// ** Reactstrap Imports
import { Form, Input, Label, Button, FormFeedback, Row, Col } from 'reactstrap'

const _pad = n => String(n).padStart(2, '0')

const SidebarSendInvoice = ({ open, toggleSidebar, purchase, existingItems, onOperationsRefresh }) => {
  const { t } = useTranslation()
  const MySwal = withReactContent(Swal)
  const dispatch = useDispatch()
  const products = useSelector(state => state.products.products)

  // false = select existing | true = new product
  const [isNewProduct, setIsNewProduct]       = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [name, setName]                       = useState('')
  const [purchasePrice, setPurchasePrice]     = useState('')
  const [sellingPrice, setSellingPrice]       = useState('')
  const [quantity, setQuantity]               = useState('')
  const [errors, setErrors]                   = useState({})

  const options = products.map(p => ({ value: p.id, label: p.name, ...p }))

  // Fetch products on mount if not already loaded
  useEffect(() => {
    if (products.length === 0) dispatch(fetchProducts())
  }, [])

  // Reset form when sidebar closes
  useEffect(() => {
    if (!open) {
      setIsNewProduct(false)
      setSelectedProduct(null)
      setName('')
      setPurchasePrice('')
      setSellingPrice('')
      setQuantity('')
      setErrors({})
    }
  }, [open])

  const handleRadioChange = e => {
    setIsNewProduct(e.target.value === 'yes')
    setSelectedProduct(null)
    setName('')
    setPurchasePrice('')
    setSellingPrice('')
    setQuantity('')
    setErrors({})
  }

  const handleProductChange = option => {
    setSelectedProduct(option)
    setPurchasePrice(option.purchasePrice ?? '')
    setSellingPrice(option.price ?? '')
    setQuantity(1)
    setErrors(prev => ({ ...prev, product: null }))
  }

  const validate = () => {
    const errs = {}
    if (!isNewProduct && !selectedProduct) {
      errs.product = t('cart.purchase.form.errors.no_product_selected')
    } else if (!isNewProduct && selectedProduct && Array.isArray(existingItems) && existingItems.some(
      item => String(item.product?.id ?? item.id ?? '') === String(selectedProduct.id)
    )) {
      errs.product = t('cart.form.errors.duplicate_product')
    }
    if (isNewProduct && !name.trim()) {
      errs.name = t('cart.purchase.form.errors.name_required')
    }
    if (!quantity || Number(quantity) <= 0 || isNaN(Number(quantity))) {
      errs.quantity = t('cart.purchase.form.errors.quantity_required')
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return

    const now = new Date()
    const payload = {
      purchaseId: String(purchase?.id ?? ''),
      newProduct: isNewProduct,
      ...(isNewProduct
        ? { productName: name.trim() }
        : { productId: String(selectedProduct.id), productName: selectedProduct.name }
      ),
      date: `${_pad(now.getDate())}/${_pad(now.getMonth() + 1)}/${now.getFullYear()}`,
      time: `${_pad(now.getHours())}:${_pad(now.getMinutes())}`,
      price: Number(purchasePrice) || 0,
      sellingPrice: Number(sellingPrice) || 0,
      quantity: Number(quantity)
    }

    axios.post(`${BASE_URL}/purchase-cart/operation`, payload)
      .then(() => {
        toggleSidebar()
        if (onOperationsRefresh) onOperationsRefresh()
      })
      .catch(err => {
        MySwal.fire({
          icon: 'error',
          title: t('cart.purchase.swal.error.title'),
          text: err?.response?.data?.message || t('cart.purchase.swal.error.text'),
          confirmButtonText: t('cart.purchase.swal.error.confirmButtonText'),
          customClass: { confirmButton: 'btn btn-danger' }
        })
      })
  }

  return (
    <Sidebar
      size='lg'
      open={open}
      title={t('app.sidebar.add_product')}
      headerClassName='mb-1'
      contentClassName='p-0'
      bodyClassName='pb-sm-0 pb-3'
      toggleSidebar={toggleSidebar}
    >
      <Form>

        {/* ── Radio selector ── */}
        <Row className='mb-1'>
          <Col xs={6}>
            <div className='form-check'>
              <Input
                id='purchase-select-radio'
                type='radio'
                name='product_type'
                value='no'
                checked={isNewProduct === false}
                onClick={handleRadioChange}
              />
              <Label className='form-check-label' for='purchase-select-radio'>
                {t('cart.purchase.form.product.select_product')}
              </Label>
            </div>
          </Col>
          <Col xs={6}>
            <div className='form-check'>
              <Input
                id='purchase-new-radio'
                type='radio'
                name='product_type'
                value='yes'
                checked={isNewProduct === true}
                onClick={handleRadioChange}
              />
              <Label className='form-check-label' for='purchase-new-radio'>
                {t('cart.purchase.form.product.add_product')}
              </Label>
            </div>
          </Col>
        </Row>

        {/* ── Select existing product ── */}
        {isNewProduct === false && (
          <div className='mb-1'>
            <Label className='form-label'>{t('cart.purchase.form.product.name')}</Label>
            <Select
              className='react-select'
              classNamePrefix='select'
              options={options}
              value={selectedProduct}
              onChange={handleProductChange}
            />
            {errors.product && <div className='invalid-feedback d-block'>{errors.product}</div>}
          </div>
        )}

        {/* ── New product name ── */}
        {isNewProduct === true && (
          <div className='mb-1'>
            <Label for='new-product-name' className='form-label'>
              {t('cart.purchase.form.product.name')}
            </Label>
            <Input
              id='new-product-name'
              value={name}
              onChange={e => setName(e.target.value)}
              invalid={!!errors.name}
            />
            {errors.name && <FormFeedback>{errors.name}</FormFeedback>}
          </div>
        )}

        {/* ── Purchase price ── */}
        <div className='mb-1'>
          <Label for='purchase-price' className='form-label'>
            {t('cart.purchase.form.product.purchasePrice')}
          </Label>
          <Input
            id='purchase-price'
            type='number'
            step='0.01'
            min='0'
            placeholder='0.00'
            value={purchasePrice}
            onChange={e => setPurchasePrice(e.target.value)}
          />
        </div>

        {/* ── Selling price ── */}
        <div className='mb-1'>
          <Label for='selling-price' className='form-label'>
            {t('cart.purchase.form.product.sellingPrice')}
          </Label>
          <Input
            id='selling-price'
            type='number'
            step='0.01'
            min='0'
            placeholder='0.00'
            value={sellingPrice}
            onChange={e => setSellingPrice(e.target.value)}
          />
        </div>

        {/* ── Quantity ── */}
        <div className='mb-1'>
          <Label for='product-quantity' className='form-label'>
            {t('cart.purchase.form.product.quantity')}
          </Label>
          <Input
            id='product-quantity'
            type='number'
            min='1'
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
            invalid={!!errors.quantity}
          />
          {errors.quantity && <FormFeedback>{errors.quantity}</FormFeedback>}
        </div>

        <div className='d-flex justify-content-end mt-2'>
          <Button className='me-1' color='secondary' outline onClick={toggleSidebar}>
            {t('app.buttons.cancel')}
          </Button>
          <Button color='primary' onClick={handleSubmit}>
            {t('app.buttons.submit')}
          </Button>
        </div>

      </Form>
    </Sidebar>
  )
}

SidebarSendInvoice.propTypes = {
  open: PropTypes.bool,
  toggleSidebar: PropTypes.func,
  purchase: PropTypes.object,
  existingItems: PropTypes.array,
  onOperationsRefresh: PropTypes.func
}

export default SidebarSendInvoice
