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
    dispatch(fetchPaginatedMouvements({ type: 'PURCHASE', page: currentPage, perPage, sort: 'desc', sortColumn: 'date' }))
  }, [dispatch, currentPage, perPage])

  const handlePageChange = (page) => {
    setCurrentPage(page)
    dispatch(fetchPaginatedMouvements({ type: 'PURCHASE', page, perPage, sort: 'desc', sortColumn: 'date' }))
  }

  const handlePerRowsChange = (newPerPage, page) => {
    setPerPage(newPerPage)
    setCurrentPage(page)
    dispatch(fetchPaginatedMouvements({ type: 'PURCHASE', page, perPage: newPerPage, sort: 'desc', sortColumn: 'date' }))
  }

  const columns = [
    {
      name: 'ID',
      sortable: true,
      width: '80px',
      selector: row => row.id
    },
    {
      name: t('Date'),
      sortable: true,
      width: '150px',
      selector: row => row.date
    },
    {
      name: t('Price'),
      sortable: true,
      width: '120px',
      selector: row => row.price
    },
    {
      name: t('Total Amount'),
      sortable: true,
      width: '150px',
      selector: row => row.price * row.quantity
    },
    {
      name: t('Quantity'),
      sortable: true,
      width: '120px',
      selector: row => row.quantity
    },
    {
      name: t('Actions'),
      cell: (row) => (
        <div className='d-flex align-items-center'>
          <Link to={`/mouvements/${row.id}`} id={`view-purchase-${row.id}`}>
            <Eye className='cursor-pointer' size={18} />
          </Link>
          <UncontrolledTooltip target={`view-purchase-${row.id}`}>
            {t('View Details')}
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
          data={filteredPurchases}
          className='react-dataTable'
          pagination
          paginationServer
          paginationTotalRows={totalPurchases}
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

export default ProductPurchases
