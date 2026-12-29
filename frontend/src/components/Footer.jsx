import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'
import { api } from '../api'
import { useApi } from '../hooks/useApi'
import { CATEGORY_TABS, SITE, SOCIALS } from '../content'
import { SocialIcon } from './icons'

const YEAR = new Date().getFullYear()

export function SocialLinks({ className = '' }) {
  const items = SOCIALS.filter((s) => s.href)
  if (!items.length) return null
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {items.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand">
          <SocialIcon name={s.icon} />
        </a>
      ))}
    </div>
  )
}

export default function Footer() {
  const { data: courses } = useApi(() => api.courses(), [])

  return (
    <footer className="bg-navy text-white">
      <div className="container-page grid gap-8 py-10 md:grid-cols-3">
        <div>
          <img src="/images/logo.png" alt={SITE.name} className="h-12 w-auto rounded-md bg-white p-1" />
          <p className="mt-4 max-w-xs text-sm text-white/70">Empowering careers through quality training and placement support.</p>
          <SocialLinks className="mt-4" />
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/courses" className="hover:text-brand">Courses</Link></li>
            <li><Link to="/placements" className="hover:text-brand">Placements</Link></li>
            <li><Link to="/#about" className="hover:text-brand">About</Link></li>
            <li><Link to="/contact" className="hover:text-brand">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold">Contact</h3>
          <ul className="space-y-2 text-sm text-white/70">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand" /><a href={SITE.phoneHref} className="hover:text-brand">{SITE.phone}</a></li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-brand" /><a href={`mailto:${SITE.email}`} className="break-all hover:text-brand">{SITE.email}</a></li>
          </ul>
        </div>
      </div>
      {courses?.length > 0 && (
        <div className="border-t border-white/10">
          <div className="container-page py-8">
            <h3 className="mb-4 text-sm font-semibold">Our Courses</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_2fr_1fr]">
              {CATEGORY_TABS.map((t) => {
                const items = courses.filter((c) => c.category === t.key)
                if (!items.length) return null
                return (
                  <div key={t.key}>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wide text-brand">{t.label}</p>
                    <ul className={`space-y-1.5 text-sm text-white/70 ${items.length > 8 ? 'sm:columns-2 sm:gap-6 [&>li]:break-inside-avoid' : ''}`}>
                      {items.map((c) => (
                        <li key={c.slug}><Link to={`/courses/${c.slug}`} className="hover:text-brand">{c.title}</Link></li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {YEAR} {SITE.name}. All Rights Reserved.
      </div>
    </footer>
  )
}
