import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { request } from '../../services/api'
import { STATUSES, statusLabel, fmtDate } from '../statuses'

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    request('/dashboard').then(setData).catch((e) => setError(e.message))
  }, [])

  if (error) return <div className="na-alert na-error">{error}</div>
  if (!data) return <div className="na-empty"><span className="na-spinner" /></div>

  const maxSvc = Math.max(1, ...data.byService.map((s) => s.count))
  const cards = [
    { label: 'New (to call)', value: data.newCount, accent: true },
    { label: 'This week', value: data.thisWeek },
    { label: 'This month', value: data.thisMonth },
    { label: 'All enquiries', value: data.total },
  ]

  return (
    <div>
      <div className="na-page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="na-muted">Enquiries from the website contact form</p>
        </div>
        <Link to="/admin/enquiries" className="na-btn na-primary">Open enquiries</Link>
      </div>

      <div className="na-stat-grid">
        {cards.map((c) => (
          <Link key={c.label} to="/admin/enquiries" className={`na-stat ${c.accent ? 'na-accent' : ''}`}>
            <span>{c.label}</span>
            <strong>{c.value}</strong>
          </Link>
        ))}
      </div>

      <div className="na-two-col">
        <div className="na-card na-pad">
          <div className="na-card-head">
            <h3>Latest enquiries</h3>
            <Link to="/admin/enquiries">View all →</Link>
          </div>
          {data.recent.length === 0 ? (
            <p className="na-muted">No enquiries yet. They appear here as soon as someone submits the contact form.</p>
          ) : (
            <ul className="na-list">
              {data.recent.map((e) => (
                <li key={e._id}>
                  <div>
                    <strong>{e.fullName}</strong>
                    <small className="na-muted">{e.serviceType || 'General'} · {e.projectLocation || '—'}</small>
                  </div>
                  <div className="na-right">
                    <span className={`na-pill na-st-${e.status}`}>{statusLabel(e.status)}</span>
                    <small className="na-muted">{fmtDate(e.createdAt, false)}</small>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="na-card na-pad">
          <h3>Pipeline</h3>
          {STATUSES.map((s) => (
            <div className="na-bar-row" key={s.value}>
              <span>{s.label}</span>
              <div className="na-bar"><div style={{ width: `${((data.statusCounts[s.value] || 0) / Math.max(1, data.total)) * 100}%` }} /></div>
              <strong>{data.statusCounts[s.value] || 0}</strong>
            </div>
          ))}
          <h3 style={{ marginTop: 24 }}>By service</h3>
          {data.byService.length === 0 ? <p className="na-muted">No data yet.</p> : data.byService.map((s) => (
            <div className="na-bar-row" key={s._id || 'none'}>
              <span>{s._id || 'Not specified'}</span>
              <div className="na-bar"><div style={{ width: `${(s.count / maxSvc) * 100}%` }} /></div>
              <strong>{s.count}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
