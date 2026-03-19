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
    dispatch(fetchPaginatedMouvements({ type: 'SALE', page: currentPage, perPage }))
  }, [dispatch, currentPage, perPage])

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page)
    dispatch(fetchPaginatedMouvements({ type: 'SALE', page, perPage }))
  }

  // Handle rows per page change
  const handlePerRowsChange = (newPerPage, page) => {
    setPerPage(newPerPage)
    setCurrentPage(page)
    dispatch(fetchPaginatedMouvements({ type: 'SALE', page, perPage: newPerPage }))
  }

  // Columns for DataTable
  const columns = [
    {
      name: t('ID'),
      selector: 'id',
      sortable: true,
    },
    {
      name: t('Date'),
      selector: 'date',
      minWidth: '150px',
      sortable: true,
    },
    {
      name: t('Price'),
      selector: 'price',
      sortable: true
    },
    {
      name: t('Total Amount'),
      selector: 'totalAmount',
      sortable: true,
      selector: row => row.price * row.quantity
    },
    {
      name: t('Quantity'),
      sortable: true,
      selector: row => row.quantity
    },
    {
      name: t('Actions'),
      cell: (row) => (
        <div className="d-flex align-items-center">
          <Link to={`/mouvements/${row.id}`} id={`view-${row.id}`}>
            <Eye className="cursor-pointer" size={18} />
          </Link>
          <UncontrolledTooltip placement="top" target={`view-${row.id}`}>
            {t('Voir les détails')}
          </UncontrolledTooltip>
        </div>
      ),
    },
  ]

  return (
    <div className="app-invoice-list">
      <Card>
        <DataTable
          columns={columns}
          data={filteredSales}
          pagination
          paginationServer
          paginationTotalRows={totalSales}
          paginationDefaultPage={currentPage}
          paginationPerPage={perPage}
          onChangePage={handlePageChange}
          onChangeRowsPerPage={handlePerRowsChange}
          sortServer
          // ...other DataTable props
        />
      </Card>
    </div>
  )
}

export default ProductSales
