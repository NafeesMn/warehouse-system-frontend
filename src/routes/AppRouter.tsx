import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '../app/AppShell'
import { DashboardPage } from '../features/dashboard/DashboardPage'
import { LoginPage } from '../features/auth/LoginPage'
import { CreateInboundPage } from '../features/inbounds/CreateInboundPage'
import { InboundsPage } from '../features/inbounds/InboundsPage'
import { CreateOutboundPage } from '../features/outbounds/CreateOutboundPage'
import { OutboundsPage } from '../features/outbounds/OutboundsPage'
import { ImportProductsPage } from '../features/products/ImportProductsPage'
import { ProductFormPage } from '../features/products/ProductFormPage'
import { ProductsPage } from '../features/products/ProductsPage'
import { ProfilePage } from '../features/profile/ProfilePage'
import { CreateUserPage } from '../features/users/CreateUserPage'
import { EditUserPage } from '../features/users/EditUserPage'
import { UsersPage } from '../features/users/UsersPage'
import { useAuth } from '../hooks/useAuth'
import { ProtectedRoute } from './ProtectedRoute'
import { RoleRoute } from './RoleRoute'

function HomeRedirect() {
  const { role } = useAuth()
  return <Navigate replace to={role === 'MANAGER' ? '/dashboard' : '/inbounds'} />
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LoginPage />} path="/login" />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppShell />}>
            <Route element={<HomeRedirect />} index />
            <Route element={<RoleRoute allowedRoles={['MANAGER']} />}>
              <Route element={<DashboardPage />} path="/dashboard" />
              <Route element={<ProductsPage />} path="/products" />
              <Route element={<ProductFormPage />} path="/products/new" />
              <Route element={<ProductFormPage />} path="/products/:productId/edit" />
              <Route element={<ImportProductsPage />} path="/products/import" />
              <Route element={<UsersPage />} path="/users" />
              <Route element={<CreateUserPage />} path="/users/new" />
              <Route element={<EditUserPage />} path="/users/:userId/edit" />
            </Route>
            <Route element={<RoleRoute allowedRoles={['MANAGER', 'OPERATOR']} />}>
              <Route element={<InboundsPage />} path="/inbounds" />
              <Route element={<CreateInboundPage />} path="/inbounds/new" />
              <Route element={<OutboundsPage />} path="/outbounds" />
              <Route element={<CreateOutboundPage />} path="/outbounds/new" />
              <Route element={<ProfilePage />} path="/profile" />
            </Route>
          </Route>
        </Route>
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
    </BrowserRouter>
  )
}