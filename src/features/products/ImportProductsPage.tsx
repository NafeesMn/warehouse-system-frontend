import type { ChangeEvent } from 'react'
import { useState } from 'react'
import { FormCard } from '../../components/forms/FormCard'
import { StatusBanner } from '../../components/common/StatusBanner'
import { DataTable } from '../../components/tables/DataTable'
import { importProducts } from '../../services/api/warehouseApi'
import type { ProductImportSummary } from '../../services/api/types'

export function ImportProductsPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [summary, setSummary] = useState<ProductImportSummary | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setSelectedFile(event.target.files?.[0] ?? null)
    setSummary(null)
    setErrorMessage(null)
  }

  async function handleUpload() {
    if (!selectedFile) {
      setErrorMessage('Please choose a CSV file first.')
      return
    }

    setIsUploading(true)
    setErrorMessage(null)

    try {
      setSummary(await importProducts(selectedFile))
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Import failed.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <section className="page-stack">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Inventory import</span>
          <h2>Upload product CSV</h2>
          <p>Use the sample file in <code>seed-data/sample-products-import.csv</code> or match the documented column order exactly.</p>
        </div>
      </div>
      <StatusBanner message={errorMessage} tone="error" />
      <FormCard description="Required columns: sku, name, description, tags, unitPrice, currentStock, reorderLevel." title="CSV upload">
        <div className="form-grid">
          <input accept=".csv" onChange={handleFileChange} type="file" />
          <div className="button-row">
            <button className="primary-button" disabled={isUploading} onClick={handleUpload} type="button">
              {isUploading ? 'Uploading...' : 'Upload CSV'}
            </button>
          </div>
        </div>
      </FormCard>
      {summary ? (
        <FormCard description="Row-level errors are listed below when validation fails." title="Import result">
          <div className="metric-grid compact">
            <article className="metric-card"><span>Inserted</span><strong>{summary.insertedCount}</strong></article>
            <article className="metric-card"><span>Updated</span><strong>{summary.updatedCount}</strong></article>
            <article className="metric-card"><span>Failed</span><strong>{summary.failedCount}</strong></article>
          </div>
          <DataTable
            columns={[
              { header: 'Row', render: (row) => row.rowNumber },
              { header: 'SKU', render: (row) => row.sku ?? '-' },
              { header: 'Error', render: (row) => row.error },
            ]}
            emptyMessage="No row errors. The import completed cleanly."
            rows={summary.errors}
          />
        </FormCard>
      ) : null}
    </section>
  )
}