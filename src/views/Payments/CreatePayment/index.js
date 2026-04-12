// ** React Imports
import { useRef, useState } from 'react'

// ** i18n
import { useTranslation } from 'react-i18next'

// ** Custom Components
import Wizard from '@components/wizard'

// ** Steps
import PaymentSource from './steps/PaymentSource'
import PaymentInfo from './steps/PaymentInfo'
import PaymentTable from './steps/PaymentTable'
import PaymentSummary from './steps/PaymentSummary'

// ** Icons Imports
import { FileText, User, List, CheckSquare } from 'react-feather'

const CreatePayment = () => {

  const { t } = useTranslation()
  // ** Ref
  const ref = useRef(null)

  // ** State
  const [stepper, setStepper] = useState(null)

  // ** Shared state between steps
  const [paymentSource,  setPaymentSource]  = useState(null) // { type: 'client'|'supplier', id, name }
  const [paymentInfo,    setPaymentInfo]    = useState({ payedPrice: 0, method: 'CASH', date: '', time: '' })
  const [ventilations,   setVentilations]   = useState([])

  const handleSourceSelected = (type, id, name) => {
    setPaymentSource({ type, id, name })
  }

  // Receives full info object: { payedPrice, method, date, time }
  const handlePaymentInfoConfirmed = info => {
    setPaymentInfo(info)
  }

  const handleVentilationsConfirmed = rows => {
    setVentilations(rows)
  }

  const steps = [
    {
      id: 'payment-source',
      title: t('payments.wizard.source.title'),
      subtitle: t('payments.wizard.source.subtitle'),
      icon: <User size={18} />,
      content: (
        <PaymentSource
          stepper={stepper}
          onSourceSelected={handleSourceSelected}
        />
      )
    },
    {
      id: 'payment-info',
      title: t('payments.wizard.info.title'),
      subtitle: t('payments.wizard.info.subtitle'),
      icon: <FileText size={18} />,
      content: (
        <PaymentInfo
          stepper={stepper}
          onPaymentInfoConfirmed={handlePaymentInfoConfirmed}
        />
      )
    },
    {
      id: 'payment-table',
      title: t('payments.wizard.table.title'),
      subtitle: t('payments.wizard.table.subtitle'),
      icon: <List size={18} />,
      content: (
        <PaymentTable
          stepper={stepper}
          paymentSource={paymentSource}
          paymentInfo={paymentInfo}
          onVentilationsConfirmed={handleVentilationsConfirmed}
        />
      )
    },
    {
      id: 'payment-summary',
      title: t('payments.wizard.summary.title'),
      subtitle: t('payments.wizard.summary.subtitle'),
      icon: <CheckSquare size={18} />,
      content: (
        <PaymentSummary
          stepper={stepper}
          paymentSource={paymentSource}
          paymentInfo={paymentInfo}
          ventilations={ventilations}
        />
      )
    }
  ]

  return (
    <div className='modern-horizontal-wizard'>
      <Wizard
        type='modern-horizontal'
        ref={ref}
        steps={steps}
        options={{ linear: false }}
        instance={el => setStepper(el)}
      />
    </div>
  )
}

export default CreatePayment
