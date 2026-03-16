import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FormCard } from '../../components/forms/FormCard'
import { StatusBanner } from '../../components/common/StatusBanner'
import { createInbound, getInboundOptions } from '../../services/api/warehouseApi'
import type { InboundFormOptions } from '../../services/api/types'
import { fromDateTimeLocalValue } from '../../utils/format'

const emptyOptions: InboundFormOptions = { products: [], suppliers: [] }

export function CreateInboundPage() {
  const [options, setOptions] = useState<InboundFormOptions>(emptyOptions)
  const [productId, setProductId] = useState('')
  const [supplierId, setSupplierId] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [receivedDate, setReceivedDate] = useState('')
  const [referenceNo, setReferenceNo] = useState('')
  const [remarks, setRemarks] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  useEffect(() => {
    async function loadOptions() {
      try {
        const response = await getInboundOptions()
        setOptions(response)
        setProductId(response.products[0]?.productId.toString() ?? '')
        setSupplierId(response.suppliers[0]?.id.toString() ?? '')
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Failed to load inbound form options.')
      }
    }

    void loadOptions()
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage(null)
    setSuccessMessage(null)

    try {
      const response = await createInbound({
        productId: Number(productId),
        supplierId: Number(supplierId),
        quantity: Number(quantity),
        receivedDate: fromDateTimeLocalValue(receivedDate),
        referenceNo,
        remarks,
      })
      setSuccessMessage(`Inbound transaction saved. Stock after update: ${response.stockAfterUpdate}.`)
      setQuantity('1')
      setReferenceNo('')
      setRemarks('')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to create inbound transaction.')
    }
  }

  return (
    <section className="page-stack">
      <div className="section-heading split">
        <div>
          <span className="eyebrow">Workflow</span>
          <h2>Create inbound</h2>
          <p>Receive stock from a supplier and update the product quantity in the same action.</p>
        </div>
        <Link className="secondary-button" to="/inbounds">Back to inbound list</Link>
      </div>
      <StatusBanner message={errorMessage} tone="error" />
      <StatusBanner message={successMessage} tone="success" />
      <FormCard description="This uses the workflow lookup endpoint so operators can complete the form without broader catalog access." title="Inbound details">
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
            <span>Supplier</span>
            <select onChange={(event) => setSupplierId(event.target.value)} required value={supplierId}>
              {options.suppliers.map((supplier) => (
                <option key={supplier.id} value={supplier.id}>{supplier.label}</option>
              ))}
            </select>
          </label>
          <label><span>Quantity</span><input min="1" onChange={(event) => setQuantity(event.target.value)} required type="number" value={quantity} /></label>
          <label><span>Received date</span><input onChange={(event) => setReceivedDate(event.target.value)} required type="datetime-local" value={receivedDate} /></label>
          <label><span>Reference no</span><input onChange={(event) => setReferenceNo(event.target.value)} value={referenceNo} /></label>
          <label><span>Remarks</span><input onChange={(event) => setRemarks(event.target.value)} value={remarks} /></label>
          <div className="button-row full-width"><button className="primary-button" type="submit">Save inbound</button></div>
        </form>
      </FormCard>
    </section>
  )
}