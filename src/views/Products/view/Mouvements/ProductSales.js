// ** React Imports
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
// ** translation
import { useTranslation } from 'react-i18next'
// ** Third Party Components
import ReactPaginate from 'react-paginate'
import DataTable from 'react-data-table-component'
import { ChevronDown, Eye } from 'react-feather'
// ** Reactstrap Imports
import { Card, UncontrolledTooltip } from 'reactstrap'
// ** Store & Actions
import { fetchPaginatedMouvements } from '../../store/mouvements/mouvementsThunks'
import { useDispatch, useSelector } from 'react-redux'
import { selectFilteredSales, selectTotalSales } from '../../store/mouvements/mouvementsSelectors'
// ** Styles
import '@styles/react/apps/app-invoice.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'

const ProductSales = ({ type, active }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const filteredSales = useSelector(selectFilteredSales)
  const totalSales = useSelector(selectTotalSales)
  const [currentPage, setCurrentPage] = useState(1)
  const [perPage, setPerPage] = useState(10)

  // Fetch mouvements data when the component mounts or currentPage/perPage changes
  useEffect(() => {
    dispatch(fetchPaginatedMouvements({ type: 'SALE', page: currentPage, perPage, sort: 'desc', sortColumn: 'date' }))
  }, [dispatch, currentPage, perPage])

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page)
    dispatch(fetchPaginatedMouvements({ type: 'SALE', page, perPage, sort: 'desc', sortColumn: 'date' }))
  }

  // Handle rows per page change
  const handlePerRowsChange = (newPerPage, page) => {
    setPerPage(newPerPage)
    setCurrentPage(page)
    dispatch(fetchPaginatedMouvements({ type: 'SALE', page, perPage: newPerPage, sort: 'desc', sortColumn: 'date' }))
  }

  // Columns for DataTable
  const columns = [
    {
      name: t('products.view.table.id'),
      sortable: true,
      width: '17%',
      selector: row => row.id
    },
    {
      name: t('products.view.table.date'),
      width: '23%',
      sortable: true,
      selector: row => row.date
    },
    {
      name: t('products.view.table.price'),
      width: '15%',
      sortable: true,
      selector: row => row.price
    },
    {
      name: t('products.view.table.quantity'),
      width: '15%',
      sortable: true,
      selector: row => row.quantity
    },
    {
      name: t('products.view.table.total_amount'),
      width: '20%',
      sortable: true,
      selector: row => row.price * row.quantity
    },
    {
      name: '',
      width: '10%',
      cell: (row) => (
        <div className='d-flex align-items-center'>
          <Link to={`/mouvements/${row.id}`} id={`view-sale-${row.id}`}>
            <Eye className='cursor-pointer' size={18} />
          </Link>
          <UncontrolledTooltip placement='top' target={`view-sale-${row.id}`}>
            {t('products.view.table.view_details')}
          </UncontrolledTooltip>
        </div>
      )
    }
  ]

  return (
    <Card>
      <div className='react-dataTable'>
        <DataTable
          columns={columns}
          data={filteredSales}
          className='react-dataTable'
          pagination
          paginationServer
          paginationTotalRows={totalSales}
          paginationDefaultPage={currentPage}
          paginationPerPage={perPage}
          onChangePage={handlePageChange}
          onChangeRowsPerPage={handlePerRowsChange}
          sortServer
        />
      </div>
    </Card>
  )
}

export default ProductSales
