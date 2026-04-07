// Placeholder for ProductPurchases.js (move from Operations)

// ** React Imports
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
// ** translation
import { useTranslation } from 'react-i18next'
// ** Third Party Components
import DataTable from 'react-data-table-component'
import { Eye } from 'react-feather'
// ** Reactstrap Imports
import { Card, UncontrolledTooltip } from 'reactstrap'
// ** Local Components
import OperationDetailModal from './OperationDetailModal'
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
  const [perPage, setPerPage]         = useState(10)
  const [modalOpen, setModalOpen]     = useState(false)
  const [selectedOp, setSelectedOp]   = useState(null)

  const openDetail  = row => { setSelectedOp(row); setModalOpen(true) }
  const closeDetail = () => setModalOpen(false)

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

  const extractId = ref => ref ? parseInt(ref.replace(/^[A-Za-z]+0*/, ''), 10) : null

  const columns = [
    {
      name: t('products.view.table.id'),
      sortable: true,
      width: '10%',
      selector: row => row.id
    },
    {
      name: t('products.view.operation.reference'),
      width: '20%',
      sortable: true,
      cell: row => {
        const purchaseId = extractId(row.referenceId)
        return purchaseId
          ? <Link to={`/purchases/view/${purchaseId}`}>{row.referenceId}</Link>
          : '—'
      }
    },
    {
      name: t('products.view.table.date'),
      sortable: true,
      width: '18%',
      selector: row => row.date
    },
    {
      name: t('products.view.table.price'),
      sortable: true,
      width: '12%',
      selector: row => row.price
    },
    {
      name: t('products.view.table.quantity'),
      sortable: true,
      width: '12%',
      selector: row => row.quantity
    },
    {
      name: t('products.view.table.total_amount'),
      sortable: true,
      width: '18%',
      selector: row => row.price * row.quantity
    },
    {
      name: t('app.tables.actions'),
      width: '10%',
      cell: (row) => (
        <div className='d-flex align-items-center'>
          <span id={`view-purchase-${row.id}`} onClick={() => openDetail(row)} style={{ cursor: 'pointer' }}>
            <Eye size={18} />
          </span>
          <UncontrolledTooltip placement='top' target={`view-purchase-${row.id}`}>
            {t('products.view.table.view_details')}
          </UncontrolledTooltip>
        </div>
      )
    }
  ]

  return (
    <Card>
      <OperationDetailModal open={modalOpen} toggle={closeDetail} operation={selectedOp} />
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
          paginationComponentOptions={{ rowsPerPageText: t('products.view.table.rows_per_page') }}
          sortServer
        />
      </div>
    </Card>
  )
}

export default ProductPurchases
