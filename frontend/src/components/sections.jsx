import { BookOpen, Briefcase, FileText, Mail, MapPin, Mic, Phone, Server, Users } from 'lucide-react'
import { api } from '../api'
import { useApi } from '../hooks/useApi'
import { CAREER_PATH, SITE, WHY_CHOOSE } from '../content'
import EnquiryForm from './EnquiryForm'
import { SocialLinks } from './Footer'
import { ErrorNote, Loading, Section } from './ui'

const whyIcons = { book: BookOpen, users: Users, server: Server, briefcase: Briefcase, mic: Mic, file: FileText }

export function WhyChoose({ columns = 'sm:grid-cols-3', compact = false }) {
  return (
    <div className={`grid grid-cols-2 gap-3 ${columns}`}>
      {WHY_CHOOSE.map(({ icon, title, text }) => {
        const Icon = whyIcons[icon]
        return (
          <div key={title} className="flex flex-col items-center rounded-xl bg-white p-4 text-center">
            <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="text-sm font-semibold text-navy">{title}</h3>
            {!compact && <p className="mt-1 text-xs text-gray-500">{text}</p>}
          </div>
        )
      })}
    </div>
  )
}

export function CareerPath() {
  return (
    <Section title="Your Career Path with AIS Global">
      <ol className="relative grid gap-6 sm:grid-cols-5">
        <div className="absolute left-0 right-0 top-4 hidden h-px bg-brand/30 sm:block" aria-hidden="true" />
        {CAREER_PATH.map((step, i) => (
          <li key={step.title} className="relative flex flex-col items-center text-center">
            <span className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-white ring-4 ring-white">{i + 1}</span>
            <h3 className="mt-3 text-sm font-semibold text-navy">{step.title}</h3>
            <p className="mt-1 max-w-[12rem] text-xs text-gray-500">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Campuses() {
  const { data, loading, error } = useApi(() => api.campuses(), [])
  if (loading) return <Loading />
  if (error) return <ErrorNote error={error} />
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {data.map((c) => (
        <article key={c.name} className="card overflow-hidden">
          <div className="flex h-28 items-center justify-center bg-gradient-to-br from-sky-100 via-white to-orange-50">
            {c.imageUrl ? <img src={c.imageUrl} alt={c.name} className="h-full w-full object-cover" loading="lazy" /> : <MapPin className="h-10 w-10 text-brand/60" />}
          </div>
          <div className="p-4">
            <h3 className="font-bold text-navy">{c.name}</h3>
            <p className="mt-1 flex gap-1.5 text-xs text-gray-600">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" /> {c.address}
            </p>
            {c.mapUrl && (
              <a href={c.mapUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs font-semibold text-brand hover:underline">
                View on Google Maps →
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}

export function GetInTouch({ source = 'contact' }) {
  return (
    <div className="card grid gap-6 bg-cream p-5 sm:p-6 md:grid-cols-2">
      <div>
        <h3 className="text-xl font-bold text-navy">Get in Touch</h3>
        <p className="mt-1 text-sm text-gray-500">Have questions? We're here to help!</p>
        <ul className="mt-5 space-y-3 text-sm">
          <li className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-brand" />
            <a href={SITE.phoneHref} className="font-semibold text-navy hover:text-brand">{SITE.phone}</a>
          </li>
          <li className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-brand" />
            <a href={`mailto:${SITE.email}`} className="break-all font-semibold text-navy hover:text-brand">{SITE.email}</a>
          </li>
        </ul>
        <SocialLinks className="mt-5 [&_a]:bg-navy" />
      </div>
      <EnquiryForm variant="contact" source={source} submitLabel="Send Message" />
    </div>
  )
}
