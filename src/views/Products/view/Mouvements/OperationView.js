// ** React Imports
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
// ** Reactstrap Imports
import { Card, CardBody, CardHeader, CardTitle, Row, Col, Badge, Button, Spinner } from 'reactstrap'
// ** translation
import { useTranslation } from 'react-i18next'
// ** Axios
import axios from 'axios'
import API_BASE from '@configs/apiConfig'

const BASE_URL = `${API_BASE}/operations`

const OperationView = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()

  const [operation, setOperation] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    axios.get(`${BASE_URL}/${id}`)
      .then(res => {
        setOperation(res.data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return (
      <div className='d-flex justify-content-center align-items-center' style={{ minHeight: '300px' }}>
        <Spinner color='primary' />
      </div>
    )
  }

  if (error || !operation) {
    return (
      <Card>
        <CardBody>
          <p className='text-danger'>{error || t('app.error.notFound')}</p>
          <Button color='primary' onClick={() => navigate(-1)}>{t('app.buttons.back')}</Button>
        </CardBody>
      </Card>
    )
  }

  const isSale = operation.type === 'SALE'
  const totalAmount = (operation.price ?? 0) * (operation.quantity ?? 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle tag='h4'>
          <Badge color={isSale ? 'light-success' : 'light-primary'} className='me-1'>
            {operation.type}
          </Badge>
          {t('Operation')} #{operation.id}
        </CardTitle>
      </CardHeader>
      <CardBody>
        <Row>
          <Col md={6}>
            <ul className='list-unstyled'>
              <li className='mb-75'>
                <span className='fw-bolder me-25'>{t('ID')}:</span>
                <span>{operation.id}</span>
              </li>
              <li className='mb-75'>
                <span className='fw-bolder me-25'>{t('Date')}:</span>
                <span>{operation.date}</span>
              </li>
              <li className='mb-75'>
                <span className='fw-bolder me-25'>{t('Price')}:</span>
                <span>{operation.price}</span>
              </li>
              <li className='mb-75'>
                <span className='fw-bolder me-25'>{t('Quantity')}:</span>
                <span>{operation.quantity}</span>
              </li>
              <li className='mb-75'>
                <span className='fw-bolder me-25'>{t('Total Amount')}:</span>
                <span>{totalAmount}</span>
              </li>
              {operation.productId && (
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>{t('Product')}:</span>
                  <Button color='link' className='p-0' onClick={() => navigate(`/products/view/${operation.productId}`)}>
                    #{operation.productId}
                  </Button>
                </li>
              )}
            </ul>
          </Col>
        </Row>
        <div className='d-flex mt-2'>
          <Button color='secondary' outline onClick={() => navigate(-1)}>
            {t('app.buttons.back') || 'Back'}
          </Button>
        </div>
      </CardBody>
    </Card>
  )
}

export default OperationView
