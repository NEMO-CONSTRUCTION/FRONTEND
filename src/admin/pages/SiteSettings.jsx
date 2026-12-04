import { useEffect, useState } from 'react'
import { FiPlus, FiX } from 'react-icons/fi'
import { clearSiteContentCache, request } from '../../services/api'
import { useConfirm } from '../components/ConfirmDialog'

const SOCIALS = ['instagram', 'facebook', 'linkedin', 'youtube']

export default function SiteSettings() {
  const [s, setS] = useState(null)
  const [msg, setMsg] = useState({})
  const [saving, setSaving] = useState(false)
  const confirm = useConfirm()

  useEffect(() => {
    request('/site-settings').then(setS).catch((e) => setMsg({ error: e.message }))
  }, [])

  if (!s) return msg.error ? <div className="na-alert na-error">{msg.error}</div> : <div className="na-empty"><span className="na-spinner" /></div>

  const set = (k, v) => setS((x) => ({ ...x, [k]: v }))
  const stats = s.stats || []
  const setStat = (i, k, v) => set('stats', stats.map((x, j) => (j === i ? { ...x, [k]: v } : x)))
  const removeStat = async (i) => {
    const st = stats[i]
    const ok = await confirm({
      title: 'Remove this counter?',
      message: `Are you sure you want to remove "${[st.value, st.label].filter(Boolean).join(' ') || 'this counter'}"? The change is applied when you click Save changes.`,
      confirmText: 'Remove',
      danger: true,
    })
    if (ok) set('stats', stats.filter((_, j) => j !== i))
  }

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMsg({})
    try {
      const saved = await request('/site-settings', { method: 'PUT', body: s })
      setS(saved)
      clearSiteContentCache()
      setMsg({ ok: 'Saved — the website now shows these details.' })
    } catch (ex) {
      setMsg({ error: ex.message })
    }
    setSaving(false)
  }

  return (
    <form onSubmit={save}>
      <div className="na-page-head">
        <div>
          <h1>Site Settings</h1>
          <p className="na-muted">Contact details, social links and counters shown on the website (Contact page, footer, home page).</p>
        </div>
        <button className="na-btn na-primary" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
      </div>
      {msg.error && <div className="na-alert na-error">{msg.error}</div>}
      {msg.ok && <div className="na-alert na-ok">{msg.ok}</div>}

      <div className="na-two-col">
        <div className="na-card na-pad">
          <h3>Contact details</h3>
          <div className="na-field">
            <label>Phone numbers (one per line)</label>
            <textarea rows={2} value={(s.phones || []).join('\n')} onChange={(e) => set('phones', e.target.value.split('\n'))} />
          </div>
          <div className="na-field">
            <label>Email addresses (one per line — the first is shown on the Contact page)</label>
            <textarea rows={2} value={(s.emails || []).join('\n')} onChange={(e) => set('emails', e.target.value.split('\n'))} />
          </div>
          <div className="na-field">
            <label>Office address (press Enter for a new line)</label>
            <textarea rows={3} value={s.address || ''} onChange={(e) => set('address', e.target.value)} />
          </div>
          <div className="na-field">
            <label>Working hours</label>
            <input value={s.workingHours || ''} onChange={(e) => set('workingHours', e.target.value)} />
          </div>
          <div className="na-field">
            <label>Footer text</label>
            <textarea rows={2} value={s.footerText || ''} onChange={(e) => set('footerText', e.target.value)} />
          </div>
        </div>

        <div>
          <div className="na-card na-pad">
            <h3>Home page counters</h3>
            {stats.map((st, i) => (
              <div className="na-stat-edit" key={i}>
                <input placeholder="150+" value={st.value || ''} onChange={(e) => setStat(i, 'value', e.target.value)} />
                <input placeholder="PROJECTS COMPLETED" value={st.label || ''} onChange={(e) => setStat(i, 'label', e.target.value)} />
                <button type="button" className="na-icon-btn" onClick={() => removeStat(i)} aria-label="Remove"><FiX /></button>
              </div>
            ))}
            <button type="button" className="na-btn na-small" onClick={() => set('stats', [...stats, { value: '', label: '' }])}><FiPlus /> Add counter</button>
          </div>

          <div className="na-card na-pad">
            <h3>Social links</h3>
            {SOCIALS.map((k) => (
              <div className="na-field" key={k}>
                <label style={{ textTransform: 'capitalize' }}>{k}</label>
                <input placeholder="https://…" value={s.social?.[k] || ''} onChange={(e) => set('social', { ...(s.social || {}), [k]: e.target.value })} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </form>
  )
}
