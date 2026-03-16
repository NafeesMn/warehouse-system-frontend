interface StatusBannerProps {
  tone: 'error' | 'success' | 'info'
  message: string | null
}

export function StatusBanner({ tone, message }: StatusBannerProps) {
  if (!message) {
    return null
  }

  return <div className={`status-banner ${tone}`}>{message}</div>
}