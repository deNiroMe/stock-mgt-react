// ** React Imports
import { useRef, useState, useEffect } from 'react'

// ** Custom Components
import Wizard from '@components/wizard'

// ** Third Party Components
import { useTranslation } from 'react-i18next'

// ** Reactstrap
import { Row } from 'reactstrap'

// ** Icons Imports
import { FileText, User, MapPin, CheckSquare } from 'react-feather'

// ** Steps
import AddItems from './steps/AddItems'
import AddSupplier from './steps/AddSupplier'
import CompleteCart from './steps/CompleteCart'
import PurchaseSummary from './steps/PurchaseSummary'
import ItemsList from './ItemsList'

const CreateCart = () => {

  // ** Ref
  const ref = useRef(null)

  // ** translation
  const { t } = useTranslation()

  // ** State
  const [stepper, setStepper] = useState(null)
  const [activeStep, setActiveStep] = useState(0)

  // Track active step via bs-stepper native event (covers direct sidebar navigation)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const handler = e => setActiveStep(e.detail.indexStep)
    el.addEventListener('shown.bs-stepper', handler)
    return () => el.removeEventListener('shown.bs-stepper', handler)
  }, [])

  const steps = [
    {
      id: 'select-products',
      title: t('cart.purchase.stepper.title.select_products'),
      subtitle: t('cart.purchase.stepper.subtitle.select_products_info'),
      icon: <FileText size={18} />,
      content: <AddItems type='modern-vertical' />
    },
    {
      id: 'select-supplier',
      title: t('cart.purchase.stepper.title.select_supplier'),
      subtitle: t('cart.purchase.stepper.subtitle.select_supplier_info'),
      icon: <User size={18} />,
      content: <AddSupplier type='modern-vertical' stepper={stepper} />
    },
    {
      id: 'order-details',
      title: t('cart.purchase.stepper.title.invoice_details'),
      subtitle: t('cart.purchase.stepper.subtitle.invoice_details_info'),
      icon: <MapPin size={18} />,
      content: <CompleteCart type='modern-vertical' stepper={stepper} />
    },
    {
      id: 'purchase-summary',
      title: t('cart.purchase.stepper.title.summary'),
      subtitle: t('cart.purchase.stepper.subtitle.summary_info'),
      icon: <CheckSquare size={18} />,
      content: <PurchaseSummary type='modern-vertical' stepper={stepper} />
    }
  ]

  return (
    <div className='modern-vertical-wizard'>
      <Row className='mb-2'>
        <Wizard
          type='modern-vertical'
          ref={ref}
          steps={steps}
          options={{
            linear: false
          }}
          instance={el => setStepper(el)}
        />
      </Row>
      <ItemsList stepper={stepper} wizardStep={activeStep} />
    </div>
  )
}

export default CreateCart
