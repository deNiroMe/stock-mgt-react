// ** React Imports
import { useRef, useState } from 'react'

// ** Custom Components
import Wizard from '@components/wizard'

// ** Steps
import PaymentSource from './steps/PaymentSource'
import PaymentInfo from './steps/PaymentInfo'
import PaymentTable from './steps/PaymentTable'

// ** Icons Imports
import { FileText, User, List } from 'react-feather'

const CreatePayment = () => {
  // ** Ref
  const ref = useRef(null)

  // ** State
  const [stepper, setStepper] = useState(null)

  // ** Shared state between steps
  const [paymentSource, setPaymentSource] = useState(null) // { type: 'client'|'supplier', id, name }
  const [paymentInfo,   setPaymentInfo]   = useState({ payedPrice: 0, method: 'CASH', date: '', time: '' })

  const handleSourceSelected = (type, id, name) => {
    setPaymentSource({ type, id, name })
  }

  // Receives full info object: { payedPrice, method, date, time }
  const handlePaymentInfoConfirmed = info => {
    setPaymentInfo(info)
  }

  const steps = [
    {
      id: 'payment-source',
      title: 'Payment Source',
      subtitle: 'Select Payment source.',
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
      title: 'Payment Info',
      subtitle: 'Enter Payment Infos.',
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
      title: 'Payment Table',
      subtitle: 'Select Payments to add.',
      icon: <List size={18} />,
      content: (
        <PaymentTable
          stepper={stepper}
          paymentSource={paymentSource}
          paymentInfo={paymentInfo}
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
