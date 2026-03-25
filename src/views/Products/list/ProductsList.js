// ** React Imports
import { useState, useEffect, Fragment } from 'react'
import { Link } from 'react-router-dom'

// ** Store & Actions
import { getAllData, getPaginatedData, setElementToEdit } from '../store/products'
import { useSelector, useDispatch } from 'react-redux'

// ** Third Party Components
import { ChevronDown, FileText, Archive } from 'react-feather'
import { useTranslation } from 'react-i18next'
import DataTable from 'react-data-table-component'

// ** Reactstrap Imports
import { Card, Row, Col,  Input, Button, UncontrolledTooltip } from 'reactstrap'

// ** Custom components imports
import { AddProduct } from '../Modal/AddProduct'
import { EditProduct } from '../Modal/EditProduct'
import CustomHeader from './components/CustomHeader'
import CustomPagination from './components/CustomPagination'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

const ProductsList = () => {
   
  // Modals
  const [show, setShow] = useState(false)
  const [edit, setEdit] = useState(false)

  // Table
  const [sort, setSort] = useState('desc')
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortColumn, setSortColumn] = useState('id')
  const [rowsPerPage, setRowsPerPage] = useState(10)

  // ** Store Vars
  const dispatch = useDispatch()
  const store = useSelector(state => state.products)

  const { t } = useTranslation()

  const columns = [
    {
      name: t('products.table.id'),
      sortable: true,
      sortField: 'id',
      width: '10%',
      selector: row => row.id
    },
    {
      name: t('products.table.name'),
      width: '30%',
      sortField: 'name',
      sortable: true,
      selector: row => row.name
    },
    {
      name: t('products.table.date'),
      width: '15%',
      sortField: 'date',
      sortable: true,
      selector: row => row.date
    },
    {
      name: t('products.table.price'),
      width: '15%',
      sortField: 'price',
      sortable: true,
      cell: row => row.price
    },
    {
      name: t('products.table.quantity'),
      width: '15%',
      sortField: 'quantity',
      sortable: true,
      selector: row => row.quantity
    },
    
    {
      name: '',
      minWidth: '15%',
      cell: row => (
        <div className='column-action'>
          <Button.Ripple className='btn-icon' color='flat-secondary'
            tag={Link}
            to={`/products/view/${row.id}`}
            id={`pw-tooltip-${row.id}`}
          >
            <FileText size={14} />
          </Button.Ripple>
          <UncontrolledTooltip placement='top' target={`pw-tooltip-${row.id}`}>
           {t('app.tooltips.view')}
          </UncontrolledTooltip>

          <Button.Ripple className='btn-icon' color='flat-secondary' onClick={() => editProduct(row.id)}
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

  // ** Get data on mount
  useEffect(() => {
    dispatch(
      getAllData()
    )    
  }, [dispatch])

  // ** Table data to render
  const dataToRender = () => {
    const filters = {
      q: searchTerm
    }
    const isFiltered = Object.keys(filters).some(function (k) {
      return filters[k].length > 0
    })
    if (store.filteredProducts.length > 0) {
      return store.filteredProducts
    } else if (store.filteredProducts.length === 0 && isFiltered) {
      return []
    } else {
      return store.filteredProducts.slice(0, rowsPerPage)
    }
  }

  const handlePagination = page => {
    dispatch(      
      getPaginatedData({
        sort: sort,
        sortColumn: sortColumn,
        q: searchTerm,
        page: page.selected + 1,
        perPage: rowsPerPage
      })      
    )
    setCurrentPage(page.selected + 1)
  }

  const handlePerPage = e => {
    const value = parseInt(e.currentTarget.value)
    dispatch(      
      getPaginatedData({
        sort,
        sortColumn,
        q: searchTerm,
        page: currentPage,
        perPage: value
      })      
    )
    setRowsPerPage(value)
  }

  const handleFilter = val => {    
    setSearchTerm(val)
    setCurrentPage(1) // Reset to first page when filtering
    dispatch(      
      getPaginatedData({
        sort,
        sortColumn,
        q: val,
        page: 1, // Always go to first page on filter
        perPage: rowsPerPage
      })      
    )
  }

  const editProduct = id => {    
    dispatch(      
      setElementToEdit(id)  
    )  
    setEdit(true)  
  }

  const handleSort = (column, sortDirection) => {
    setSort(sortDirection)
    setSortColumn(column.sortField)
    dispatch(
      getPaginatedData({
        sort: sortDirection,
        sortColumn: column.sortField,
        q: searchTerm,
        page: currentPage,
        perPage: rowsPerPage
      })
    )
  }

  return (
    <Fragment>
      <Card className='overflow-hidden'>
        <div className='react-dataTable'>
          <DataTable
            noHeader
            pagination
            sortServer
            paginationServer
            subHeader={true}
            columns={columns}
            onSort={handleSort}
            data={dataToRender()}
            defaultSortFieldId={1}
            defaultSortAsc={false}
            paginationComponent={() => (
              <CustomPagination
                total={store.total}
                rowsPerPage={rowsPerPage}
                currentPage={currentPage}
                handlePagination={handlePagination}
              />
            )}
            sortIcon={<ChevronDown size={10} />}
            subHeaderComponent={
              <CustomHeader
                searchTerm={searchTerm}
                rowsPerPage={rowsPerPage}
                handleFilter={handleFilter}
                handlePerPage={handlePerPage}
                toggleModal={() => setShow(true)}
                t={t}
              />
            }
          />
        </div>
      </Card>
      <AddProduct products={store.products} show={show} setShow={setShow}/>
      <EditProduct products={store.products} show={edit} setShow={setEdit}/>
    </Fragment>
  )
}

export default ProductsList
