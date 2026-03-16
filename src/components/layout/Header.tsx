import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export function Header() {
  const { session, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="app-header">
      <div>
        <span className="eyebrow">Warehouse workflow</span>
        <h2>{session?.fullName ?? 'Warehouse user'}</h2>
      </div>
      <div className="header-actions">
        <div className="pill-chip">{session?.role}</div>
        <button className="secondary-button" onClick={handleLogout} type="button">
          Sign out
        </button>
      </div>
    </header>
  )
}