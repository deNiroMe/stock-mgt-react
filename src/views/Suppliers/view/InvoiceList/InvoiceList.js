// ** React Imports
import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'

// ** translation
import { useTranslation } from 'react-i18next'

// ** Third Party Components
import ReactPaginate from 'react-paginate'
import DataTable from 'react-data-table-component'
import { ChevronDown, Download, Eye } from 'react-feather'

// ** Reactstrap Imports
import { Card, UncontrolledTooltip } from 'reactstrap'

// ** Axios
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'

// ** Styles
import '@styles/react/apps/app-invoice.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'

const InvoiceList = () => {

  const { t } = useTranslation()
  const { id } = useParams()

  // ** States
  const [invoices, setInvoices] = useState([])
  const [total, setTotal] = useState(0)
  const [rowsPerPage] = useState(6)
  const [sort, setSort] = useState('desc')
  const [sortColumn, setSortColumn] = useState('date')
  const [currentPage, setCurrentPage] = useState(1)

  const fetchInvoices = (page = currentPage) => {
    axios
      .get(`${BASE_URL}/purchases/supplier/${id}`, {
        params: { page, perPage: rowsPerPage, sort, sortColumn }
      })
      .then(res => {
        const data = res.data
        setInvoices(Array.isArray(data) ? data : (data.invoices || data.data || []))
        setTotal(data.total || (Array.isArray(data) ? data.length : 0))
      })
      .catch(() => {
        setInvoices([])
        setTotal(0)
      })
  }

  useEffect(() => {
    if (id) fetchInvoices()
  }, [id])

  const columns = [
    {
      name: t('invoices.table.reference'),
      minWidth: '107px',
      selector: row => row.reference,
      cell: row => <Link className='fw-bolder' to={`/purchases/view/${row.id}`}>{`#${row.reference}`}</Link>
    },
    {
      name: t('invoices.table.date'),
      minWidth: '200px',
      sortable: true,
      sortField: 'date',
      cell: row => row.date
    },
    {
      name: t('invoices.table.totalAmount'),
      sortField: 'totalAmount',
      sortable: true,
      minWidth: '150px',
      selector: row => row.totalAmount,
      cell: row => <span>${row.totalAmount || 0}</span>
    },
    {
      name: '',
      minWidth: '110px',
      cell: row => (
        <div className='column-action d-flex align-items-center'>
          <Link className='text-body' to={`/purchases/view/${row.id}`} id={`pw-tooltip-${row.id}`}>
            <Eye size={17} className='mx-1' />
          </Link>
          <UncontrolledTooltip placement='top' target={`pw-tooltip-${row.id}`}>
            {t('app.tooltips.view')}
          </UncontrolledTooltip>
          <Download className='text-body cursor-pointer' size={17} id={`download-tooltip-${row.id}`} />
          <UncontrolledTooltip placement='top' target={`download-tooltip-${row.id}`}>
            {t('app.tooltips.download')}
          </UncontrolledTooltip>
        </div>
      )
    }
  ]

  const handleSort = (column, sortDirection) => {
    setSort(sortDirection)
    setSortColumn(column.sortField)
    axios
      .get(`${BASE_URL}/purchases/supplier/${id}`, {
        params: { page: currentPage, perPage: rowsPerPage, sort: sortDirection, sortColumn: column.sortField }
      })
      .then(res => {
        const data = res.data
        setInvoices(Array.isArray(data) ? data : (data.invoices || data.data || []))
        setTotal(data.total || (Array.isArray(data) ? data.length : 0))
      })
      .catch(() => setInvoices([]))
  }

  const handlePagination = page => {
    const nextPage = page.selected + 1
    setCurrentPage(nextPage)
    fetchInvoices(nextPage)
  }

  const CustomPagination = () => {
    const count = Number(Math.ceil(total / rowsPerPage))
    return (
      <ReactPaginate
        previousLabel={''}
        nextLabel={''}
        pageCount={count || 1}
        activeClassName='active'
        forcePage={currentPage !== 0 ? currentPage - 1 : 0}
        onPageChange={page => handlePagination(page)}
        pageClassName={'page-item'}
        nextLinkClassName={'page-link'}
        nextClassName={'page-item next'}
        previousClassName={'page-item prev'}
        previousLinkClassName={'page-link'}
        pageLinkClassName={'page-link'}
        containerClassName={'pagination react-paginate justify-content-end my-2 pe-1'}
      />
    )
  }

  return (
    <div className='invoice-list-wrapper'>
      <Card>
        <div className='invoice-list-dataTable react-dataTable'>
          <DataTable
            noHeader
            subHeader
            sortServer
            pagination
            responsive
            paginationServer
            columns={columns}
            onSort={handleSort}
            sortIcon={<ChevronDown />}
            className='react-dataTable'
            paginationComponent={CustomPagination}
            data={invoices}
          />
        </div>
      </Card>
    </div>
  )
}

export default InvoiceList
