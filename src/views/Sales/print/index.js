// ** React Imports
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

// ** Store & Actions
import { find } from "../store"
import { useSelector, useDispatch } from "react-redux"

// ** Axios
import axios from "axios"
import BASE_URL from "@configs/apiConfig"

// ** Reactstrap Imports
import { Row, Col, Table } from "reactstrap"

// ** i18n
import { useTranslation } from "react-i18next"
import { formatCurrency } from "@utils"

// ** Components
import InvoiceHeader from "../view/InvoiceHeader"

// ** Styles
import "@styles/base/pages/app-invoice-print.scss"

const SalePrint = () => {
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.invoices)

  const [operations, setOperations] = useState([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    dispatch(find(id)).then((action) => {
      const reference = action.payload?.invoice?.reference
      if (reference) {
        axios
          .get(`${BASE_URL}/operations/reference/${reference}`)
          .then((res) => {
            setOperations(res.data ?? [])
            setReady(true)
          })
          .catch(() => {
            setOperations([])
            setReady(true)
          })
      }
      // If find failed (no reference), don't trigger print — page stays blank gracefully
    })
  }, [id])

  // Mirror Reference pattern: trigger print once all data is ready
  useEffect(() => {
    if (ready) setTimeout(() => window.print(), 50)
  }, [ready])

  // Guard: only render when real invoice data has arrived (initial state has no reference)
  const invoice = store.invoice
  if (!invoice?.reference) return null

  const subtotal = operations.reduce(
    (sum, item) => sum + (item.price ?? 0) * (item.quantity ?? 0),
    0
  )
  const discount  = Number(invoice.discount ?? 0)
  const total     = Math.max(0, subtotal - discount)
  const paidAmount = Number(invoice.payedAmount ?? 0)
  const remaining = Math.max(0, total - paidAmount)

  return (
    <div className="invoice-print p-3">
      {/* Header */}
      <div className="d-flex justify-content-between flex-md-row flex-column pb-2">
        <div>
          <InvoiceHeader />
          <p className="mb-25">{t("sales.invoice.address_line1")}</p>
          <p className="mb-25">{t("sales.invoice.address_line2")}</p>
          <p className="mb-0">{t("sales.invoice.phone")}</p>
        </div>
        <div className="mt-md-0 mt-2">
          <h4 className="fw-bold text-end mb-1">
            {t("sales.invoice.title")}{" "}
            <span className="invoice-number"># {invoice.reference}</span>
          </h4>
          <div className="invoice-date-wrapper mb-50">
            <span className="invoice-date-title">
              {t("sales.invoice.date")} :
            </span>
            <span className="fw-bold"> {invoice.date}</span>
          </div>
          <div className="invoice-date-wrapper">
            <span className="invoice-date-title">
              {t("sales.invoice.invoice_to")} :
            </span>
            <span className="fw-bold"> {invoice.client?.name}</span>
          </div>
        </div>
      </div>

      <hr className="my-2" />

      {/* Items Table */}
      <Table responsive>
        <thead>
          <tr>
            <th className="py-1">{t("sales.invoice.table.product")}</th>
            <th className="py-1">{t("sales.invoice.table.price")}</th>
            <th className="py-1">{t("sales.invoice.table.quantity")}</th>
            <th className="py-1">{t("sales.invoice.table.total")}</th>
          </tr>
        </thead>
        <tbody>
          {operations.map((item, i) => (
            <tr key={i}>
              <td className="py-1">
                <p className="fw-semibold mb-25">
                  {item.product?.name ?? `Product #${item.productId ?? i + 1}`}
                </p>
              </td>
              <td className="py-1">
                <strong>{formatCurrency(item.price, i18n.language)}</strong>
              </td>
              <td className="py-1">
                <strong>{item.quantity}</strong>
              </td>
              <td className="py-1">
                <strong>{formatCurrency((item.price ?? 0) * (item.quantity ?? 0), i18n.language)}</strong>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Totals — salesperson and note intentionally excluded */}
      <Row className="invoice-sales-total-wrapper mt-3">
        <Col className="d-flex justify-content-end" md="12">
          <div className="invoice-total-wrapper">
            <div className="invoice-total-item">
              <p className="invoice-total-title">
                {t("sales.invoice.subtotal")}:
              </p>
              <p className="invoice-total-amount">
                {formatCurrency(subtotal, i18n.language)}
              </p>
            </div>
            <div className="invoice-total-item">
              <p className="invoice-total-title">
                {t("sales.invoice.discount")}:
              </p>
              <p className="invoice-total-amount">
                {formatCurrency(discount, i18n.language)}
              </p>
            </div>
            <hr className="my-50" />
            <div className="invoice-total-item">
              <p className="invoice-total-title">{t("sales.invoice.total")}:</p>
              <p className="invoice-total-amount">{formatCurrency(total, i18n.language)}</p>
            </div>
            <div className="invoice-total-item">
              <p className="invoice-total-title">
                {t("sales.invoice.paid_amount")}:
              </p>
              <p className="invoice-total-amount">
                {formatCurrency(paidAmount, i18n.language)}
              </p>
            </div>
            <hr className="my-50" />
            <div className="invoice-total-item">
              <p className="invoice-total-title fw-bolder">
                {t("sales.invoice.remaining")}:
              </p>
              <p className="invoice-total-amount fw-bolder">
                {formatCurrency(remaining, i18n.language)}
              </p>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default SalePrint
