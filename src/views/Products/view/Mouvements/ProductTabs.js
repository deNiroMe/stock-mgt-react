// ** React Imports
import { Fragment } from 'react'
import { useLayoutEffect } from 'react'
// ** translation
import { useTranslation } from 'react-i18next'
// ** Reactstrap Imports
import { Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap'
// ** Icons Imports
import { User, Lock, Sliders } from 'react-feather'
// ** Store & Actions
import { fetchAllMouvements } from '../../store/mouvements/mouvementsThunks'
import { useDispatch } from 'react-redux'
import PropTypes from 'prop-types'

const ProductTabs = ({ active, toggleTab, sales, purchases, adjustments, productId }) => {
  // ** translation
  const { t } = useTranslation()
  // dispatch
  const dispatch = useDispatch()
  useLayoutEffect(() => {
    dispatch(fetchAllMouvements(productId))
  }, [dispatch, productId])
  return (
    <Fragment>
      <Nav pills className='mb-2'>
        <NavItem>
          <NavLink active={active === '1'} onClick={() => toggleTab('1')}>
            <User className='font-medium-3 me-50' />
            <span className='fw-bold'>{t('products.tabs.purchases')}</span>
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink active={active === '2'} onClick={() => toggleTab('2')}>
            <Lock className='font-medium-3 me-50' />
            <span className='fw-bold'>{t('products.tabs.sales')}</span>
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink active={active === '3'} onClick={() => toggleTab('3')}>
            <Sliders className='font-medium-3 me-50' />
            <span className='fw-bold'>{t('products.tabs.adjustments')}</span>
          </NavLink>
        </NavItem>
      </Nav>
      <TabContent activeTab={active}>
        <TabPane tabId='1'>
          {purchases}
        </TabPane>
        <TabPane tabId='2'>
          {sales}
        </TabPane>
        <TabPane tabId='3'>
          {adjustments}
        </TabPane>
      </TabContent>
    </Fragment>
  )
}

ProductTabs.propTypes = {
  active: PropTypes.string.isRequired,
  toggleTab: PropTypes.func.isRequired,
  sales: PropTypes.node.isRequired,
  purchases: PropTypes.node.isRequired,
  adjustments: PropTypes.node.isRequired,
  productId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired
}

export default ProductTabs
