// SalesList.js - Refactored Sales Table Component
import React, { useState, useEffect, Fragment } from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { getAllData, getPaginatedData } from '../store'
import { ChevronDown, FileText, Archive } from 'react-feather'
import DataTable from 'react-data-table-component'
import { useTranslation } from 'react-i18next'
import { Card, Button, UncontrolledTooltip } from 'reactstrap'
import CustomHeader from './components/CustomHeader'
import CustomPagination from './components/CustomPagination'

import '@styles/react/libs/tables/react-dataTable-component.scss'

const SalesList = () => {
  const [sort, setSort] = useState('desc')
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortColumn, setSortColumn] = useState('reference')
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const dispatch = useDispatch()
  const store = useSelector(state => state.invoices)
  const { t } = useTranslation()

  const columns = [
    {
      name: t('invoices.table.reference'),
      width: '20%',
      sortable: true,
      selector: row => row.reference
    },
    {
      name: t('invoices.table.date'),
      width: '15%',
      sortable: true,
      selector: row => row.date
    },
    {
      name: t('invoices.table.client'),
      width: '20%',
      sortable: true,
      selector: row => row.client.name
    },
    {
      name: t('invoices.table.totalAmount'),
      width: '15%',
      sortable: true,
      selector: row => row.totalAmount
    },
    {
      name: t('invoices.table.payedAmount'),
      width: '15%',
      sortable: true,
      selector: row => row.payedAmount
    },
    {
      name: '',
      minWidth: '15%',
      cell: row => (
        <div className='column-action'>
          <Button.Ripple className='btn-icon' color='flat-secondary'
            tag={Link}
            to={`/sales/view/${row.id}`}
            id={`pw-tooltip-${row.id}`}
          >
            <FileText size={14} />
          </Button.Ripple>
          <UncontrolledTooltip placement='top' target={`pw-tooltip-${row.id}`}>
           {t('app.tooltips.view')}
          </UncontrolledTooltip>

          <Button.Ripple className='btn-icon' color='flat-secondary'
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

  useEffect(() => {
    dispatch(getAllData()).then(() => {
      dispatch(getPaginatedData({
        sort,
        sortColumn,
        q: searchTerm,
        page: currentPage,
        perPage: rowsPerPage
      }))
    })
  }, [dispatch])

  const dataToRender = () => {
    const filters = { q: searchTerm }
    const isFiltered = Object.keys(filters).some(k => filters[k].length > 0)
    if (store.invoices.length === 0 && isFiltered) {
      return []
    } else {
      return store.filteredInvoices.slice(0, rowsPerPage)
    }
  }

  const handlePagination = page => {
    dispatch(getPaginatedData({
      sort,
      sortColumn,
      q: searchTerm,
      page: page.selected + 1,
      perPage: rowsPerPage
    }))
    setCurrentPage(page.selected + 1)
  }

  const handlePerPage = e => {
    const value = parseInt(e.currentTarget.value)
    setCurrentPage(1)
    setRowsPerPage(value)
    dispatch(getPaginatedData({
      sort,
      sortColumn,
      q: searchTerm,
      page: 1,
      perPage: value
    }))
  }

  const handleFilter = val => {
    setSearchTerm(val)
    dispatch(getPaginatedData({
      sort,
      sortColumn,
      q: val,
      page: currentPage,
      perPage: rowsPerPage
    }))
  }

  const handleSort = (column, sortDirection) => {
    setSort(sortDirection)
    setSortColumn(column.sortField)
    dispatch(getPaginatedData({
      sort: sortDirection,
      sortColumn: column.sortField,
      q: searchTerm,
      page: currentPage,
      perPage: rowsPerPage
    }))
  }

  return (
    <Fragment>
      <Card className='overflow-hidden'>
        <div className='react-dataTable'>
          <DataTable
            noHeader
            subHeader
            sortServer
            pagination
            responsive
            paginationServer
            columns={columns}
            data={dataToRender()}
            onSort={handleSort}
            paginationComponent={() => <CustomPagination total={store.total} rowsPerPage={rowsPerPage} currentPage={currentPage} handlePagination={handlePagination} />}
            className='react-dataTable'
            sortIcon={<ChevronDown size={10} />}
            subHeaderComponent={
              <CustomHeader
                searchTerm={searchTerm}
                rowsPerPage={rowsPerPage}
                handleFilter={handleFilter}
                handlePerPage={handlePerPage}
                t={t}
              />
            }
          />
        </div>
      </Card>
    </Fragment>
  )
}

export default SalesList
