import { useEffect, useState } from 'react'
import { getSiteContent } from '../services/api'

/**
 * Returns website content from the admin panel, or `fallback` (the content built into the site)
 * while loading, if the API is unreachable, or if that section is empty in the admin.
 *   const testimonials = useSiteContent((c) => c.testimonials.map(...), defaultTestimonials)
 */
export default function useSiteContent(select, fallback) {
  const [value, setValue] = useState(fallback)

  useEffect(() => {
    let alive = true
    getSiteContent().then((content) => {
      if (!alive || !content) return
      try {
        const v = select(content)
        const empty = v == null || (Array.isArray(v) && v.length === 0)
        if (!empty) setValue(v)
      } catch (err) {
        console.warn('Could not use website content:', err)
      }
    })
    return () => { alive = false }
    // select/fallback are static per component
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return value
}
