import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { StatusBanner } from '../../components/common/StatusBanner'
import { DataTable } from '../../components/tables/DataTable'
import { getProducts, searchProducts } from '../../services/api/warehouseApi'
import type { PagedResponse, ProductListItem } from '../../services/api/types'
import { formatCurrency, formatDateTime } from '../../utils/format'

const emptyProducts: PagedResponse<ProductListItem> = {
  items: [],
  page: 0,
  size: 10,
  totalElements: 0,
  totalPages: 0,
  first: true,
  last: true,
}

export function ProductsPage() {
  const [keyword, setKeyword] = useState('')
  const [tag, setTag] = useState('')
  const [page, setPage] = useState(0)
  const [result, setResult] = useState<PagedResponse<ProductListItem>>(emptyProducts)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    async function loadProducts() {
      setErrorMessage(null)
      const baseQuery = `?page=${page}&size=10&sortBy=updatedAt&sortDirection=desc`

      try {
        const hasFilters = keyword.trim() || tag.trim()
        const response = hasFilters
          ? await searchProducts(`${baseQuery}&keyword=${encodeURIComponent(keyword)}&tag=${encodeURIComponent(tag)}`)
          : await getProducts(baseQuery)
        setResult(response)
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Failed to load products.')
      }
    }

    void loadProducts()
  }, [keyword, page, tag])

  return (
    <section className="page-stack">
      <div className="section-heading split">
        <div>
          <span className="eyebrow">Inventory</span>
          <h2>Products</h2>
          <p>Create, search, edit, and review stock values before workflow transactions take over stock movement.</p>
        </div>
        <div className="button-row">
          <Link className="secondary-button" to="/products/import">Import CSV</Link>
          <Link className="primary-button" to="/products/new">New product</Link>
        </div>
      </div>
      <StatusBanner message={errorMessage} tone="error" />
      <section className="panel-card filter-bar">
        <label>
          <span>Keyword</span>
          <input onChange={(event) => { setPage(0); setKeyword(event.target.value) }} placeholder="Search SKU, name, description" value={keyword} />
        </label>
        <label>
          <span>Tag</span>
          <input onChange={(event) => { setPage(0); setTag(event.target.value) }} placeholder="Filter by tag" value={tag} />
        </label>
      </section>
      <DataTable
        columns={[
          { header: 'SKU', render: (row) => row.sku },
          { header: 'Name', render: (row) => row.name },
          { header: 'Tags', render: (row) => row.tags ?? '—' },
          { header: 'Price', render: (row) => formatCurrency(row.unitPrice) },
          { header: 'Stock', render: (row) => row.currentStock },
          { header: 'Updated', render: (row) => formatDateTime(row.updatedAt) },
          {
            header: 'Actions',
            render: (row) => <Link className="inline-link" to={`/products/${row.productId}/edit`}>Edit</Link>,
          },
        ]}
        emptyMessage="No products matched the current filters."
        rows={result.items}
      />
      <div className="pagination-row">
        <button className="secondary-button" disabled={result.first} onClick={() => setPage((currentPage) => Math.max(currentPage - 1, 0))} type="button">
          Previous
        </button>
        <span>Page {result.page + 1} of {Math.max(result.totalPages, 1)}</span>
        <button className="secondary-button" disabled={result.last || result.totalPages === 0} onClick={() => setPage((currentPage) => currentPage + 1)} type="button">
          Next
        </button>
      </div>
    </section>
  )
}