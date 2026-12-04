import { useEffect, useState } from 'react'
import { request } from '../../services/api'
import { useAuth } from '../context/AuthContext'
import PasswordInput from '../components/PasswordInput'
import { useConfirm } from '../components/ConfirmDialog'

const PW_LABELS = { currentPassword: 'Current password', newPassword: 'New password', confirm: 'Confirm new password' }

export default function Account() {
  const { user } = useAuth()
  const isAdmin = user?.role === 'admin'
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '', confirm: '' })
  const [pwMsg, setPwMsg] = useState({})
  const [users, setUsers] = useState([])
  const [nu, setNu] = useState({ name: '', email: '', password: '', role: 'editor' })
  const [uMsg, setUMsg] = useState({})
  const confirm = useConfirm()

  const loadUsers = () => {
    if (isAdmin) request('/auth/users').then(setUsers).catch((e) => setUMsg({ error: e.message }))
  }
  useEffect(loadUsers, [isAdmin])

  const changePw = async (e) => {
    e.preventDefault()
    if (pw.newPassword !== pw.confirm) return setPwMsg({ error: 'New passwords do not match' })
    try {
      await request('/auth/password', { method: 'PUT', body: pw })
      setPw({ currentPassword: '', newPassword: '', confirm: '' })
      setPwMsg({ ok: 'Password updated' })
    } catch (ex) {
      setPwMsg({ error: ex.message })
    }
  }

  const addUser = async (e) => {
    e.preventDefault()
    try {
      await request('/auth/users', { method: 'POST', body: nu })
      setNu({ name: '', email: '', password: '', role: 'editor' })
      setUMsg({ ok: 'User added' })
      loadUsers()
    } catch (ex) {
      setUMsg({ error: ex.message })
    }
  }

  const delUser = async (u) => {
    const ok = await confirm({
      title: 'Remove user?',
      message: `Are you sure you want to remove ${u.name} (${u.email})? They will no longer be able to sign in to the admin panel.`,
      confirmText: 'Remove access',
      danger: true,
    })
    if (!ok) return
    try {
      await request(`/auth/users/${u.id}`, { method: 'DELETE' })
      loadUsers()
    } catch (ex) {
      setUMsg({ error: ex.message })
    }
  }

  return (
    <div>
      <div className="na-page-head">
        <div>
          <h1>Account &amp; Users</h1>
          <p className="na-muted">Signed in as {user?.email}</p>
        </div>
      </div>

      <div className="na-two-col">
        <form className="na-card na-pad" onSubmit={changePw}>
          <h3>Change password</h3>
          {Object.keys(PW_LABELS).map((k) => (
            <div className="na-field" key={k}>
              <label>{PW_LABELS[k]}</label>
              <PasswordInput
                autoComplete={k === 'currentPassword' ? 'current-password' : 'new-password'}
                value={pw[k]}
                onChange={(e) => setPw({ ...pw, [k]: e.target.value })}
                required
                minLength={k === 'currentPassword' ? 1 : 6}
              />
            </div>
          ))}
          {pwMsg.error && <div className="na-alert na-error">{pwMsg.error}</div>}
          {pwMsg.ok && <div className="na-alert na-ok">{pwMsg.ok}</div>}
          <button className="na-btn na-primary">Update password</button>
        </form>

        {isAdmin && (
          <div className="na-card na-pad">
            <h3>Admin users</h3>
            <ul className="na-list">
              {users.map((u) => (
                <li key={u.id}>
                  <div><strong>{u.name}</strong><small className="na-muted">{u.email}</small></div>
                  <div className="na-right">
                    <span className="na-pill">{u.role}</span>
                    {u.id !== user.id && <button className="na-btn na-small na-danger" onClick={() => delUser(u)}>Remove</button>}
                  </div>
                </li>
              ))}
            </ul>
            <form onSubmit={addUser} className="na-form-grid">
              <div className="na-field"><label>Name</label><input value={nu.name} onChange={(e) => setNu({ ...nu, name: e.target.value })} required /></div>
              <div className="na-field"><label>Email</label><input type="email" value={nu.email} onChange={(e) => setNu({ ...nu, email: e.target.value })} required /></div>
              <div className="na-field"><label>Password</label><PasswordInput autoComplete="new-password" minLength={6} value={nu.password} onChange={(e) => setNu({ ...nu, password: e.target.value })} required /></div>
              <div className="na-field">
                <label>Role</label>
                <select value={nu.role} onChange={(e) => setNu({ ...nu, role: e.target.value })}>
                  <option value="editor">Editor (view &amp; update enquiries)</option>
                  <option value="admin">Admin (full access)</option>
                </select>
              </div>
              {uMsg.error && <div className="na-alert na-error na-full">{uMsg.error}</div>}
              {uMsg.ok && <div className="na-alert na-ok na-full">{uMsg.ok}</div>}
              <div className="na-full"><button className="na-btn na-primary">+ Add user</button></div>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
