import React from 'react'
import PropTypes from 'prop-types'
import ReactPaginate from 'react-paginate'

const CustomPagination = ({ total, rowsPerPage, currentPage, handlePagination }) => {
  const count = Number(Math.ceil(total / rowsPerPage))
  return (
    <ReactPaginate
      previousLabel={''}
      nextLabel={''}
      pageCount={count || 1}
      activeClassName='active'
      forcePage={currentPage !== 0 ? currentPage - 1 : 0}
      onPageChange={page => handlePagination(page)}
      pageClassName={'page-item'}
      nextLinkClassName={'page-link'}
      nextClassName={'page-item next'}
      previousClassName={'page-item prev'}
      previousLinkClassName={'page-link'}
      pageLinkClassName={'page-link'}
      containerClassName={'pagination react-paginate justify-content-end my-2 pe-1'}
    />
  )
}

CustomPagination.propTypes = {
  total: PropTypes.number.isRequired,
  rowsPerPage: PropTypes.number.isRequired,
  currentPage: PropTypes.number.isRequired,
  handlePagination: PropTypes.func.isRequired
}

export default CustomPagination
