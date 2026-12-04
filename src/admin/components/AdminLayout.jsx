import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { FiGrid, FiInbox, FiUser, FiLogOut, FiMenu, FiExternalLink, FiImage, FiPackage, FiTool, FiMessageSquare, FiFileText, FiGlobe } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { useConfirm } from './ConfirmDialog'
import logo from '../../assets/logo.png'

const nav = [
  { to: '/admin', label: 'Dashboard', icon: FiGrid, end: true },
  { to: '/admin/enquiries', label: 'Enquiries', icon: FiInbox },
  { section: 'Website content' },
  { to: '/admin/projects', label: 'Projects', icon: FiImage },
  { to: '/admin/packages', label: 'Packages', icon: FiPackage },
  { to: '/admin/services', label: 'Services', icon: FiTool },
  { to: '/admin/testimonials', label: 'Testimonials', icon: FiMessageSquare },
  { to: '/admin/blogs', label: 'Blog', icon: FiFileText },
  { to: '/admin/site-settings', label: 'Site Settings', icon: FiGlobe },
  { section: 'Settings' },
  { to: '/admin/account', label: 'Account & Users', icon: FiUser },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const confirm = useConfirm()

  const askLogout = async () => {
    const ok = await confirm({
      title: 'Log out?',
      message: 'Are you sure you want to log out? You will need to sign in again to use the admin panel.',
      confirmText: 'Log out',
      icon: <FiLogOut />,
    })
    if (ok) logout()
  }

  return (
    <div className={`na-shell ${open ? 'na-nav-open' : ''}`}>
      <aside className="na-sidebar">
        <div className="na-brand">
          <img src={logo} alt="Nemo Construction" />
          <small>Admin Panel</small>
        </div>
        <nav>
          {nav.map((item) => {
            if (item.section) return <span className="na-nav-section" key={item.section}>{item.section}</span>
            const Icon = item.icon
            return (
              <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setOpen(false)}>
                <Icon /> {item.label}
              </NavLink>
            )
          })}
        </nav>
        <div className="na-sidebar-user">
          <span className="na-avatar">{user?.name?.[0]?.toUpperCase() || 'A'}</span>
          <div className="na-sidebar-user-text">
            <strong>{user?.name}</strong>
            <small>{user?.role}</small>
          </div>
          <button className="na-logout" onClick={askLogout} title="Log out" aria-label="Log out"><FiLogOut /></button>
        </div>
      </aside>
      <div className="na-backdrop" onClick={() => setOpen(false)} />
      <div className="na-main">
        <header className="na-topbar">
          <button className="na-burger" onClick={() => setOpen(!open)} aria-label="Toggle menu"><FiMenu /></button>
          <div className="na-spacer" />
          <Link className="na-btn" to="/" target="_blank">
            View website <FiExternalLink />
          </Link>
        </header>
        <main className="na-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
