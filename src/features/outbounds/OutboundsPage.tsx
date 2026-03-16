import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { StatusBanner } from '../../components/common/StatusBanner'
import { DataTable } from '../../components/tables/DataTable'
import { getOutbounds } from '../../services/api/warehouseApi'
import type { OutboundRecord } from '../../services/api/types'
import { formatDateTime } from '../../utils/format'

export function OutboundsPage() {
  const [rows, setRows] = useState<OutboundRecord[]>([])
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    async function loadOutbounds() {
      try {
        setRows(await getOutbounds())
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Failed to load outbound records.')
      }
    }

    void loadOutbounds()
  }, [])

  return (
    <section className="page-stack">
      <div className="section-heading split">
        <div>
          <span className="eyebrow">Workflow</span>
          <h2>Outbound transactions</h2>
          <p>Ship stock to customers and let the backend reject dispatches when inventory is insufficient.</p>
        </div>
        <Link className="primary-button" to="/outbounds/new">New outbound</Link>
      </div>
      <StatusBanner message={errorMessage} tone="error" />
      <DataTable
        columns={[
          { header: 'Shipped', render: (row) => formatDateTime(row.shippedDate) },
          { header: 'Product', render: (row) => row.productName },
          { header: 'Customer', render: (row) => row.customerName },
          { header: 'Quantity', render: (row) => row.quantity },
          { header: 'Reference', render: (row) => row.referenceNo ?? '—' },
          { header: 'Created by', render: (row) => row.createdByName },
        ]}
        emptyMessage="No outbound records are available yet."
        rows={rows}
      />
    </section>
  )
}