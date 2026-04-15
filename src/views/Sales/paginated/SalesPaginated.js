// ** React Imports
import { useState, useEffect, Fragment } from 'react'
import { Link, useNavigate } from 'react-router-dom'

// ** Axios
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'

// ** Third Party Components
import DataTable from 'react-data-table-component'
import ReactPaginate from 'react-paginate'
import { ChevronDown, FileText, Archive, X } from 'react-feather'
import { useTranslation } from 'react-i18next'
import { formatCurrency } from '@utils'

// ** Reactstrap Imports
import { Card, Row, Col, Input, Label, Button, UncontrolledTooltip } from 'reactstrap'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

const SalesPaginated = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()

  const [data, setData]                   = useState([])
  const [totalElements, setTotalElements] = useState(0)
  const [currentPage, setCurrentPage]     = useState(0)
  const [size, setSize]                   = useState(10)
  const [searchValue, setSearchValue]     = useState('')

  const fetchData = (page = 0, pageSize = size, q = searchValue) => {
    if (q.trim()) {
      axios
        .get(`${BASE_URL}/sales/search`, { params: { q } })
        .then(res => {
          const results = res.data || []
          setData(results)
          setTotalElements(results.length)
          setCurrentPage(0)
        })
        .catch(() => setData([]))
    } else {
      axios
        .get(`${BASE_URL}/sales/paginated`, { params: { page, size: pageSize } })
        .then(res => {
          setData(res.data.content || [])
          setTotalElements(res.data.totalElements || 0)
          setCurrentPage(res.data.page ?? page)
        })
        .catch(() => setData([]))
    }
  }

  const handleFilter = e => {
    const q = e.target.value
    setSearchValue(q)
    fetchData(0, size, q)
  }

  const clearSearch = () => {
    setSearchValue('')
    fetchData(0, size, '')
  }

  useEffect(() => { fetchData(0, size, '') }, [])

  const columns = [
    {
      name: t('invoices.table.reference'),
      sortable: true,
      selector: row => row.reference
    },
    {
      name: t('invoices.table.date'),
      sortable: true,
      selector: row => row.date
    },
    {
      name: t('invoices.table.client'),
      sortable: true,
      selector: row => row.client?.name ?? '—'
    },
    {
      name: t('invoices.table.totalAmount'),
      sortable: true,
      selector: row => row.totalAmount,
      cell: row => formatCurrency(row.totalAmount, i18n.language)
    },
    {
      name: t('invoices.table.payedAmount'),
      sortable: true,
      selector: row => row.payedAmount,
      cell: row => formatCurrency(row.payedAmount, i18n.language)
    },
    {
      name: t('app.tables.actions'),
      width: '120px',
      cell: row => (
        <div className='column-action'>
          <Button.Ripple
            className='btn-icon'
            color='flat-secondary'
            tag={Link}
            to={`/sales/view/${row.id}`}
            id={`view-tooltip-${row.id}`}
          >
            <FileText size={14} />
          </Button.Ripple>
          <UncontrolledTooltip placement='top' target={`view-tooltip-${row.id}`}>
            {t('app.tooltips.view')}
          </UncontrolledTooltip>
          <Button.Ripple
            className='btn-icon'
            color='flat-secondary'
            tag={Link}
            to={`/sales/edit/${row.id}`}
            id={`edit-tooltip-${row.id}`}
          >
            <Archive size={14} />
          </Button.Ripple>
          <UncontrolledTooltip placement='top' target={`edit-tooltip-${row.id}`}>
            {t('app.tooltips.edit')}
          </UncontrolledTooltip>
        </div>
      )
    }
  ]

  const handlePagination = page => fetchData(page.selected, size, searchValue)

  const handlePerPage = e => {
    const newSize = parseInt(e.currentTarget.value)
    setSize(newSize)
    fetchData(0, newSize, searchValue)
  }

  const CustomPagination = () => (
    <div className='d-flex justify-content-between align-items-center mx-1 my-2'>
      <span className='text-muted ms-50'>
        {totalElements} {t('products.paginated.total_records')}
      </span>
      <ReactPaginate
        previousLabel={''}
        nextLabel={''}
        pageCount={Math.ceil(totalElements / size) || 1}
        activeClassName='active'
        forcePage={currentPage}
        onPageChange={handlePagination}
        pageClassName='page-item'
        nextLinkClassName='page-link'
        nextClassName='page-item next'
        previousClassName='page-item prev'
        previousLinkClassName='page-link'
        pageLinkClassName='page-link'
        containerClassName='pagination react-paginate mb-0 pe-1'
      />
    </div>
  )

  const subHeaderComponent = (
    <div className='invoice-list-table-header w-100 me-1 ms-50 mt-2 mb-75'>
      <Row>
        <Col xl='6' className='d-flex align-items-center p-0'>
          <div className='d-flex align-items-center w-100'>
            <label htmlFor='rows-per-page'>{t('app.tables.show')}</label>
            <Input
              className='mx-50'
              type='select'
              id='rows-per-page'
              value={size}
              onChange={handlePerPage}
              style={{ width: '5rem' }}
            >
              <option value='10'>10</option>
              <option value='25'>25</option>
              <option value='50'>50</option>
            </Input>
            <label htmlFor='rows-per-page'>{t('app.tables.entries')}</label>
          </div>
        </Col>
        <Col xl='6' className='d-flex align-items-sm-center justify-content-xl-end justify-content-start flex-xl-nowrap flex-wrap pe-xl-1 p-0 mt-xl-0 mt-1'>
          <div className='d-flex align-items-center mb-sm-0 mb-1 me-1'>
            <Label className='mb-0 me-1' for='search-sales'>
              {t('app.tables.search')}
            </Label>
            <div style={{ position: 'relative' }}>
              <Input
                id='search-sales'
                className='dataTable-filter'
                type='text'
                bsSize='sm'
                value={searchValue}
                onChange={handleFilter}
                style={searchValue ? { paddingRight: '1.5rem' } : {}}
              />
              {searchValue && (
                <X
                  size={14}
                  style={{ position: 'absolute', right: '0.4rem', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#6e6b7b' }}
                  onClick={clearSearch}
                />
              )}
            </div>
          </div>
          <div className='d-flex align-items-center table-header-actions'>
            <Button className='add-new-user' color='primary' onClick={() => navigate('/create-cart')}>
              {t('invoices.form.add')}
            </Button>
          </div>
        </Col>
      </Row>
    </div>
  )

  return (
    <Fragment>
      <Card className='overflow-hidden'>
        <div className='react-dataTable'>
          <DataTable
            noHeader
            pagination
            paginationServer
            subHeader
            responsive
            columns={columns}
            data={data}
            sortIcon={<ChevronDown size={10} />}
            className='react-dataTable'
            paginationComponent={CustomPagination}
            subHeaderComponent={subHeaderComponent}
            noDataComponent={<div className='p-2 text-muted'>{t('app.tables.no_data')}</div>}
          />
        </div>
      </Card>
    </Fragment>
  )
}

export default SalesPaginated
