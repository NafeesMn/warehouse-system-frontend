import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { StatusBanner } from '../../components/common/StatusBanner'
import { login as loginRequest } from '../../services/api/warehouseApi'
import { useAuth } from '../../hooks/useAuth'

export function LoginPage() {
  const { isAuthenticated, login, session } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('manager@artiselite.local')
  const [password, setPassword] = useState('Manager@123')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (isAuthenticated && session) {
      navigate(session.role === 'MANAGER' ? '/dashboard' : '/inbounds', { replace: true })
    }
  }, [isAuthenticated, navigate, session])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      const authSession = await loginRequest(email, password)
      login(authSession)
      const redirectTarget = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname
      navigate(redirectTarget ?? (authSession.role === 'MANAGER' ? '/dashboard' : '/inbounds'), { replace: true })
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to sign in.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="login-page">
      <section className="login-panel">
        <div className="brand-block compact">
          <span className="brand-kicker">Artiselite Warehouse Inventory System</span>
          <h1>Sign in to run the warehouse</h1>
          <p>Use the seeded manager or operator credentials to review the main product, inbound, outbound, and user workflows.</p>
        </div>
        <StatusBanner message={errorMessage} tone="error" />
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            <span>Email</span>
            <input onChange={(event) => setEmail(event.target.value)} required type="email" value={email} />
          </label>
          <label>
            <span>Password</span>
            <input onChange={(event) => setPassword(event.target.value)} required type="password" value={password} />
          </label>
          <button className="primary-button" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </section>
    </div>
  )
}