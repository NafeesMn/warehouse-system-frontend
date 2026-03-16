import { Outlet } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { Sidebar } from '../components/layout/Sidebar'
import { useAuth } from '../hooks/useAuth'

export function AppShell() {
  const { role } = useAuth()

  if (!role) {
    return null
  }

  return (
    <div className="app-frame">
      <Sidebar role={role} />
      <main className="app-main">
        <Header />
        <Outlet />
      </main>
    </div>
  )
}