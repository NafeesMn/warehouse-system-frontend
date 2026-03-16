import type { FormEvent } from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FormCard } from '../../components/forms/FormCard'
import { StatusBanner } from '../../components/common/StatusBanner'
import { createUser } from '../../services/api/warehouseApi'

export function CreateUserPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [roleName, setRoleName] = useState<'MANAGER' | 'OPERATOR'>('OPERATOR')
  const [isActive, setIsActive] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage(null)

    try {
      await createUser({ fullName, email, password, roleName, isActive })
      navigate('/users')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to create user.')
    }
  }

  return (
    <section className="page-stack">
      <div className="section-heading split">
        <div>
          <span className="eyebrow">User administration</span>
          <h2>Create user</h2>
          <p>Managers can create both operator and manager accounts from this page.</p>
        </div>
        <Link className="secondary-button" to="/users">Back to users</Link>
      </div>
      <StatusBanner message={errorMessage} tone="error" />
      <FormCard description="Passwords must be at least 8 characters to match backend validation." title="Account details">
        <form className="form-grid two-columns" onSubmit={handleSubmit}>
          <label><span>Full name</span><input onChange={(event) => setFullName(event.target.value)} required value={fullName} /></label>
          <label><span>Email</span><input onChange={(event) => setEmail(event.target.value)} required type="email" value={email} /></label>
          <label><span>Password</span><input minLength={8} onChange={(event) => setPassword(event.target.value)} required type="password" value={password} /></label>
          <label>
            <span>Role</span>
            <select onChange={(event) => setRoleName(event.target.value as 'MANAGER' | 'OPERATOR')} value={roleName}>
              <option value="MANAGER">Manager</option>
              <option value="OPERATOR">Operator</option>
            </select>
          </label>
          <label className="checkbox-field full-width"><input checked={isActive} onChange={(event) => setIsActive(event.target.checked)} type="checkbox" /><span>Account is active</span></label>
          <div className="button-row full-width"><button className="primary-button" type="submit">Create user</button></div>
        </form>
      </FormCard>
    </section>
  )
}