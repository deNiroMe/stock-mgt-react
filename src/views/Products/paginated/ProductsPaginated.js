// ** React Imports
import { useState, useEffect, Fragment } from 'react'
import { Link } from 'react-router-dom'

// ** Redux
import { useDispatch, useSelector } from 'react-redux'
import { setElementToEdit } from '../store/products'

// ** Axios
import axios from 'axios'
import BASE_URL from '@configs/apiConfig'

// ** Third Party Components
import DataTable from 'react-data-table-component'
import ReactPaginate from 'react-paginate'
import { ChevronDown, FileText, Archive, X } from 'react-feather'
import { useTranslation } from 'react-i18next'

// ** Reactstrap Imports
import { Card, Row, Col, Input, Label, Button, UncontrolledTooltip } from 'reactstrap'

// ** Custom Components
import { AddProduct } from '../Modal/AddProduct'
import { EditProduct } from '../Modal/EditProduct'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

const ProductsPaginated = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const store = useSelector(s => s.products)

  // ** States — page is 0-based to match the API
  const [data, setData]               = useState([])
  const [totalElements, setTotalElements] = useState(0)
  const [currentPage, setCurrentPage] = useState(0)
  const [size, setSize]               = useState(10)
  const [searchValue, setSearchValue]  = useState('')
  const [show, setShow]               = useState(false)
  const [edit, setEdit]               = useState(false)

  const editProduct = id => {
    dispatch(setElementToEdit(id))
    setEdit(true)
  }

  const fetchData = (page = 0, pageSize = size, q = searchValue) => {
    if (q.trim()) {
      axios
        .get(`${BASE_URL}/products/search`, { params: { q } })
        .then(res => {
          const results = res.data || []
          setData(results)
          setTotalElements(results.length)
          setCurrentPage(0)
        })
        .catch(() => setData([]))
    } else {
      axios
        .get(`${BASE_URL}/products/paginated`, { params: { page, size: pageSize } })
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

  // ** Columns
  const columns = [
    {
      name: t('products.table.id'),
      sortable: true,
      width: '8%',
      selector: row => row.id
    },
    {
      name: t('products.table.name'),
      sortable: true,
      width: '22%',
      selector: row => row.name
    },
    {
      name: t('products.table.price'),
      sortable: true,
      width: '10%',
      selector: row => row.price
    },
    {
      name: t('products.table.purchasePrice'),
      sortable: true,
      width: '13%',
      selector: row => row.purchasePrice
    },
    {
      name: t('products.table.quantity'),
      sortable: true,
      width: '10%',
      selector: row => row.quantity
    },
    {
      name: t('products.table.date'),
      sortable: true,
      width: '13%',
      selector: row => row.date
    },
    {
      name: t('products.table.suppliers'),
      width: '17%',
      selector: row => (row.suppliers || []).map(s => s.name).join(', ') || '—'
    },
    {
      name: t('products.table.actions'),
      width: '10%',
      cell: row => (
        <div className='column-action'>
          <Button.Ripple
            className='btn-icon'
            color='flat-secondary'
            tag={Link}
            to={`/products/view/${row.id}`}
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
            onClick={() => editProduct(row.id)}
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

  // ** Pagination handler — ReactPaginate is 0-based via page.selected
  const handlePagination = page => {
    fetchData(page.selected, size, searchValue)
  }

  const handlePerPage = e => {
    const newSize = parseInt(e.currentTarget.value)
    setSize(newSize)
    fetchData(0, newSize, searchValue)
  }

  // ** Custom Pagination — total records on the left, pages on the right
  const CustomPagination = () => {
    const count = Math.ceil(totalElements / size) || 1
    return (
      <div className='d-flex justify-content-between align-items-center mx-1 my-2'>
        <span className='text-muted ms-50'>
          {totalElements} {t('products.paginated.total_records')}
        </span>
        <ReactPaginate
          previousLabel={''}
          nextLabel={''}
          pageCount={count}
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
  }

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
        <Col
          xl='6'
          className='d-flex align-items-sm-center justify-content-xl-end justify-content-start flex-xl-nowrap flex-wrap pe-xl-1 p-0 mt-xl-0 mt-1'
        >
          <div className='d-flex align-items-center mb-sm-0 mb-1 me-1'>
            <Label className='mb-0 me-1' for='search-products'>
              {t('app.tables.search')}
            </Label>
            <div style={{ position: 'relative' }}>
              <Input
                id='search-products'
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
            <Button className='add-new-user' color='primary' onClick={() => setShow(true)}>
              {t('products.form.add')}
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
            noDataComponent={
              <div className='p-2 text-muted'>{t('app.tables.no_data')}</div>
            }
          />
        </div>
      </Card>
      <AddProduct products={store.products} show={show} setShow={setShow} />
      <EditProduct products={store.products} show={edit} setShow={setEdit} />
    </Fragment>
  )
}

export default ProductsPaginated
