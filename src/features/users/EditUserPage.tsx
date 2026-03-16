import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FormCard } from '../../components/forms/FormCard'
import { StatusBanner } from '../../components/common/StatusBanner'
import { getUser, updateUser } from '../../services/api/warehouseApi'

export function EditUserPage() {
  const { userId } = useParams()
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [roleName, setRoleName] = useState<'MANAGER' | 'OPERATOR'>('OPERATOR')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    async function loadUser() {
      if (!userId) {
        return
      }

      try {
        const user = await getUser(userId)
        setFullName(user.fullName)
        setEmail(user.email)
        setRoleName(user.roleName)
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Failed to load user.')
      }
    }

    void loadUser()
  }, [userId])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!userId) {
      return
    }

    setErrorMessage(null)

    try {
      await updateUser(userId, { fullName, email, roleName })
      navigate('/users')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to update user.')
    }
  }

  return (
    <section className="page-stack">
      <div className="section-heading split">
        <div>
          <span className="eyebrow">User administration</span>
          <h2>Edit user</h2>
          <p>Update the basic identity fields and role assignment for this account.</p>
        </div>
        <Link className="secondary-button" to="/users">Back to users</Link>
      </div>
      <StatusBanner message={errorMessage} tone="error" />
      <FormCard description="Status changes and password resets remain available from the users list page." title="User details">
        <form className="form-grid two-columns" onSubmit={handleSubmit}>
          <label><span>Full name</span><input onChange={(event) => setFullName(event.target.value)} required value={fullName} /></label>
          <label><span>Email</span><input onChange={(event) => setEmail(event.target.value)} required type="email" value={email} /></label>
          <label>
            <span>Role</span>
            <select onChange={(event) => setRoleName(event.target.value as 'MANAGER' | 'OPERATOR')} value={roleName}>
              <option value="MANAGER">Manager</option>
              <option value="OPERATOR">Operator</option>
            </select>
          </label>
          <div className="button-row full-width"><button className="primary-button" type="submit">Save changes</button></div>
        </form>
      </FormCard>
    </section>
  )
}