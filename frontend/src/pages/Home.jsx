import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Building2, ChevronLeft, ChevronRight, Download, GraduationCap, Trophy, Users } from 'lucide-react'
import { api } from '../api'
import { useApi } from '../hooks/useApi'
import { CATEGORY_TABS, SITE, placementImage } from '../content'
import { HIRING_LOGOS, PLACED_STUDENTS, alumniLogo, formatLpa } from '../placements'
import CourseCard from '../components/CourseCard'
import EnquiryForm from '../components/EnquiryForm'
import { useEnquiry } from '../components/EnquiryModal'
import heroGirl from '../assets/hero-girl.png'
import lotusOutline from '../assets/lotus-outline.png'
import { Campuses, CareerPath, GetInTouch, WhyChoose } from '../components/sections'
import { ErrorNote, Loading, Section, Stars } from '../components/ui'

export default function Home() {
  const { data: stats } = useApi(() => api.stats(), [])
  const stat = (key) => stats?.find((s) => s.key === key)

  return (
    <>
      <Hero rating={stat('rating')?.value ?? SITE.rating} />
      <HiringBar placed={stat('placed')} />
      <StatsBand stats={stats} />
      <PopularCourses />

      <section id="about" className="scroll-mt-20 py-10 sm:py-14">
        <div className="container-page grid gap-6 lg:grid-cols-[1fr_1.1fr_0.9fr]">
          <div id="stories" className="scroll-mt-24">
            <h2 className="mb-4 border-l-4 border-brand pl-3 text-xl font-bold text-navy">Placed Student Stories</h2>
            <Stories />
          </div>
          <div>
            <h2 className="mb-4 border-l-4 border-brand pl-3 text-xl font-bold text-navy">Why Choose AIS Global?</h2>
            <WhyChoose columns="sm:grid-cols-3" compact />
          </div>
          <Mission />
        </div>
      </section>

      <CareerPath />

      <section className="py-10 sm:py-14">
        <div className="container-page grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Reviews rating={stat('rating')?.value ?? SITE.rating} />
          <Trainers />
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="container-page grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="mb-4 text-xl font-bold text-navy">Our Campuses</h2>
            <Campuses />
          </div>
          <div className="lg:pt-10">
            <GetInTouch source="home-contact" />
          </div>
        </div>
      </section>
    </>
  )
}

/* ------------------------------------------------------------------ hero */

function Hero({ rating }) {
  const { open } = useEnquiry()

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream to-white">
      <div className="container-page grid items-center gap-8 py-8 md:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_0.9fr] lg:py-12">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight text-navy sm:text-5xl">
            Your Trusted
            <span className="block text-brand">SAP &amp; IT Training</span>
            Institute
          </h1>
          <p className="mt-4 max-w-md text-base text-gray-700">
            Build in-demand skills. Get career-ready.
            <br />
            Transform your career with AIS Global.
          </p>

          <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Technologies we teach">
            <li className="rounded bg-sky-600 px-2 py-0.5 text-lg font-extrabold italic text-white">SAP</li>
            <li className="font-semibold text-red-600">Java</li>
            <li className="font-semibold text-sky-500">React</li>
            <li className="text-lg font-bold text-gray-800">aws</li>
            <li className="font-semibold text-blue-700">Python</li>
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm">
              <span className="text-lg font-bold text-blue-600">G</span>
              <span className="text-sm font-bold text-navy">{rating}/5</span>
              <Stars value={5} className="h-3.5 w-3.5" />
              <span className="text-[11px] text-gray-500">({SITE.reviewCount} Reviews)</span>
            </div>
            <button type="button" className="btn-primary" onClick={() => open({ title: 'Download Brochure', source: 'hero-brochure' })}>
              Download Brochure <Download className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Hero artwork: images live in src/assets (bundled by Vite) */}
        <div className="relative mx-auto hidden h-[calc(26rem+10px)] w-full max-w-sm items-end justify-center md:flex lg:-translate-x-[28px]">
          <img src={lotusOutline} alt="" aria-hidden="true" className="pointer-events-none absolute bottom-[22px] left-1/2 z-0 w-[calc(125%+55px)] max-w-none -translate-x-1/2 select-none opacity-80" />
          <img src={heroGirl} alt="Smiling student holding a book" className="relative z-10 max-h-full object-contain" />
        </div>

        <div className="card relative p-5 shadow-xl md:col-span-2 lg:col-span-1">
          <h2 className="mb-4 text-lg font-bold leading-snug text-navy">
            Let's talk about
            <br />
            your career growth!
          </h2>
          <EnquiryForm source="hero" />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ hiring + stats */

