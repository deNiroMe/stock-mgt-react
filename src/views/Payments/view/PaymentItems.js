// ** React Imports
import { useState, useEffect } from 'react'

// ** Router
import { Link } from 'react-router-dom'

// ** Axios
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'

// ** Redux
import { useSelector } from 'react-redux'

// ** Third Party
import DataTable from 'react-data-table-component'
import ReactPaginate from 'react-paginate'
import { ChevronDown, FileText } from 'react-feather'
import { useTranslation } from 'react-i18next'

// ** Reactstrap Imports
import { Card, Row, Col, Input, Label, Button, UncontrolledTooltip } from 'reactstrap'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'


const PaymentItems = () => {
  const { t } = useTranslation()
  const payment = useSelector(state => state.payments.payment)

  const [allItems, setAllItems]   = useState([])
  const [loading, setLoading]     = useState(false)
  const [isSupplier, setIsSupplier] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  useEffect(() => {
    if (!payment || !payment.id) return

    const ventilations = payment.ventilation
    if (!Array.isArray(ventilations) || ventilations.length === 0) return

    const references = ventilations.map(v => v.reference).filter(r => !!r)
    if (references.length === 0) return

    const type = String(payment.type ?? '').toUpperCase()
    const supplierPayment = type === 'SUPPLIER' || type === 'PURCHASE' || type === 'PURACHASE'
    setIsSupplier(supplierPayment)
    const url = supplierPayment
      ? `${BASE_URL}/purchases/by-references`
      : `${BASE_URL}/sales/by-references`

    setLoading(true)
    axios
      .post(url, references)
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : []

        const itemMap = {}
        data.forEach(item => {
          if (item.reference != null) itemMap[String(item.reference)] = item
          if (item.id != null) itemMap[String(item.id)] = item
        })

        const rows = ventilations.map(v => {
          const item = itemMap[String(v.reference ?? '')] ?? {}
          return {
            reference:   v.reference,
            itemId:      item.id ?? null,
            date:        item.date ?? v.date ?? '—',
            totalAmount: item.totalAmount ?? 0,
            paidAmount:  Number(v.payedAmount ?? v.paidAmount ?? v.amount ?? 0)
          }
        })

        setAllItems(rows)
        setCurrentPage(1)
      })
      .catch(() => setAllItems([]))
      .finally(() => setLoading(false))
  }, [payment?.id])

  const columns = [
    {
      name: t('payments.items.table.reference'),
      sortable: true,
      sortField: 'reference',
      selector: row => row.reference
    },
    {
      name: t('payments.items.table.date'),
      sortable: true,
      sortField: 'date',
      selector: row => row.date
    },
    {
      name: t('payments.items.table.total_amount'),
      sortable: true,
      sortField: 'totalAmount',
      selector: row => Number(row.totalAmount ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    },
    {
      name: t('payments.items.table.paid_amount'),
      sortable: true,
      sortField: 'paidAmount',
      selector: row => Number(row.paidAmount ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    },
    {
      name: t('app.tables.actions'),
      width: '80px',
      cell: row => row.itemId ? (
        <div className='column-action'>
          <Button.Ripple
            className='btn-icon'
            color='flat-secondary'
            tag={Link}
            to={isSupplier ? `/purchases/view/${row.itemId}` : `/sales/view/${row.itemId}`}
            id={`view-tooltip-${row.itemId}`}
          >
            <FileText size={14} />
          </Button.Ripple>
          <UncontrolledTooltip placement='top' target={`view-tooltip-${row.itemId}`}>
            {t('app.tooltips.view')}
          </UncontrolledTooltip>
        </div>
      ) : null
    }
  ]

  const dataToRender = () => {
    const start = (currentPage - 1) * rowsPerPage
    return allItems.slice(start, start + rowsPerPage)
  }

  const handlePagination = page => setCurrentPage(page.selected + 1)

  const handlePerPage = e => {
    setRowsPerPage(parseInt(e.currentTarget.value))
    setCurrentPage(1)
  }

  const CustomPagination = () => (
    <ReactPaginate
      previousLabel={''}
      nextLabel={''}
      pageCount={Math.ceil(allItems.length / rowsPerPage) || 1}
      activeClassName='active'
      forcePage={currentPage !== 0 ? currentPage - 1 : 0}
      onPageChange={handlePagination}
      pageClassName={'page-item'}
      nextLinkClassName={'page-link'}
      nextClassName={'page-item next'}
      previousClassName={'page-item prev'}
      previousLinkClassName={'page-link'}
      pageLinkClassName={'page-link'}
      containerClassName={'pagination react-paginate justify-content-end my-2 pe-1'}
    />
  )

  const SubHeader = () => (
    <div className='invoice-list-table-header w-100 me-1 ms-50 mt-2 mb-75'>
      <Row>
        <Col xl='6' className='d-flex align-items-center p-0'>
          <div className='d-flex align-items-center w-100'>
            <Label for='items-per-page'>{t('app.tables.show')}</Label>
            <Input
              className='mx-50'
              type='select'
              id='items-per-page'
              value={rowsPerPage}
              onChange={handlePerPage}
              style={{ width: '5rem' }}
            >
              <option value='5'>5</option>
              <option value='10'>10</option>
              <option value='25'>25</option>
            </Input>
            <Label for='items-per-page'>{t('app.tables.entries')}</Label>
          </div>
        </Col>
      </Row>
    </div>
  )

  return (
    <Card className='overflow-hidden'>
      <div className='react-dataTable'>
        <DataTable
          noHeader
          pagination
          subHeader
          responsive
          paginationServer
          columns={columns}
          data={dataToRender()}
          progressPending={loading}
          defaultSortAsc={false}
          sortIcon={<ChevronDown size={10} />}
          paginationComponent={CustomPagination}
          subHeaderComponent={<SubHeader />}
          noDataComponent={
            <div className='p-2 text-muted'>{t('app.tables.no_data')}</div>
          }
        />
      </div>
    </Card>
  )
}

export default PaymentItems
