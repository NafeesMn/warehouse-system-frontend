import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FormCard } from '../../components/forms/FormCard'
import { StatusBanner } from '../../components/common/StatusBanner'
import { createProduct, getProduct, updateProduct } from '../../services/api/warehouseApi'

export function ProductFormPage() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const isEditMode = Boolean(productId)
  const [sku, setSku] = useState('')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [unitPrice, setUnitPrice] = useState('')
  const [currentStock, setCurrentStock] = useState('0')
  const [reorderLevel, setReorderLevel] = useState('0')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    async function loadProduct() {
      if (!productId) {
        return
      }

      try {
        const product = await getProduct(productId)
        setSku(product.sku)
        setName(product.name)
        setDescription(product.description ?? '')
        setTags(product.tags ?? '')
        setUnitPrice(product.unitPrice?.toString() ?? '')
        setCurrentStock(product.currentStock.toString())
        setReorderLevel(product.reorderLevel.toString())
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Failed to load product.')
      }
    }

    void loadProduct()
  }, [productId])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage(null)

    const payload = {
      sku,
      name,
      description,
      tags,
      unitPrice: unitPrice ? Number(unitPrice) : null,
      currentStock: Number(currentStock),
      reorderLevel: Number(reorderLevel),
    }

    try {
      if (productId) {
        await updateProduct(productId, payload)
      } else {
        await createProduct(payload)
      }
      navigate('/products')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save product.')
    }
  }

  return (
    <section className="page-stack">
      <div className="section-heading split">
        <div>
          <span className="eyebrow">Inventory editor</span>
          <h2>{isEditMode ? 'Edit product' : 'Create product'}</h2>
          <p>Use this form to maintain the product catalog and set the opening stock values used by the warehouse flows.</p>
        </div>
        <Link className="secondary-button" to="/products">Back to products</Link>
      </div>
      <StatusBanner message={errorMessage} tone="error" />
      <FormCard description="All fields mirror the backend validation rules and inventory schema." title="Product details">
        <form className="form-grid two-columns" onSubmit={handleSubmit}>
          <label><span>SKU</span><input onChange={(event) => setSku(event.target.value)} required value={sku} /></label>
          <label><span>Name</span><input onChange={(event) => setName(event.target.value)} required value={name} /></label>
          <label className="full-width"><span>Description</span><textarea onChange={(event) => setDescription(event.target.value)} rows={3} value={description} /></label>
          <label className="full-width"><span>Tags</span><input onChange={(event) => setTags(event.target.value)} placeholder="lighting,modern" value={tags} /></label>
          <label><span>Unit price</span><input min="0" onChange={(event) => setUnitPrice(event.target.value)} step="0.01" type="number" value={unitPrice} /></label>
          <label><span>Current stock</span><input min="0" onChange={(event) => setCurrentStock(event.target.value)} required type="number" value={currentStock} /></label>
          <label><span>Reorder level</span><input min="0" onChange={(event) => setReorderLevel(event.target.value)} required type="number" value={reorderLevel} /></label>
          <div className="button-row full-width">
            <button className="primary-button" type="submit">{isEditMode ? 'Save changes' : 'Create product'}</button>
          </div>
        </form>
      </FormCard>
    </section>
  )
}