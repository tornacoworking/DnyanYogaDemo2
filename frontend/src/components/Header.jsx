import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { api } from '../api'
import { useApi } from '../hooks/useApi'
import { useEnquiry } from './EnquiryModal'
import { SITE } from '../content'

const links = [
  { to: '/placements', label: 'Placements' },
  { to: '/#about', label: 'About' },
  { to: '/#stories', label: 'Success Stories' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { open } = useEnquiry()
  const { data: courses } = useApi(() => api.courses(), [])

  const byCategory = (key) => courses?.filter((c) => c.category === key) ?? []

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex shrink-0 items-center" aria-label={`${SITE.name} home`}>
          <img src="/images/logo.png" alt={SITE.name} className="h-11 w-auto" />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          <div className="relative" onMouseEnter={() => setMenuOpen(true)} onMouseLeave={() => setMenuOpen(false)}>
            <button
              type="button"
              className="btn-dark !rounded-xl !px-4 !py-2 text-xs"
              aria-expanded={menuOpen}
              aria-haspopup="true"
              onClick={() => setMenuOpen((o) => !o)}
            >
              Explore Courses <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {menuOpen && (
              <div className="absolute left-0 top-full z-50 pt-2">
                <div className="grid w-[52rem] grid-cols-4 gap-6 rounded-2xl border border-orange-100 bg-white p-5 shadow-xl">
                  <CourseColumn title="SAP Courses" items={byCategory('SAP')} onPick={() => setMenuOpen(false)} />
                  <CourseColumn title="Full Stack" items={byCategory('FULL_STACK')} onPick={() => setMenuOpen(false)} />
                  <CourseColumn title="Data Science & AI" items={byCategory('DATA_AI')} onPick={() => setMenuOpen(false)} />
                  <CourseColumn title="Cloud & More" items={byCategory('CLOUD_MORE')} onPick={() => setMenuOpen(false)} />
                </div>
              </div>
            )}
          </div>
          {links.map((l) => (
            <NavLink key={l.label} to={l.to} className="text-xs font-medium text-gray-700 transition hover:text-brand">
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" className="btn-primary hidden !px-4 !py-2 text-xs sm:inline-flex" onClick={() => open({ title: 'Get Career Guidance', source: 'header' })}>
            Get Career Guidance <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button type="button" className="rounded-lg p-2 text-navy lg:hidden" aria-label="Toggle menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen((o) => !o)}>
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-orange-100 bg-white lg:hidden">
          <div className="container-page space-y-4 py-4">
            <Link to="/courses" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold text-navy">
              All Courses
            </Link>
            {links.map((l) => (
              <Link key={l.label} to={l.to} onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-gray-700">
                {l.label}
              </Link>
            ))}
            <button type="button" className="btn-primary w-full" onClick={() => { setMobileOpen(false); open({ title: 'Get Career Guidance', source: 'header' }) }}>
              Get Career Guidance <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

function CourseColumn({ title, items, onPick }) {
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-wide text-brand">{title}</p>
      <ul className="space-y-1.5">
        {items.map((c) => (
          <li key={c.slug}>
            <Link to={`/courses/${c.slug}`} onClick={onPick} className="block text-sm text-gray-700 hover:text-brand">
              {c.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
