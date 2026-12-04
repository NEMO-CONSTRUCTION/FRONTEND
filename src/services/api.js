// Single API client shared by the website and the admin panel.
// Dev: "/api" is proxied to the backend by vite.config.js.
// Production: same domain "/api", or set VITE_API_URL when the API is on another domain.
export const API_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')

const TOKEN_KEY = 'nemo_admin_token'

export const getToken = () => {
  try { return localStorage.getItem(TOKEN_KEY) } catch { return null }
}
export const setToken = (t) => {
  try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY) } catch { /* storage unavailable */ }
}

export async function request(path, { method = 'GET', body, raw, auth = true } = {}) {
  const headers = {}
  const token = auth ? getToken() : null
  if (token) headers.Authorization = `Bearer ${token}`
  if (body) headers['Content-Type'] = 'application/json'

  let res
  try {
    res = await fetch(API_URL + path, { method, headers, body: body ? JSON.stringify(body) : undefined })
  } catch {
    throw new Error('Cannot reach the server. Please check your connection.')
  }
  if (res.status === 401 && token && path !== '/auth/login') {
    setToken(null)
    window.dispatchEvent(new Event('nemo:logout'))
  }
  if (raw) return res
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`)
  return data
}

/** Website contact form → backend (saved for admin + emailed to the company) */
export const submitEnquiry = (form) => request('/enquiries', { method: 'POST', body: form, auth: false })

/* ---------- Website content (managed in the admin panel) ---------- */

let siteContentPromise = null

/** Fetches all published website content once per page load. Resolves to null if the API is unavailable. */
export function getSiteContent() {
  if (!siteContentPromise) {
    siteContentPromise = request('/site', { auth: false }).catch((err) => {
      console.warn('Website content API unavailable, using built-in content:', err.message)
      return null
    })
  }
  return siteContentPromise
}

/** Forget cached content (used after the admin saves changes) */
export const clearSiteContentCache = () => { siteContentPromise = null }

/** Image URL for display. Uploaded images ("/uploads/…") are served by the backend. */
export function assetUrl(src) {
  if (!src) return src
  if (src.startsWith('/uploads/') && /^https?:\/\//.test(API_URL)) return new URL(API_URL).origin + src
  return src
}

/** Admin: upload image files, returns their URLs */
export async function uploadFiles(files) {
  const fd = new FormData()
  for (const f of files) fd.append('files', f)
  const headers = {}
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`
  let res
  try {
    res = await fetch(API_URL + '/uploads', { method: 'POST', headers, body: fd })
  } catch {
    throw new Error('Cannot reach the server.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Upload failed')
  return data.urls
}