function HiringBar({ placed }) {
  return (
    <div className="container-page -mt-2">
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-cream px-4 py-4 shadow-sm md:flex-row md:justify-between md:px-8">
        <div className="text-center md:text-left">
          <p className="text-3xl font-extrabold text-brand">{placed?.value ?? '5000+'}</p>
          <p className="text-xs text-gray-600">{placed?.label ?? 'Learners Placed'}</p>
        </div>
        <ul className="flex flex-1 flex-wrap items-center justify-center gap-x-8 gap-y-3 md:border-l md:border-orange-200 md:pl-8" aria-label="Companies hiring our learners">
          {HIRING_LOGOS.map((c) => (
            <li key={c.name}>
              <img src={alumniLogo(c.id)} alt={c.name} loading="lazy" className="h-10 w-auto max-w-[7.5rem] object-contain mix-blend-multiply" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const statIcons = { companies: Building2, 'highest-package': Trophy, alumni: Users, trained: GraduationCap }

function StatsBand({ stats }) {
  const keys = ['companies', 'highest-package', 'alumni', 'trained']
  const items = keys.map((k) => stats?.find((s) => s.key === k)).filter(Boolean)

  return (
    <div className="container-page mt-6">
      <div className="grid overflow-hidden rounded-2xl bg-cream shadow-sm lg:grid-cols-[1fr_1.2fr]">
        <div className="grid grid-cols-2 divide-orange-200 sm:grid-cols-4 lg:divide-x">
          {items.map((s) => {
            const Icon = statIcons[s.key]
            return (
              <div key={s.key} className="flex flex-col items-center justify-center gap-1 p-5 text-center">
                <Icon className="h-8 w-8 text-brand" />
                <p className="text-xl font-extrabold text-navy">{s.value}</p>
                <p className="text-xs text-gray-600">{s.label}</p>
              </div>
            )
          })}
        </div>
        <PlacementSlider />
      </div>
    </div>
  )
}

function PlacementSlider() {
  const slides = Array.from({ length: 8 }, (_, i) => i + 1)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4000)
    return () => clearInterval(t)
  }, [paused, slides.length])

  const go = (d) => setIndex((i) => (i + d + slides.length) % slides.length)

  return (
    <div className="relative min-h-56 bg-navy" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <img key={index} src={placementImage(slides[index])} alt={`Placed student ${slides[index]}`} className="h-full max-h-64 w-full object-contain" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-sm font-semibold text-white">
        Placements at AIS Global
      </div>
      <div className="absolute bottom-3 right-3 flex gap-2">
        <button type="button" onClick={() => go(-1)} aria-label="Previous placement" className="rounded-full bg-white/90 p-1.5 text-brand hover:bg-white"><ChevronLeft className="h-4 w-4" /></button>
        <button type="button" onClick={() => go(1)} aria-label="Next placement" className="rounded-full bg-brand p-1.5 text-white hover:bg-brand-dark"><ChevronRight className="h-4 w-4" /></button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ courses */

function PopularCourses() {
  const [tab, setTab] = useState(CATEGORY_TABS[0].key)
  const { data, loading, error } = useApi(() => api.courses({ category: tab, featured: true }), [tab])

  return (
    <Section title="Our Popular Courses">
      <div className="-mt-2 mb-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Course categories">
        {CATEGORY_TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-md px-4 py-1.5 text-xs font-semibold transition ${tab === t.key ? 'bg-brand text-white' : 'text-gray-700 hover:bg-brand-soft'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading && <Loading />}
      {error && <ErrorNote error={error} />}
      {data && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
      )}

      <div className="mt-6 text-center">
        <Link to="/courses" className="btn-outline">
          View all courses <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ stories, mission */

// Real placed students from https://dnyanyoga.com/placements/ (the site publishes no testimonial quotes),
// shown highest package first.
const FEATURED_PLACED = PLACED_STUDENTS.filter((p) => p.package).sort((a, b) => b.package - a.package).slice(0, 6)

function Stories() {
  const [i, setI] = useState(0)
  const t = FEATURED_PLACED[i % FEATURED_PLACED.length]

  return (
    <div className="card p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-lg font-bold text-brand">
          {t.name.replace(/^(Mrs|Mr|Ms)\.?\s*/i, '').charAt(0)}
        </span>
        <div>
          <p className="font-bold text-navy">{t.name}</p>
          <p className="text-xs text-gray-500">Placed at {t.company}</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-gray-700">
        Package: <span className="text-2xl font-extrabold text-brand">{formatLpa(t.package)}</span>
      </p>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-1.5">
          {FEATURED_PLACED.map((p, n) => (
            <button key={p.name} type="button" aria-label={`Story ${n + 1}`} onClick={() => setI(n)} className={`h-2 w-2 rounded-full ${n === i % FEATURED_PLACED.length ? 'bg-brand' : 'bg-gray-300'}`} />
          ))}
        </div>
        <Link to="/placements" className="text-xs font-semibold text-brand hover:underline">View all placements</Link>
      </div>
    </div>
  )
}

function Mission() {
  const { open } = useEnquiry()
  return (
    <div className="flex flex-col justify-center rounded-2xl bg-gradient-to-br from-orange-100 to-orange-50 p-6">
      <h2 className="text-3xl font-extrabold leading-tight text-navy">
        Your Career
        <span className="block text-brand">Our Mission</span>
      </h2>
      <p className="mt-3 text-sm text-gray-600">From first class to first offer letter, we stay with you.</p>
      <button type="button" className="btn-primary mt-5 self-start text-xs" onClick={() => open({ title: 'Talk to a Career Counsellor', source: 'mission' })}>
        Talk to a Career Counsellor <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ reviews, trainers */

function Reviews({ rating }) {
  return (
    <div>
      <h2 className="mb-4 text-xl font-bold text-navy">Our Google Reviews</h2>
      <div className="card flex items-center gap-4 p-5">
        <div>
          <p className="text-4xl font-extrabold text-navy">{rating}</p>
          <Stars value={5} className="h-4 w-4" />
          <p className="mt-1 text-xs text-gray-500">Based on {SITE.reviewCount} Reviews</p>
        </div>
        <p className="flex-1 text-xs italic text-gray-600">“Excellent training and amazing support from the team!”</p>
      </div>
    </div>
  )
}

function Trainers() {
  const { data, loading, error } = useApi(() => api.trainers(), [])
  return (
    <div>
      <h2 className="mb-4 text-xl font-bold text-navy">Our Expert Trainers</h2>
      {loading && <Loading />}
      {error && <ErrorNote error={error} />}
      {data && (
        <div className="grid gap-3 sm:grid-cols-3">
          {data.map((t) => (
            <div key={t.name} className="card flex flex-col items-center p-4 text-center">
              {t.photoUrl ? (
                <img src={t.photoUrl} alt={t.name} className="h-16 w-16 rounded-full object-cover" />
              ) : (
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft text-xl font-bold text-brand">{t.name.replace(/^(Mr|Ms|Mrs|Dr)\.?\s+/, '').charAt(0)}</span>
              )}
              <p className="mt-2 text-sm font-bold text-navy">{t.name}</p>
              <p className="text-xs text-gray-500">{t.role}</p>
              <p className="text-xs text-gray-500">{t.experience}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
