import { useEffect, useState } from 'react'
import { StatusBanner } from '../../components/common/StatusBanner'
import { getDashboardSummary } from '../../services/api/warehouseApi'
import type { DashboardSummary } from '../../services/api/types'

const emptySummary: DashboardSummary = {
  totalUsers: 0,
  totalProducts: 0,
  totalSuppliers: 0,
  totalCustomers: 0,
  totalInboundTransactions: 0,
  totalOutboundTransactions: 0,
  lowStockProducts: 0,
}

export function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary>(emptySummary)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadSummary() {
      try {
        setSummary(await getDashboardSummary())
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Failed to load dashboard summary.')
      } finally {
        setIsLoading(false)
      }
    }

    void loadSummary()
  }, [])

  const cards = [
    ['Total products', summary.totalProducts],
    ['Low stock items', summary.lowStockProducts],
    ['Inbound records', summary.totalInboundTransactions],
    ['Outbound records', summary.totalOutboundTransactions],
    ['Suppliers', summary.totalSuppliers],
    ['Users', summary.totalUsers],
  ]

  return (
    <section className="page-stack">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Manager overview</span>
          <h2>Operational snapshot</h2>
          <p>Quick counts to show stock scale, user count, and movement volume at a glance.</p>
        </div>
      </div>
      <StatusBanner message={errorMessage} tone="error" />
      <div className="metric-grid">
        {cards.map(([label, value]) => (
          <article className="metric-card" key={label}>
            <span>{label}</span>
            <strong>{isLoading ? '...' : value}</strong>
          </article>
        ))}
      </div>
    </section>
  )
}