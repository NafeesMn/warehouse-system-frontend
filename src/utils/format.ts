export function formatDateTime(value: string | null | undefined) {
  if (!value) {
    return '—'
  }

  return new Intl.DateTimeFormat('en-MY', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

export function formatCurrency(value: number | null | undefined) {
  if (value === null || value === undefined) {
    return '—'
  }

  return new Intl.NumberFormat('en-MY', {
    style: 'currency',
    currency: 'MYR',
  }).format(value)
}

export function toDateTimeLocalValue(value?: string) {
  if (!value) {
    return ''
  }

  return value.slice(0, 16)
}

export function fromDateTimeLocalValue(value: string) {
  return value ? `${value}:00` : ''
}