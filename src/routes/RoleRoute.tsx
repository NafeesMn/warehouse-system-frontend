import { Navigate, Outlet } from 'react-router-dom'
import type { RoleName } from '../services/api/types'
import { useAuth } from '../hooks/useAuth'

interface RoleRouteProps {
  allowedRoles: RoleName[]
}

export function RoleRoute({ allowedRoles }: RoleRouteProps) {
  const { role } = useAuth()

  if (!role || !allowedRoles.includes(role)) {
    return <Navigate replace to="/profile" />
  }

  return <Outlet />
}