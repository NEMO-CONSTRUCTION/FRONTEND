import { useCallback, useEffect, useMemo, useState } from 'react'
import { FiArrowUp, FiArrowDown, FiPlus, FiX } from 'react-icons/fi'
import { assetUrl, clearSiteContentCache, request } from '../../services/api'
import FieldInput from './FieldInput'
import { useConfirm } from './ConfirmDialog'

const cap = (s) => s[0].toUpperCase() + s.slice(1)

function Cell({ name, value }) {
  if (value === true) return <span className="na-pill na-st-converted">Yes</span>
  if (value === false) return <span className="na-pill na-st-closed">No</span>
  if (name === 'key') return value ? <span className="na-pill na-st-quoted">Main card · {value}</span> : <span className="na-pill">Extra card</span>
  if (value == null || value === '' || (Array.isArray(value) && !value.length)) return <span className="na-muted">—</span>
  if (name === 'image') return <img className="na-cell-img" src={assetUrl(value)} alt="" />
  if (name === 'images') return <img className="na-cell-img" src={assetUrl(value[0])} alt="" />
  if (name === 'price') return `₹${Number(value).toLocaleString('en-IN')}`
  if (name === 'date') return new Date(value).toLocaleDateString('en-IN', { dateStyle: 'medium' })
  if (name === 'rating') return <span className="na-stars">{'★'.repeat(value)}</span>
  if (['category', 'status'].includes(name)) return <span className="na-pill">{value}</span>
  const text = String(value)
  return text.length > 70 ? `${text.slice(0, 70)}…` : text
}

