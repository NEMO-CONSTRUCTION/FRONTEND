// Must match STATUSES in backend/models/Enquiry.js
export const STATUSES = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'site-visit', label: 'Site visit' },
  { value: 'quoted', label: 'Quoted' },
  { value: 'converted', label: 'Converted' },
  { value: 'closed', label: 'Closed' },
]

export const statusLabel = (v) => STATUSES.find((s) => s.value === v)?.label || v

export const fmtDate = (d, withTime = true) =>
  new Date(d).toLocaleString('en-IN', withTime ? { dateStyle: 'medium', timeStyle: 'short' } : { dateStyle: 'medium' })
