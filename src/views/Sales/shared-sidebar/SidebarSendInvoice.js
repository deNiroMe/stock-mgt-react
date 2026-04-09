// ** React Imports
import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'

// ** Router
import { useNavigate } from 'react-router-dom'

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
import { Form, Input, Label, Button, FormFeedback } from 'reactstrap'

const _pad = n => String(n).padStart(2, '0')

export const SidebarSendInvoice = ({ open, toggleSidebar, invoice, existingItems, onOperationsRefresh }) => {
  const { t } = useTranslation()
  const MySwal = withReactContent(Swal)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const products = useSelector(state => state.products.products)

  const [selectedProduct, setSelectedProduct] = useState(null)
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')
  const [errors, setErrors] = useState({})

  const options = products.map(p => ({ value: p.id, label: p.name, ...p }))

  // Fetch products on mount if not already loaded
  useEffect(() => {
    if (products.length === 0) dispatch(fetchProducts())
  }, [])

  // Reset form when sidebar closes
  useEffect(() => {
    if (!open) {
      setSelectedProduct(null)
      setPrice('')
      setQuantity('')
      setErrors({})
    }
  }, [open])

  const handleProductChange = option => {
    setSelectedProduct(option)
    setPrice(option.price ?? '')
    setQuantity(1)
    setErrors(prev => ({ ...prev, product: null, price: null, quantity: null }))
  }

  const validate = () => {
    const newErrors = {}
    if (!selectedProduct) {
      newErrors.product = t('products.form.errors.name')
    } else if (Array.isArray(existingItems) && existingItems.some(
      item => String(item.product?.id ?? item.id ?? '') === String(selectedProduct.id)
    )) {
      newErrors.product = t('cart.form.errors.duplicate_product')
    }
    if (!price || Number(price) <= 0 || isNaN(Number(price))) {
      newErrors.price = t('products.form.errors.price')
    }
    if (!quantity || Number(quantity) <= 0 || isNaN(Number(quantity))) {
      newErrors.quantity = t('products.form.errors.quantity')
    } else if (selectedProduct && Number(quantity) > selectedProduct.quantity) {
      newErrors.quantity = t('cart.form.errors.quantity_exceeds_stock', { max: selectedProduct.quantity })
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return

    const now = new Date()
    const payload = {
      saleId: String(invoice?.id ?? ''),
      productId: String(selectedProduct.id),
      productName: selectedProduct.name,
      date: `${_pad(now.getDate())}/${_pad(now.getMonth() + 1)}/${now.getFullYear()}`,
      time: `${_pad(now.getHours())}:${_pad(now.getMinutes())}`,
      price: Number(price),
      quantity: Number(quantity)
    }

    axios.post(`${BASE_URL}/cart/operation`, payload)
      .then(() => {
        toggleSidebar()
        if (onOperationsRefresh) onOperationsRefresh()
        navigate(`/sales/view/${invoice?.id}`)
      })
      .catch(err => {
        MySwal.fire({
          icon: 'error',
          title: t('sales.edit.swal.error.title'),
          text: err?.response?.data?.message || t('sales.edit.swal.error.text'),
          confirmButtonText: t('sales.edit.swal.error.confirmButtonText'),
          customClass: { confirmButton: 'btn btn-danger' }
        })
      })
  }

  return (
    <Sidebar
      size='lg'
      open={open}
      title={t('sales.actions.add_product')}
      headerClassName='mb-1'
      contentClassName='p-0'
      bodyClassName='pb-sm-0 pb-3'
      toggleSidebar={toggleSidebar}
    >
      <Form>
        <div className='mb-1'>
          <Label for='product-name' className='form-label'>
            {t('sales.invoice.table.product')}
          </Label>
          <Select
            inputId='product-name'
            className='react-select'
            classNamePrefix='select'
            options={options}
            value={selectedProduct}
            onChange={handleProductChange}
          />
          {errors.product && <div className='invalid-feedback d-block'>{errors.product}</div>}
        </div>

        <div className='mb-1'>
          <Label for='product-price' className='form-label'>
            {t('sales.invoice.table.price')}
          </Label>
          <Input
            id='product-price'
            type='number'
            value={price}
            onChange={e => setPrice(e.target.value)}
            invalid={!!errors.price}
          />
          {errors.price && <FormFeedback>{errors.price}</FormFeedback>}
        </div>

        <div className='mb-1'>
          <Label for='product-quantity' className='form-label'>
            {t('sales.invoice.table.quantity')}
          </Label>
          <Input
            id='product-quantity'
            type='number'
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
            invalid={!!errors.quantity}
          />
          {errors.quantity && <FormFeedback>{errors.quantity}</FormFeedback>}
          {selectedProduct && !errors.quantity && (
            <small className='text-muted'>{t('sales.form.available_stock', { max: selectedProduct.quantity })}</small>
          )}
        </div>

        <div className='d-flex flex-wrap mt-2 justify-content-end'>
          <Button color='secondary' outline className='me-1' onClick={toggleSidebar}>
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
  invoice: PropTypes.object,
  existingItems: PropTypes.array,
  onOperationsRefresh: PropTypes.func
}

export default SidebarSendInvoice
