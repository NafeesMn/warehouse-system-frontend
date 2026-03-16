import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { StatusBanner } from '../../components/common/StatusBanner'
import { DataTable } from '../../components/tables/DataTable'
import { getUsers, resetUserPassword, updateUserStatus } from '../../services/api/warehouseApi'
import type { PagedResponse, UserListItem } from '../../services/api/types'
import { formatDateTime } from '../../utils/format'

const emptyUsers: PagedResponse<UserListItem> = {
  items: [],
  page: 0,
  size: 10,
  totalElements: 0,
  totalPages: 0,
  first: true,
  last: true,
}

export function UsersPage() {
  const [roleName, setRoleName] = useState('')
  const [isActive, setIsActive] = useState('')
  const [page, setPage] = useState(0)
  const [result, setResult] = useState<PagedResponse<UserListItem>>(emptyUsers)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  async function loadUsers() {
    setErrorMessage(null)
    const params = new URLSearchParams({
      page: page.toString(),
      size: '10',
      sortBy: 'updatedAt',
      sortDirection: 'desc',
    })

    if (roleName) {
      params.set('roleName', roleName)
    }
    if (isActive) {
      params.set('isActive', isActive)
    }

    try {
      setResult(await getUsers(`?${params.toString()}`))
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load users.')
    }
  }

  useEffect(() => {
    void loadUsers()
  }, [isActive, page, roleName])

  async function handleToggleStatus(user: UserListItem) {
    setErrorMessage(null)
    setSuccessMessage(null)
    try {
      await updateUserStatus(user.userId, !user.isActive)
      setSuccessMessage(`User ${user.isActive ? 'deactivated' : 'activated'} successfully.`)
      await loadUsers()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to update user status.')
    }
  }

  async function handleResetPassword(userId: number) {
    const nextPassword = window.prompt('Enter a new password (minimum 8 characters).')
    if (!nextPassword) {
      return
    }

    setErrorMessage(null)
    setSuccessMessage(null)
    try {
      await resetUserPassword(userId, nextPassword)
      setSuccessMessage('Password reset successfully.')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to reset password.')
    }
  }

  return (
    <section className="page-stack">
      <div className="section-heading split">
        <div>
          <span className="eyebrow">Access control</span>
          <h2>Users</h2>
          <p>Manage warehouse accounts, their roles, and whether each user can still authenticate.</p>
        </div>
        <Link className="primary-button" to="/users/new">New user</Link>
      </div>
      <StatusBanner message={errorMessage} tone="error" />
      <StatusBanner message={successMessage} tone="success" />
      <section className="panel-card filter-bar">
        <label>
          <span>Role</span>
          <select onChange={(event) => { setPage(0); setRoleName(event.target.value) }} value={roleName}>
            <option value="">All roles</option>
            <option value="MANAGER">Manager</option>
            <option value="OPERATOR">Operator</option>
          </select>
        </label>
        <label>
          <span>Status</span>
          <select onChange={(event) => { setPage(0); setIsActive(event.target.value) }} value={isActive}>
            <option value="">All statuses</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
        </label>
      </section>
      <DataTable
        columns={[
          { header: 'Name', render: (row) => row.fullName },
          { header: 'Email', render: (row) => row.email },
          { header: 'Role', render: (row) => row.roleName },
          { header: 'Status', render: (row) => (row.isActive ? 'Active' : 'Inactive') },
          { header: 'Updated', render: (row) => formatDateTime(row.updatedAt) },
          {
            header: 'Actions',
            render: (row) => (
              <div className="inline-actions">
                <Link className="inline-link" to={`/users/${row.userId}/edit`}>Edit</Link>
                <button className="ghost-button" onClick={() => handleToggleStatus(row)} type="button">
                  {row.isActive ? 'Deactivate' : 'Activate'}
                </button>
                <button className="ghost-button" onClick={() => handleResetPassword(row.userId)} type="button">
                  Reset password
                </button>
              </div>
            ),
          },
        ]}
        emptyMessage="No users matched the current filters."
        rows={result.items}
      />
      <div className="pagination-row">
        <button className="secondary-button" disabled={result.first} onClick={() => setPage((currentPage) => Math.max(currentPage - 1, 0))} type="button">Previous</button>
        <span>Page {result.page + 1} of {Math.max(result.totalPages, 1)}</span>
        <button className="secondary-button" disabled={result.last || result.totalPages === 0} onClick={() => setPage((currentPage) => currentPage + 1)} type="button">Next</button>
      </div>
    </section>
  )
}