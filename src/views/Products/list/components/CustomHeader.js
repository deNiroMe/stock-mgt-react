import React from 'react'
import PropTypes from 'prop-types'
import { Row, Col, Input, Button } from 'reactstrap'

const CustomHeader = ({ toggleModal, handlePerPage, rowsPerPage, handleFilter, searchTerm, t }) => {
  return (
    <div className='invoice-list-table-header w-100 me-1 ms-50 mt-2 mb-75'>
      <Row>
        <Col xl='6' className='d-flex align-items-center p-0'>
          <div className='d-flex align-items-center w-100'>
            <label htmlFor='rows-per-page'>{t('app.tables.show')}</label>
            <Input
              className='mx-50'
              type='select'
              id='rows-per-page'
              value={rowsPerPage}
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
          className='d-flex align-items-sm-center justify-content-xl-end justify-content-start flex-xl-nowrap flex-wrap flex-sm-row flex-column pe-xl-1 p-0 mt-xl-0 mt-1'
        >
          <div className='d-flex align-items-center mb-sm-0 mb-1 me-1'>
            <label className='mb-0' htmlFor='search-invoice'>
             {t('app.tables.search')}
            </label>
            <Input
              id='search-invoice'
              className='ms-50 w-100'
              type='text'
              value={searchTerm}
              onChange={e => handleFilter(e.target.value)}
            />
          </div>
          <div className='d-flex align-items-center table-header-actions'>
            <Button className='add-new-user' color='primary' onClick={toggleModal}>
              {t('products.form.add')}
            </Button>
          </div>
        </Col>
      </Row>
    </div>
  )
}

CustomHeader.propTypes = {
  toggleModal: PropTypes.func.isRequired,
  handlePerPage: PropTypes.func.isRequired,
  rowsPerPage: PropTypes.number.isRequired,
  handleFilter: PropTypes.func.isRequired,
  searchTerm: PropTypes.string.isRequired,
  t: PropTypes.func.isRequired
}

export default CustomHeader