export default function ResourcePage({ resource, config }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState({})
  const [editing, setEditing] = useState(null)
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const confirm = useConfirm()

  const label = (name) => (name === 'key' ? 'Placement' : config.fields.find((f) => f.name === name)?.label || cap(name))
  const flash = (m) => {
    setToast(m)
    setTimeout(() => setToast(''), 2500)
  }

  const load = useCallback(
    () =>
      request(`/${resource}`)
        .then((data) => {
          setItems(data)
          setError('')
        })
        .catch((e) => setError(e.message))
        .finally(() => setLoading(false)),
    [resource]
  )

  useEffect(() => {
    load()
  }, [load])

  const visible = useMemo(
    () => items.filter((it) => Object.entries(filter).every(([k, v]) => !v || it[k] === v)),
    [items, filter]
  )

  const openNew = () => {
    const blank = {}
    config.fields.forEach((f) => {
      if (f.default !== undefined) blank[f.name] = f.default
    })
    setFormError('')
    setEditing(blank)
  }

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    setFormError('')
    const body = { ...editing }
    config.fields.filter((f) => f.type === 'list').forEach((f) => {
      body[f.name] = (body[f.name] || []).map((s) => s.trim()).filter(Boolean)
    })
    const missing = config.fields.find((f) => f.required && (body[f.name] === undefined || body[f.name] === ''))
    if (missing) {
      setFormError(`${missing.label} is required`)
      setSaving(false)
      return
    }
    try {
      if (body._id) await request(`/${resource}/${body._id}`, { method: 'PUT', body })
      else await request(`/${resource}`, { method: 'POST', body })
      clearSiteContentCache()
      setEditing(null)
      flash(`${config.singular} saved`)
      load()
    } catch (ex) {
      setFormError(ex.message)
    }
    setSaving(false)
  }

  const remove = async (it) => {
    const name = it.title || it.name
    const ok = await confirm({
      title: `Delete ${config.singular.toLowerCase()}?`,
      message: `Are you sure you want to delete ${name ? `"${name}"` : `this ${config.singular.toLowerCase()}`}? It will be removed from the admin panel and the website. This cannot be undone.`,
      confirmText: 'Delete',
      danger: true,
    })
    if (!ok) return
    try {
      await request(`/${resource}/${it._id}`, { method: 'DELETE' })
      flash('Deleted')
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  const togglePublished = async (it) => {
    try {
      const u = await request(`/${resource}/${it._id}`, { method: 'PUT', body: { published: !it.published } })
      setItems((xs) => xs.map((x) => (x._id === it._id ? u : x)))
    } catch (e) {
      setError(e.message)
    }
  }

  const move = async (idx, dir) => {
    const j = idx + dir
    if (j < 0 || j >= items.length) return
    const arr = [...items]
    ;[arr[idx], arr[j]] = [arr[j], arr[idx]]
    setItems(arr)
    try {
      await request(`/${resource}/reorder`, { method: 'PATCH', body: { ids: arr.map((x) => x._id) } })
    } catch (e) {
      setError(e.message)
      load()
    }
  }

  const filtered = Object.values(filter).some(Boolean)

  return (
    <div>
      <div className="na-page-head">
        <div>
          <h1>{config.title}</h1>
          <p className="na-muted">{config.hint} {items.length} total · {items.filter((i) => i.published).length} live.</p>
        </div>
        {!config.noCreate && (
          <button className="na-btn na-primary" onClick={openNew}><FiPlus /> Add {config.singular}</button>
        )}
      </div>

      {config.filters && (
        <div className="na-toolbar">
          {config.filters.map((f) => (
            <div className="na-tabs" key={f.name}>
              <button className={!filter[f.name] ? 'on' : ''} onClick={() => setFilter({ ...filter, [f.name]: '' })}>All</button>
              {f.options.map((o) => (
                <button key={o} className={filter[f.name] === o ? 'on' : ''} onClick={() => setFilter({ ...filter, [f.name]: o })}>{cap(o)}</button>
              ))}
            </div>
          ))}
        </div>
      )}

      {error && <div className="na-alert na-error">{error}</div>}

      <div className="na-card na-table-wrap">
        {loading ? (
          <div className="na-empty"><span className="na-spinner" /></div>
        ) : visible.length === 0 ? (
          <div className="na-empty">
            Nothing here yet.{' '}
            {!items.length && 'Run "npm run seed-content" in the backend folder to load the current website content, or add items.'}
          </div>
        ) : (
          <table className="na-table">
            <thead>
              <tr>
                {!filtered && <th style={{ width: 70 }}>Order</th>}
                {config.columns.map((c) => <th key={c}>{label(c)}</th>)}
                <th />
              </tr>
            </thead>
            <tbody>
              {visible.map((it) => {
                const idx = items.indexOf(it)
                return (
                  <tr key={it._id}>
                    {!filtered && (
                      <td className="na-order" data-label="Order">
                        <button className="na-icon-btn na-sm" disabled={idx === 0} onClick={() => move(idx, -1)} title="Move up"><FiArrowUp /></button>
                        <button className="na-icon-btn na-sm" disabled={idx === items.length - 1} onClick={() => move(idx, 1)} title="Move down"><FiArrowDown /></button>
                      </td>
                    )}
                    {config.columns.map((c) => (
                      <td key={c} data-label={label(c)}>
                        {c === 'published' ? (
                          <button className={`na-pill na-pill-btn ${it.published ? 'na-st-converted' : 'na-st-closed'}`} onClick={() => togglePublished(it)} title="Click to show/hide on website">
                            {it.published ? 'Live' : 'Hidden'}
                          </button>
                        ) : (
                          <Cell name={c} value={it[c]} />
                        )}
                      </td>
                    ))}
                    <td className="na-actions">
                      <button className="na-btn na-small" onClick={() => { setFormError(''); setEditing({ ...it }) }}>Edit</button>
                      {!config.noDelete && (config.canDelete ? config.canDelete(it) : true) && (
                        <button className="na-btn na-small na-danger" onClick={() => remove(it)}>Delete</button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      {editing && (
        <div className="na-modal-bg" onMouseDown={(e) => e.target === e.currentTarget && setEditing(null)}>
          <form className="na-modal na-modal-wide" onSubmit={save} noValidate>
            <div className="na-modal-head">
              <h2>{editing._id ? 'Edit' : 'New'} {config.singular.toLowerCase()}</h2>
              <button type="button" className="na-icon-btn" onClick={() => setEditing(null)} aria-label="Close"><FiX /></button>
            </div>
            <div className="na-modal-body na-form-grid na-form-grid-tight">
              {config.fields.map((f) => (
                <div key={f.name} className={`na-field ${f.half ? '' : 'na-full'}`}>
                  <label htmlFor={`na-f-${f.name}`}>{f.label}{f.required && <span className="na-req">*</span>}</label>
                  <FieldInput field={f} value={editing[f.name]} onChange={(v) => setEditing((ed) => ({ ...ed, [f.name]: v }))} />
                </div>
              ))}
            </div>
            {formError && <div className="na-alert na-error na-mx">{formError}</div>}
            <div className="na-modal-foot">
              <span className="na-spacer" />
              <button type="button" className="na-btn" onClick={() => setEditing(null)}>Cancel</button>
              <button className="na-btn na-primary" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
            </div>
          </form>
        </div>
      )}
      {toast && <div className="na-toast">{toast}</div>}
    </div>
  )
}
