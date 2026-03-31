// ** Reactstrap Imports
import { Card, CardHeader, CardTitle } from 'reactstrap'

// ** Third Party
import DataTable from 'react-data-table-component'
import { ChevronDown } from 'react-feather'
import { useTranslation } from 'react-i18next'
import PropTypes from 'prop-types'

const PaymentVentilations = ({ ventilations }) => {
  const { t } = useTranslation()

  const columns = [
    {
      name: t('payments.ventilations.table.reference'),
      sortable: true,
      selector: row => row.reference
    },
    {
      name: t('payments.ventilations.table.date'),
      sortable: true,
      selector: row => row.date
    },
    {
      name: t('payments.ventilations.table.amount'),
      sortable: true,
      selector: row => Number(row.amount ?? 0).toLocaleString()
    }
  ]

  return (
    <Card>
      <CardHeader className='border-bottom'>
        <CardTitle tag='h4'>{t('payments.ventilations.title')}</CardTitle>
      </CardHeader>
      <div className='react-dataTable'>
        <DataTable
          noHeader
          responsive
          columns={columns}
          data={ventilations}
          className='react-dataTable'
          sortIcon={<ChevronDown size={10} />}
          noDataComponent={
            <div className='p-2 text-muted'>{t('app.tables.no_data')}</div>
          }
        />
      </div>
    </Card>
  )
}

PaymentVentilations.defaultProps = {
  ventilations: []
}

PaymentVentilations.propTypes = {
  ventilations: PropTypes.array
}

export default PaymentVentilations
