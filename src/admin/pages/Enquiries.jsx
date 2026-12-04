import { useCallback, useEffect, useState } from 'react'
import { FiDownload, FiPhone, FiMail, FiX, FiRefreshCw } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { request } from '../../services/api'
import { useAuth } from '../context/AuthContext'
import { useConfirm } from '../components/ConfirmDialog'
import { STATUSES, statusLabel, fmtDate } from '../statuses'

const waLink = (phone) => `https://wa.me/${phone.replace(/\D/g, '').replace(/^0?(\d{10})$/, '91$1')}`

export default function Enquiries() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('')
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(null)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const confirm = useConfirm()

  const flash = (m) => {
    setToast(m)
    setTimeout(() => setToast(''), 2500)
  }

  const load = useCallback(async () => {
    setLoading(true)
    const qs = new URLSearchParams()
    if (status) qs.set('status', status)
    if (search) qs.set('search', search)
    try {
      setItems(await request(`/enquiries?${qs}`))
      setError('')
    } catch (e) {
      setError(e.message)
    }
    setLoading(false)
  }, [status, search])

  useEffect(() => {
    const t = setTimeout(load, 250)
    return () => clearTimeout(t)
  }, [load])

  const update = async (id, patch) => {
    try {
      const u = await request(`/enquiries/${id}`, { method: 'PUT', body: patch })
      setItems((xs) => xs.map((x) => (x._id === id ? u : x)))
      setOpen((o) => (o?._id === id ? u : o))
      flash('Saved')
    } catch (e) {
      setError(e.message)
    }
  }

  const remove = async (id) => {
    const enq = items.find((x) => x._id === id) || open
    const ok = await confirm({
      title: 'Delete enquiry?',
      message: `Are you sure you want to delete the enquiry from ${enq?.fullName || 'this customer'}${enq?.phone ? ` (${enq.phone})` : ''}? This cannot be undone.`,
      confirmText: 'Delete enquiry',
      danger: true,
    })
    if (!ok) return
    try {
      await request(`/enquiries/${id}`, { method: 'DELETE' })
      setOpen(null)
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  const exportCsv = async () => {
    const res = await request('/enquiries/export.csv', { raw: true })
    if (!res.ok) return setError('Export failed')
    const url = URL.createObjectURL(await res.blob())
    const a = Object.assign(document.createElement('a'), { href: url, download: 'nemo-enquiries.csv' })
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      <div className="na-page-head">
        <div>
          <h1>Enquiries</h1>
          <p className="na-muted">Customer details submitted through the website contact form</p>
        </div>
        <div className="na-actions-row">
          <button className="na-btn" onClick={load}><FiRefreshCw /> Refresh</button>
          <button className="na-btn" onClick={exportCsv}><FiDownload /> Export CSV</button>
        </div>
      </div>

      <div className="na-toolbar">
        <input className="na-search" placeholder="Search name, phone, email, location…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="na-tabs">
          <button className={!status ? 'on' : ''} onClick={() => setStatus('')}>All</button>
          {STATUSES.map((s) => (
            <button key={s.value} className={status === s.value ? 'on' : ''} onClick={() => setStatus(s.value)}>{s.label}</button>
          ))}
        </div>
      </div>

      {error && <div className="na-alert na-error">{error}</div>}

      <div className="na-card na-table-wrap">
        {loading ? (
          <div className="na-empty"><span className="na-spinner" /></div>
        ) : items.length === 0 ? (
          <div className="na-empty">No enquiries found.</div>
        ) : (
          <table className="na-table">
            <thead>
              <tr><th>Received</th><th>Name</th><th>Phone</th><th>Service</th><th>Location</th><th>Status</th><th /></tr>
            </thead>
            <tbody>
              {items.map((e) => (
                <tr key={e._id} className={e.status === 'new' ? 'na-unread' : ''}>
                  <td data-label="Received">{fmtDate(e.createdAt)}</td>
                  <td data-label="Name">
                    <div>
                      <strong>{e.fullName}</strong>
                      {e.email && <small className="na-muted na-block-text">{e.email}</small>}
                    </div>
                  </td>
                  <td data-label="Phone"><a href={`tel:${e.phone}`}>{e.phone}</a></td>
                  <td data-label="Service">{e.serviceType || '—'}</td>
                  <td data-label="Location">{e.projectLocation || '—'}</td>
                  <td data-label="Status">
                    <select className={`na-status-select na-st-${e.status}`} value={e.status} onChange={(ev) => update(e._id, { status: ev.target.value })}>
                      {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                    </select>
                  </td>
                  <td className="na-actions"><button className="na-btn na-small" onClick={() => setOpen(e)}>View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {open && (
        <div className="na-modal-bg" onMouseDown={(ev) => ev.target === ev.currentTarget && setOpen(null)}>
          <div className="na-modal">
            <div className="na-modal-head">
              <div>
                <h2>{open.fullName}</h2>
                <small className="na-muted">Received {fmtDate(open.createdAt)}</small>
              </div>
              <button className="na-icon-btn" onClick={() => setOpen(null)} aria-label="Close"><FiX /></button>
            </div>
            <div className="na-modal-body">
              <div className="na-quick">
                <a className="na-btn na-small" href={`tel:${open.phone}`}><FiPhone /> Call</a>
                <a className="na-btn na-small" href={waLink(open.phone)} target="_blank" rel="noreferrer"><FaWhatsapp /> WhatsApp</a>
                {open.email && <a className="na-btn na-small" href={`mailto:${open.email}`}><FiMail /> Email</a>}
              </div>
              <dl className="na-details">
                <dt>Phone</dt><dd>{open.phone}</dd>
                <dt>Email</dt><dd>{open.email || '—'}</dd>
                <dt>Service</dt><dd>{open.serviceType || '—'}</dd>
                <dt>Location</dt><dd>{open.projectLocation || '—'}</dd>
                <dt>Message</dt><dd className="na-pre">{open.message || '—'}</dd>
              </dl>
              <div className="na-field">
                <label>Status</label>
                <select value={open.status} onChange={(ev) => update(open._id, { status: ev.target.value })}>
                  {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
              <div className="na-field">
                <label>Internal notes</label>
                <textarea
                  key={open._id}
                  rows={4}
                  defaultValue={open.notes || ''}
                  onBlur={(ev) => ev.target.value !== (open.notes || '') && update(open._id, { notes: ev.target.value })}
                  placeholder="Call summary, site visit date, quote amount…"
                />
                <small className="na-muted">Saved automatically when you click outside the box.</small>
              </div>
            </div>
            <div className="na-modal-foot">
              {user?.role === 'admin' && <button className="na-btn na-danger" onClick={() => remove(open._id)}>Delete</button>}
              <span className="na-spacer" />
              <span className={`na-pill na-st-${open.status}`}>{statusLabel(open.status)}</span>
              <button className="na-btn na-primary" onClick={() => setOpen(null)}>Done</button>
            </div>
          </div>
        </div>
      )}
      {toast && <div className="na-toast">{toast}</div>}
    </div>
  )
}
