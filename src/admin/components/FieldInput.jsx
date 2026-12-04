import { useState } from 'react'
import { FiPlus, FiX } from 'react-icons/fi'
import { assetUrl, uploadFiles } from '../../services/api'
import { useConfirm } from './ConfirmDialog'

function ImageField({ value, onChange, multiple }) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const confirm = useConfirm()
  const list = multiple ? value || [] : value ? [value] : []

  const onFiles = async (e) => {
    const files = [...(e.target.files || [])]
    e.target.value = ''
    if (!files.length) return
    setBusy(true)
    setErr('')
    try {
      const urls = await uploadFiles(files)
      onChange(multiple ? [...list, ...urls] : urls[0])
    } catch (ex) {
      setErr(ex.message)
    }
    setBusy(false)
  }

  const remove = async (i) => {
    const ok = await confirm({
      title: 'Remove this image?',
      message: 'Are you sure you want to remove this image? The change is applied when you click Save.',
      confirmText: 'Remove image',
      danger: true,
    })
    if (ok) onChange(multiple ? list.filter((_, idx) => idx !== i) : '')
  }
  const move = (i, d) => {
    const arr = [...list]
    ;[arr[i], arr[i + d]] = [arr[i + d], arr[i]]
    onChange(arr)
  }

  return (
    <div>
      <div className="na-thumbs">
        {list.map((src, i) => (
          <div className="na-thumb" key={src + i}>
            <img src={assetUrl(src)} alt="" />
            <button type="button" className="na-thumb-x" onClick={() => remove(i)} aria-label="Remove image"><FiX /></button>
            {multiple && list.length > 1 && (
              <div className="na-thumb-move">
                <button type="button" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move left">‹</button>
                <button type="button" disabled={i === list.length - 1} onClick={() => move(i, 1)} aria-label="Move right">›</button>
              </div>
            )}
          </div>
        ))}
        {(multiple || !list.length) && (
          <label className={`na-thumb na-thumb-add ${busy ? 'busy' : ''}`}>
            {busy ? <span className="na-spinner na-spinner-sm" /> : <><FiPlus /><span>Upload</span></>}
            <input type="file" accept="image/*" multiple={multiple} onChange={onFiles} hidden disabled={busy} />
          </label>
        )}
      </div>
      {err && <small className="na-field-error">{err}</small>}
    </div>
  )
}

export default function FieldInput({ field, value, onChange }) {
  const { type, name, options, placeholder, rows, min, max, required } = field
  const id = `na-f-${name}`
  switch (type) {
    case 'textarea':
      return <textarea id={id} rows={rows || 4} value={value || ''} placeholder={placeholder} required={required} onChange={(e) => onChange(e.target.value)} />
    case 'number':
      return (
        <input id={id} type="number" min={min} max={max} value={value ?? ''} placeholder={placeholder} required={required}
          onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))} />
      )
    case 'select':
      return (
        <select id={id} value={value || ''} required={required} onChange={(e) => onChange(e.target.value)}>
          <option value="">Select…</option>
          {options.map((o) => <option key={o} value={o}>{o[0].toUpperCase() + o.slice(1)}</option>)}
        </select>
      )
    case 'checkbox':
      return (
        <label className="na-switch">
          <input id={id} type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
          <span className="na-slider" />
          <span className="na-muted">{value ? 'Yes' : 'No'}</span>
        </label>
      )
    case 'date':
      return <input id={id} type="date" value={value ? String(value).slice(0, 10) : ''} onChange={(e) => onChange(e.target.value)} />
    case 'list':
      return <textarea id={id} rows={8} value={(value || []).join('\n')} placeholder="One item per line" onChange={(e) => onChange(e.target.value.split('\n'))} />
    case 'image':
      return <ImageField value={value} onChange={onChange} />
    case 'images':
      return <ImageField value={value} onChange={onChange} multiple />
    default:
      return <input id={id} type="text" value={value || ''} placeholder={placeholder} required={required} onChange={(e) => onChange(e.target.value)} />
  }
}
