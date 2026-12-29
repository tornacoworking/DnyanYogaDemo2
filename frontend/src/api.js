// In dev, Vite proxies /api to Spring Boot. In production set VITE_API_BASE (e.g. https://api.example.com).
const BASE = (import.meta.env.VITE_API_BASE || '') + '/api'

async function request(path, options) {
  const res = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    let message = 'Something went wrong. Please try again.'
    try {
      const body = await res.json()
      // Spring validation errors come back as { errors: { field: message } }
      if (body?.errors) message = Object.values(body.errors).join(' ')
      else if (body?.message) message = body.message
    } catch {
      /* ignore non-JSON error bodies */
    }
    const err = new Error(message)
    err.status = res.status
    throw err
  }
  return res.json()
}

export const api = {
  courses: (params = {}) => {
    const qs = new URLSearchParams(params).toString()
    return request('/courses' + (qs ? `?${qs}` : ''))
  },
  course: (slug) => request(`/courses/${encodeURIComponent(slug)}`),
  trainers: () => request('/trainers'),
  testimonials: () => request('/testimonials'),
  campuses: () => request('/campuses'),
  stats: () => request('/stats'),
  sendEnquiry: (payload) => request('/enquiries', { method: 'POST', body: JSON.stringify(payload) }),
}
