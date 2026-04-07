// ** React Imports
import { useState, useEffect } from 'react'
// ** Translation
import { useTranslation } from 'react-i18next'
// ** Third Party Components
import DataTable from 'react-data-table-component'
import { Eye } from 'react-feather'
// ** Reactstrap Imports
import { Card, Badge, UncontrolledTooltip } from 'reactstrap'
// ** Local Components
import OperationDetailModal from './OperationDetailModal'
// ** Store & Actions
import { useDispatch, useSelector } from 'react-redux'
import { fetchPaginatedMouvements } from '../../store/mouvements/mouvementsThunks'
import { selectFilteredAdjustments, selectTotalAdjustments } from '../../store/mouvements/mouvementsSelectors'
// ** Styles
import '@styles/react/apps/app-invoice.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'

// Map operation type → display label
const TYPE_LABEL = { PURCHASE: 'ADD', SALE: 'REDUCE' }
const TYPE_COLOR = { PURCHASE: 'light-success', SALE: 'light-danger' }

const ProductAdjustments = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const filteredAdjustments = useSelector(selectFilteredAdjustments)
  const totalAdjustments    = useSelector(selectTotalAdjustments)

  const [currentPage, setCurrentPage] = useState(1)
  const [perPage, setPerPage]         = useState(10)
  const [modalOpen, setModalOpen]     = useState(false)
  const [selectedOp, setSelectedOp]   = useState(null)

  const openDetail  = row => { setSelectedOp(row); setModalOpen(true) }
  const closeDetail = () => setModalOpen(false)

  useEffect(() => {
    dispatch(fetchPaginatedMouvements({ type: 'ADJUSTMENT', page: currentPage, perPage, sort: 'desc', sortColumn: 'date' }))
  }, [dispatch, currentPage, perPage])

  const handlePageChange = page => {
    setCurrentPage(page)
    dispatch(fetchPaginatedMouvements({ type: 'ADJUSTMENT', page, perPage, sort: 'desc', sortColumn: 'date' }))
  }

  const handlePerRowsChange = (newPerPage, page) => {
    setPerPage(newPerPage)
    setCurrentPage(page)
    dispatch(fetchPaginatedMouvements({ type: 'ADJUSTMENT', page, perPage: newPerPage, sort: 'desc', sortColumn: 'date' }))
  }

  const columns = [
    {
      name: t('products.view.table.id'),
      sortable: true,
      width: '17%',
      selector: row => row.id
    },
    {
      name: t('products.view.table.date'),
      sortable: true,
      width: '23%',
      selector: row => row.date
    },
    {
      name: t('products.view.table.price'),
      sortable: true,
      width: '15%',
      selector: row => row.price
    },
    {
      name: t('products.view.table.quantity'),
      sortable: true,
      width: '15%',
      selector: row => row.quantity
    },
    {
      name: t('products.view.table.type'),
      sortable: true,
      width: '20%',
      cell: row => {
        const label = TYPE_LABEL[row.type] ?? row.type
        const color = TYPE_COLOR[row.type] ?? 'light-secondary'
        return <Badge color={color} pill>{label}</Badge>
      }
    },
    {
      name: '',
      width: '10%',
      cell: row => (
        <div className='d-flex align-items-center'>
          <span id={`view-adj-${row.id}`} onClick={() => openDetail(row)} style={{ cursor: 'pointer' }}>
            <Eye size={18} />
          </span>
          <UncontrolledTooltip placement='top' target={`view-adj-${row.id}`}>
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
          data={filteredAdjustments}
          className='react-dataTable'
          pagination
          paginationServer
          paginationTotalRows={totalAdjustments}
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

export default ProductAdjustments
