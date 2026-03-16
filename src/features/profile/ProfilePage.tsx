import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'
import { FormCard } from '../../components/forms/FormCard'
import { StatusBanner } from '../../components/common/StatusBanner'
import { changeOwnPassword, getMyProfile } from '../../services/api/warehouseApi'
import type { Profile } from '../../services/api/types'
import { formatDateTime } from '../../utils/format'

export function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  useEffect(() => {
    async function loadProfile() {
      try {
        setProfile(await getMyProfile())
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Failed to load profile.')
      }
    }

    void loadProfile()
  }, [])

  async function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage(null)
    setSuccessMessage(null)

    try {
      await changeOwnPassword(currentPassword, newPassword)
      setCurrentPassword('')
      setNewPassword('')
      setSuccessMessage('Password changed successfully.')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to change password.')
    }
  }

  return (
    <section className="page-stack">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Account</span>
          <h2>My profile</h2>
          <p>Review your role and update your password without leaving the warehouse console.</p>
        </div>
      </div>
      <StatusBanner message={errorMessage} tone="error" />
      <StatusBanner message={successMessage} tone="success" />
      <div className="two-column-grid">
        <FormCard description="Read-only account summary sourced from the backend profile endpoint." title="Profile details">
          <dl className="summary-list">
            <div><dt>Full name</dt><dd>{profile?.fullName ?? '-'}</dd></div>
            <div><dt>Email</dt><dd>{profile?.email ?? '-'}</dd></div>
            <div><dt>Role</dt><dd>{profile?.roleName ?? '-'}</dd></div>
            <div><dt>Status</dt><dd>{profile?.isActive ? 'Active' : 'Inactive'}</dd></div>
            <div><dt>Created</dt><dd>{formatDateTime(profile?.createdAt)}</dd></div>
            <div><dt>Updated</dt><dd>{formatDateTime(profile?.updatedAt)}</dd></div>
          </dl>
        </FormCard>
        <FormCard description="Use at least 8 characters to match the backend validation rule." title="Change password">
          <form className="form-grid" onSubmit={handlePasswordSubmit}>
            <label>
              <span>Current password</span>
              <input onChange={(event) => setCurrentPassword(event.target.value)} required type="password" value={currentPassword} />
            </label>
            <label>
              <span>New password</span>
              <input minLength={8} onChange={(event) => setNewPassword(event.target.value)} required type="password" value={newPassword} />
            </label>
            <button className="primary-button" type="submit">Update password</button>
          </form>
        </FormCard>
      </div>
    </section>
  )
}