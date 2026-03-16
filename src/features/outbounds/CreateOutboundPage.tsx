import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FormCard } from '../../components/forms/FormCard'
import { StatusBanner } from '../../components/common/StatusBanner'
import { createOutbound, getOutboundOptions } from '../../services/api/warehouseApi'
import type { OutboundFormOptions } from '../../services/api/types'
import { fromDateTimeLocalValue } from '../../utils/format'

const emptyOptions: OutboundFormOptions = { products: [], customers: [] }

export function CreateOutboundPage() {
  const [options, setOptions] = useState<OutboundFormOptions>(emptyOptions)
  const [productId, setProductId] = useState('')
  const [customerId, setCustomerId] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [shippedDate, setShippedDate] = useState('')
  const [referenceNo, setReferenceNo] = useState('')
  const [remarks, setRemarks] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  useEffect(() => {
    async function loadOptions() {
      try {
        const response = await getOutboundOptions()
        setOptions(response)
        setProductId(response.products[0]?.productId.toString() ?? '')
        setCustomerId(response.customers[0]?.id.toString() ?? '')
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Failed to load outbound form options.')
      }
    }

    void loadOptions()
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage(null)
    setSuccessMessage(null)

    try {
      await createOutbound({
        productId: Number(productId),
        customerId: Number(customerId),
        quantity: Number(quantity),
        shippedDate: fromDateTimeLocalValue(shippedDate),
        referenceNo,
        remarks,
      })
      setSuccessMessage('Outbound transaction saved successfully.')
      setQuantity('1')
      setReferenceNo('')
      setRemarks('')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to create outbound transaction.')
    }
  }

  return (
    <section className="page-stack">
      <div className="section-heading split">
        <div>
          <span className="eyebrow">Workflow</span>
          <h2>Create outbound</h2>
          <p>Ship stock to a customer. The backend enforces stock sufficiency before confirming the dispatch.</p>
        </div>
        <Link className="secondary-button" to="/outbounds">Back to outbound list</Link>
      </div>
      <StatusBanner message={errorMessage} tone="error" />
      <StatusBanner message={successMessage} tone="success" />
      <FormCard description="Only products returned by the workflow options endpoint are shown here, along with current stock." title="Outbound details">
        <form className="form-grid two-columns" onSubmit={handleSubmit}>
          <label>
            <span>Product</span>
            <select onChange={(event) => setProductId(event.target.value)} required value={productId}>
              {options.products.map((product) => (
                <option key={product.productId} value={product.productId}>{product.sku} Â· {product.name} Â· Stock {product.currentStock}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Customer</span>
            <select onChange={(event) => setCustomerId(event.target.value)} required value={customerId}>
              {options.customers.map((customer) => (
                <option key={customer.id} value={customer.id}>{customer.label}</option>
              ))}
            </select>
          </label>
          <label><span>Quantity</span><input min="1" onChange={(event) => setQuantity(event.target.value)} required type="number" value={quantity} /></label>
          <label><span>Shipped date</span><input onChange={(event) => setShippedDate(event.target.value)} required type="datetime-local" value={shippedDate} /></label>
          <label><span>Reference no</span><input onChange={(event) => setReferenceNo(event.target.value)} value={referenceNo} /></label>
          <label><span>Remarks</span><input onChange={(event) => setRemarks(event.target.value)} value={remarks} /></label>
          <div className="button-row full-width"><button className="primary-button" type="submit">Save outbound</button></div>
        </form>
      </FormCard>
    </section>
  )
}