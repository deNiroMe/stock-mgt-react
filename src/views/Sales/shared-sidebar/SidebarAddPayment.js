// ** React Imports
import { useState } from 'react'
import PropTypes from 'prop-types'

// ** i18n
import { useTranslation } from 'react-i18next'

// ** Third Party Components
import Flatpickr from 'react-flatpickr'

// ** Reactstrap Imports
import { Form, Input, Label, Button } from 'reactstrap'

// ** Custom Components
import Sidebar from '@components/sidebar'

// ** Styles
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'

export const SidebarAddPayment = ({ open, toggleSidebar }) => {
  // ** States
  const [picker, setPicker] = useState(new Date())

  const { t } = useTranslation()

  return (
    <Sidebar
      size='lg'
      open={open}
      title={t('sidebar.add_payment.title')}
      headerClassName='mb-1'
      contentClassName='p-0'
      toggleSidebar={toggleSidebar}
    >
      <Form>
        <div className='mb-1'>
          <Input id='balance' defaultValue={t('sidebar.add_payment.invoice_balance_placeholder')} disabled />
        </div>
        <div className='mb-1'>
          <Label for='amount' className='form-label'>
            {t('sidebar.add_payment.amount')}
          </Label>
          <Input type='number' id='amount' placeholder='$1000' />
        </div>
        <div className='mb-1'>
          <Label for='payment-amount' className='form-label'>
            {t('sidebar.add_payment.date')}
          </Label>
          <Flatpickr id='payment-amount' value={picker} onChange={date => setPicker(date)} className='form-control' />
        </div>
        <div className='mb-1'>
          <Label for='payment-method' className='form-label'>
            {t('sidebar.add_payment.method')}
          </Label>
          <Input type='select' id='payment-method' defaultValue=''>
            <option value='' disabled>
              {t('sidebar.add_payment.method_placeholder')}
            </option>
            <option value='Cash'>{t('sidebar.add_payment.method_cash')}</option>
            <option value='Bank Transfer'>{t('sidebar.add_payment.method_bank_transfer')}</option>
            <option value='Debit'>{t('sidebar.add_payment.method_debit')}</option>
            <option value='Credit'>{t('sidebar.add_payment.method_credit')}</option>
            <option value='Paypal'>{t('sidebar.add_payment.method_paypal')}</option>
          </Input>
        </div>
        <div className='mb-1'>
          <Label for='payment-note' className='form-label'>
            {t('sidebar.add_payment.note')}
          </Label>
          <Input type='textarea' rows='5' id='payment-note' placeholder={t('sidebar.add_payment.note')} />
        </div>
        <div className='d-flex flex-wrap mb-0 justify-content-end'>
          <Button color='secondary' outline className='me-1' onClick={toggleSidebar}>
            {t('app.buttons.cancel')}
          </Button>
          <Button color='primary' onClick={toggleSidebar}>
            {t('sidebar.add_payment.send')}
          </Button>
        </div>
      </Form>
    </Sidebar>
  )
}

SidebarAddPayment.propTypes = {
  toggleSidebar: PropTypes.func,
  open: PropTypes.bool
}

export default SidebarAddPayment
