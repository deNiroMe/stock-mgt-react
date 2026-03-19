// Placeholder for ProductPurchases.js (move from Operations)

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
import { useDispatch, useSelector } from 'react-redux'
import { fetchPaginatedMouvements } from '../../store/mouvements/mouvementsThunks'
import { selectFilteredPurchases, selectTotalPurchases } from '../../store/mouvements/mouvementsSelectors'
// ** Styles
import '@styles/react/apps/app-invoice.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'

const ProductPurchases = ({ active }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const filteredPurchases = useSelector(selectFilteredPurchases)
  const totalPurchases = useSelector(selectTotalPurchases)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [perPage, setPerPage] = useState(10)

  // Component logic
  useEffect(() => {
    dispatch(fetchPaginatedMouvements({ type: 'PURCHASE', page: currentPage, perPage }))
  }, [dispatch, currentPage, perPage])

  const handlePageChange = (page) => {
    setCurrentPage(page)
    dispatch(fetchPaginatedMouvements({ type: 'PURCHASE', page, perPage }))
  }

  const handlePerRowsChange = (newPerPage, page) => {
    setPerPage(newPerPage)
    setCurrentPage(page)
    dispatch(fetchPaginatedMouvements({ type: 'PURCHASE', page, perPage: newPerPage }))
  }

  const columns = [
    {
      name: 'ID',
      selector: 'id',
      sortable: true,
      minWidth: '100px',
    },
    {
      name: t('Date'),
      selector: 'date',
      sortable: true,
      minWidth: '150px',
    },
    {
      name: t('Price'),
      selector: 'price',
      sortable: true,
      minWidth: '200px'
    },
    {
      name: t('Total Amount'),
      selector: 'totalAmount',
      sortable: true,
      minWidth: '150px',
      selector: row => row.price * row.quantity
    },
    {
      name: t('Quantity'),
      selector: 'status',
      sortable: true,
      minWidth: '100px',
      selector: row => row.quantity
    },
    {
      name: t('Actions'),
      cell: (row) => (
        <div className='d-flex align-items-center'>
          <Link to={`/mouvements/${row.id}`} id={`view-${row.id}`}>
            <Eye className='cursor-pointer' size={18} />
          </Link>
          <UncontrolledTooltip target={`view-${row.id}`}>
            {t('View Details')}
          </UncontrolledTooltip>
        </div>
      ),
      minWidth: '100px',
    },
  ]

  return (
    <div className='app-invoice-list'>
      <Card>
        <DataTable
          columns={columns}
          data={filteredPurchases}
          pagination
          paginationServer
          paginationTotalRows={totalPurchases}
          paginationDefaultPage={currentPage}
          paginationPerPage={perPage}
          onChangePage={handlePageChange}
          onChangeRowsPerPage={handlePerRowsChange}
          sortServer
          // ...other props
        />
      </Card>
    </div>
  )
}

export default ProductPurchases
