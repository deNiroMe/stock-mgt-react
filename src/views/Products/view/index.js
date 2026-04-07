// ** React Imports
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

// ** Store & Actions
import { find, setElementToEdit } from '../store/products'
import { useSelector, useDispatch } from 'react-redux'

// ** Reactstrap Imports
import { Row, Col, Alert } from 'reactstrap'


// ** Custom Components
import ProductSales from './Mouvements/ProductSales'
import ProductPurchases from './Mouvements/ProductPurchases'
import ProductAdjustments from './Mouvements/ProductAdjustments'
import ProductTabs from './Mouvements/ProductTabs'
import ProductInfoCard from './InfoCard/ProductInfoCard'

// ** Styles
import '@styles/react/apps/app-users.scss'

const ProductView = () => {

  // ** Store
  const store = useSelector(state => state.products)
  const [active, setActive] = useState('1')

  // ** dispatch
  const dispatch = useDispatch()

  // ** Hooks
  const { id } = useParams()

  // ** Get client on mount
  useEffect(() => {
    dispatch(
      find(id)
    )
  }, [dispatch])

  const toggleTab = tab => {
    if (active !== tab) {
      setActive(tab)
    }
  }

  const editProduct = id => {   
    dispatch(      
      setElementToEdit(id)      
    )
  }

  return store.selectedProduct !== null && store.selectedProduct !== undefined ? (
    <div className='app-user-view'>
      <Row>
        <Col xl='4' lg='5' xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
          <ProductInfoCard 
            products={store.products}
            product={store.selectedProduct} 
            editProduct={editProduct}
          />
        </Col>
        <Col xl='8' lg='7' xs={{ order: 0 }} md={{ order: 1, size: 7 }}>
          <ProductTabs
            active={active}
            toggleTab={toggleTab}
            productId={id}
            sales={<ProductSales type='SALE' active={active} />}
            purchases={<ProductPurchases type='PURCHASE' />}
            adjustments={<ProductAdjustments />}
          />
        </Col>
      </Row>
    </div>
  ) : (
    <Alert color='danger'>
      <h4 className='alert-heading'>Supplier not found</h4>
      <div className='alert-body'>
        Supplier with id: {id} doesn't exist. Check list of all Users: <Link to='/apps/user/list'>products List</Link>
      </div>
    </Alert>
  )
}
export default ProductView
