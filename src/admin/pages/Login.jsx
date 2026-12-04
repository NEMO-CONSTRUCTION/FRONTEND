import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { FiMail, FiArrowRight, FiArrowLeft, FiShield, FiInbox, FiLayout, FiAlertCircle } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import PasswordInput from '../components/PasswordInput'
import logo from '../../assets/logo.png'

const FEATURES = [
  { icon: FiInbox, title: 'Customer enquiries', text: 'Every contact-form lead in one place, with status and notes.' },
  { icon: FiLayout, title: 'Website content', text: 'Update projects, packages, testimonials and blog posts.' },
  { icon: FiShield, title: 'Secure access', text: 'Encrypted passwords and protected admin sessions.' },
]

export default function Login() {
  const { user, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to="/admin" replace />

  const submit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }
    setBusy(true)
    setError('')
    try {
      await login(email.trim(), password)
    } catch (ex) {
      setError(ex.message)
      setBusy(false)
    }
  }

  return (
    <div className="na-login">
      <aside className="na-login-art">
        <div className="na-login-art-inner">
          <span className="na-login-badge">Admin Portal</span>
          <h1>Manage Nemo Construction from one place</h1>
          <p className="na-login-lead">Building Quality &amp; Trust — keep your website and customer enquiries up to date.</p>
          <ul className="na-login-features">
            {FEATURES.map((f) => {
              const Icon = f.icon
              return (
                <li key={f.title}>
                  <span className="na-login-feature-icon"><Icon /></span>
                  <div>
                    <strong>{f.title}</strong>
                    <span>{f.text}</span>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
        <small className="na-login-copy">© {new Date().getFullYear()} Nemo Construction · Mayiladuthurai</small>
      </aside>

      <main className="na-login-panel">
        <form className="na-login-card" onSubmit={submit} noValidate>
          <img src={logo} alt="Nemo Construction" className="na-login-logo" />
          <h2>Welcome back</h2>
          <p className="na-muted">Sign in to your admin account to continue.</p>

          {error && (
            <div className="na-alert na-error na-login-error" role="alert">
              <FiAlertCircle /> {error}
            </div>
          )}

          <div className="na-field">
            <label htmlFor="na-email">Email address</label>
            <div className="na-input-wrap">
              <FiMail className="na-input-icon" aria-hidden="true" />
              <input
                id="na-email"
                type="email"
                autoComplete="username"
                placeholder="admin@nemoconstruction.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoFocus
              />
            </div>
          </div>

          <div className="na-field">
            <label htmlFor="na-password">Password</label>
            <PasswordInput
              id="na-password"
              withIcon
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="na-btn na-primary na-block na-login-submit" disabled={busy}>
            {busy ? <><span className="na-spinner na-spinner-sm na-spinner-dark" /> Signing in…</> : <>Sign in <FiArrowRight /></>}
          </button>

          <p className="na-login-help na-muted">Forgot your password? Ask the site administrator to reset it.</p>

          <Link to="/" className="na-login-back"><FiArrowLeft /> Back to website</Link>
        </form>
      </main>
    </div>
  )
}
