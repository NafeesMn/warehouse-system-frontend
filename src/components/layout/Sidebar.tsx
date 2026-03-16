import { NavLink } from 'react-router-dom'
import type { RoleName } from '../../services/api/types'

interface SidebarProps {
  role: RoleName
}

interface NavItem {
  to: string
  label: string
  roles: RoleName[]
}

const navItems: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', roles: ['MANAGER'] },
  { to: '/products', label: 'Products', roles: ['MANAGER'] },
  { to: '/products/import', label: 'Import Inventory', roles: ['MANAGER'] },
  { to: '/inbounds', label: 'Inbound', roles: ['MANAGER', 'OPERATOR'] },
  { to: '/outbounds', label: 'Outbound', roles: ['MANAGER', 'OPERATOR'] },
  { to: '/users', label: 'Users', roles: ['MANAGER'] },
  { to: '/profile', label: 'My Profile', roles: ['MANAGER', 'OPERATOR'] },
]

export function Sidebar({ role }: SidebarProps) {
  return (
    <aside className="app-sidebar">
      <div className="brand-block">
        <span className="brand-kicker">Artiselite</span>
        <h1>Warehouse Console</h1>
        <p>Inventory, stock movement, and user access in one local-first app.</p>
      </div>
      <nav className="nav-stack">
        {navItems
          .filter((item) => item.roles.includes(role))
          .map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
      </nav>
    </aside>
  )
}