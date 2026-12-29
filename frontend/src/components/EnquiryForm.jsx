import { useState } from 'react'
import { ArrowRight, Loader2, Mail, Phone, User, CheckCircle2 } from 'lucide-react'
import { api } from '../api'
import { useApi } from '../hooks/useApi'

const empty = { fullName: '', phone: '', email: '', course: '', message: '', website: '' }

/**
 * Lead form used in the hero, the contact section and the enquiry modal.
 * variant "full"    -> phone, name, email, course (hero / modal)
 * variant "contact" -> name, phone, message (contact section)
 */
export default function EnquiryForm({ source = 'website', variant = 'full', presetCourse = '', submitLabel = 'Enquire Now', onSuccess }) {
  const [values, setValues] = useState({ ...empty, course: presetCourse })
  const [status, setStatus] = useState({ state: 'idle', message: '' })
  const { data: courses } = useApi(() => api.courses(), [])

  const set = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }))

  async function submit(e) {
    e.preventDefault()
    setStatus({ state: 'sending', message: '' })
    try {
      const res = await api.sendEnquiry({ ...values, source })
      setStatus({ state: 'done', message: res.message })
      setValues({ ...empty, course: presetCourse })
      onSuccess?.()
    } catch (err) {
      setStatus({ state: 'error', message: err.message })
    }
  }

  if (status.state === 'done') {
    return (
      <div className="flex flex-col items-center gap-3 py-6 text-center" role="status">
        <CheckCircle2 className="h-10 w-10 text-green-600" />
        <p className="font-semibold text-navy">{status.message}</p>
        <button type="button" className="text-sm font-medium text-brand underline" onClick={() => setStatus({ state: 'idle', message: '' })}>
          Send another enquiry
        </button>
      </div>
    )
  }

  const sending = status.state === 'sending'

  return (
    <form onSubmit={submit} className="space-y-3" noValidate={false}>
      {/* Honeypot: hidden from people, bots tend to fill it */}
      <input type="text" name="website" value={values.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {variant === 'full' && (
        <>
          <Field icon={Phone}>
            <input className="field pl-9" type="tel" name="phone" placeholder="Phone number" required value={values.phone} onChange={set('phone')} autoComplete="tel" />
          </Field>
          <Field icon={User}>
            <input className="field pl-9" type="text" name="fullName" placeholder="Full Name" required maxLength={100} value={values.fullName} onChange={set('fullName')} autoComplete="name" />
          </Field>
          <Field icon={Mail}>
            <input className="field pl-9" type="email" name="email" placeholder="Email Address" value={values.email} onChange={set('email')} autoComplete="email" />
          </Field>
          <select className="field" name="course" value={values.course} onChange={set('course')} aria-label="Select course">
            <option value="">Select Course</option>
            {courses?.map((c) => (
              <option key={c.slug} value={c.title}>
                {c.title}
              </option>
            ))}
          </select>
        </>
      )}

      {variant === 'contact' && (
        <>
          <input className="field" type="text" name="fullName" placeholder="Full Name" required maxLength={100} value={values.fullName} onChange={set('fullName')} autoComplete="name" />
          <input className="field" type="tel" name="phone" placeholder="Mobile Number" required value={values.phone} onChange={set('phone')} autoComplete="tel" />
          <textarea className="field min-h-24 resize-y" name="message" placeholder="Your Message" maxLength={1000} value={values.message} onChange={set('message')} />
        </>
      )}

      {status.state === 'error' && (
        <p className="text-sm text-red-600" role="alert">
          {status.message}
        </p>
      )}

      <button type="submit" className="btn-primary w-full" disabled={sending}>
        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {sending ? 'Sending...' : submitLabel}
        {!sending && <ArrowRight className="h-4 w-4" />}
      </button>
    </form>
  )
}

function Field({ icon: Icon, children }) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
      {children}
    </div>
  )
}
