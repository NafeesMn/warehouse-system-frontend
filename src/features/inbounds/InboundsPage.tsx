import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { StatusBanner } from '../../components/common/StatusBanner'
import { DataTable } from '../../components/tables/DataTable'
import { getInbounds } from '../../services/api/warehouseApi'
import type { InboundListItem, PagedResponse } from '../../services/api/types'
import { formatDateTime } from '../../utils/format'

const emptyInbounds: PagedResponse<InboundListItem> = {
  items: [],
  page: 0,
  size: 10,
  totalElements: 0,
  totalPages: 0,
  first: true,
  last: true,
}

export function InboundsPage() {
  const [page, setPage] = useState(0)
  const [result, setResult] = useState<PagedResponse<InboundListItem>>(emptyInbounds)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    async function loadInbounds() {
      try {
        setResult(await getInbounds(`?page=${page}&size=10&sortDirection=desc`))
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Failed to load inbound records.')
      }
    }

    void loadInbounds()
  }, [page])

  return (
    <section className="page-stack">
      <div className="section-heading split">
        <div>
          <span className="eyebrow">Workflow</span>
          <h2>Inbound transactions</h2>
          <p>Track received goods and verify how each receipt increased product stock.</p>
        </div>
        <Link className="primary-button" to="/inbounds/new">New inbound</Link>
      </div>
      <StatusBanner message={errorMessage} tone="error" />
      <DataTable
        columns={[
          { header: 'Received', render: (row) => formatDateTime(row.receivedDate) },
          { header: 'SKU', render: (row) => row.productSku },
          { header: 'Product', render: (row) => row.productName },
          { header: 'Supplier', render: (row) => row.supplierName },
          { header: 'Quantity', render: (row) => row.quantity },
          { header: 'Reference', render: (row) => row.referenceNo ?? '—' },
        ]}
        emptyMessage="No inbound records are available yet."
        rows={result.items}
      />
      <div className="pagination-row">
        <button className="secondary-button" disabled={result.first} onClick={() => setPage((currentPage) => Math.max(currentPage - 1, 0))} type="button">Previous</button>
        <span>Page {result.page + 1} of {Math.max(result.totalPages, 1)}</span>
        <button className="secondary-button" disabled={result.last || result.totalPages === 0} onClick={() => setPage((currentPage) => currentPage + 1)} type="button">Next</button>
      </div>
    </section>
  )
}