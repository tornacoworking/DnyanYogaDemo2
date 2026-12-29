import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, BadgeCheck, ChevronDown, Download, ShieldCheck } from 'lucide-react'
import { api } from '../api'
import { useApi } from '../hooks/useApi'
import { FRESHER_PROJECT, SITE, placementImage } from '../content'
import EnquiryForm from '../components/EnquiryForm'
import { useEnquiry } from '../components/EnquiryModal'
import { Campuses, CareerPath, WhyChoose } from '../components/sections'
import { ErrorNote, Loading, Section } from '../components/ui'

export default function CourseDetail() {
  const { slug } = useParams()
  const { data, loading, error } = useApi(() => api.course(slug), [slug])

  useEffect(() => {
    if (data) document.title = `${data.summary.title} | AIS Global`
  }, [data])

  if (loading) return <Loading />
  if (error?.status === 404)
    return (
      <section className="container-page py-24 text-center">
        <h1 className="text-2xl font-bold text-navy">Course not found</h1>
        <Link to="/courses" className="btn-primary mt-6">Browse all courses</Link>
      </section>
    )
  if (error) return <div className="container-page py-16"><ErrorNote error={error} /></div>

  const { summary: c, overview, highlights, modules } = data

  return (
    <>
      <CourseHero course={c} overview={overview} />

      {highlights.length > 0 && (
        <Section title="What You Get">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.title} className="card p-5">
                <BadgeCheck className="h-7 w-7 text-brand" />
                <h3 className="mt-3 text-sm font-bold text-navy">{h.title}</h3>
                <p className="mt-1 text-xs text-gray-600">{h.description}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {modules.length > 0 && (
        <Section title="Course Curriculum" className="bg-cream" id="curriculum">
          <Curriculum modules={modules} course={c} />
        </Section>
      )}

      <CareerPath />

      <FresherProject />

      <Section title="Why Choose AIS Global?" className="bg-cream">
        <WhyChoose columns="sm:grid-cols-3 lg:grid-cols-6" />
      </Section>

      <Section title="Our Alumni Work At" subtitle="A few of our recent placements.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <img key={n} src={placementImage(n)} alt={`Placed student ${n}`} loading="lazy" className="w-full rounded-xl border border-orange-100 shadow-sm" />
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link to="/placements" className="btn-outline">See all placements <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </Section>

      <DemoCta course={c} />
    </>
  )
}

function CourseHero({ course, overview }) {
  const { open } = useEnquiry()
  const stats = [
    { value: 'Job Ready', label: 'Placement Support' },
    { value: '10,000+', label: 'Students Enrolled' },
    course.duration && { value: course.duration, label: 'Duration' },
    { value: SITE.rating, label: 'Reviews' },
  ].filter(Boolean)

  return (
    <section className="bg-gradient-to-b from-cream to-white">
      <div className="container-page grid gap-8 py-10 lg:grid-cols-[1.4fr_0.8fr] lg:py-14">
        <div>
          <nav aria-label="Breadcrumb" className="mb-3 text-xs text-gray-500">
            <Link to="/" className="hover:text-brand">Home</Link> / <Link to="/courses" className="hover:text-brand">Courses</Link> / <span className="text-navy">{course.title}</span>
          </nav>
          <h1 className="text-3xl font-extrabold leading-tight text-navy sm:text-4xl">{course.title}</h1>
          {overview && <p className="mt-4 max-w-2xl text-base text-gray-700">{overview}</p>}

          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-orange-100 bg-white p-3 text-center shadow-sm">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-lg font-extrabold text-brand">{s.value}</dd>
                <dd className="text-xs text-gray-500">{s.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="btn-primary" onClick={() => open({ title: 'Download Curriculum', course: course.title, source: 'course-curriculum' })}>
              Download Curriculum <Download className="h-4 w-4" />
            </button>
            <button type="button" className="btn-outline" onClick={() => open({ title: 'Book a Free Demo Class', course: course.title, source: 'course-demo' })}>
              Book a free demo
            </button>
          </div>
        </div>

        <div className="card p-5 shadow-xl">
          <h2 className="mb-4 text-lg font-bold text-navy">Enquire about this course</h2>
          <EnquiryForm source="course-page" presetCourse={course.title} />
        </div>
      </div>
    </section>
  )
}

function Curriculum({ modules, course }) {
  const [openIdx, setOpenIdx] = useState(0)
  const { open } = useEnquiry()

  return (
    <div className="mx-auto max-w-3xl">
      <div className="space-y-3">
        {modules.map((m, i) => {
          const isOpen = openIdx === i
          return (
            <div key={m.title} className="card overflow-hidden">
              <h3>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpenIdx(isOpen ? -1 : i)} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left">
                  <span className="font-bold text-navy">{m.title}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-brand transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>
              </h3>
              {isOpen && (
                <ul className="space-y-3 border-t border-orange-100 px-5 py-4">
                  {m.topics.map((t) => (
                    <li key={t.title} className="text-sm">
                      <p className="font-semibold text-navy">{t.title}</p>
                      <p className="text-gray-600">{t.description}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>
      <div className="mt-6 text-center">
        <button type="button" className="btn-primary" onClick={() => open({ title: 'Download Curriculum', course: course.title, source: 'course-curriculum' })}>
          Download Curriculum <Download className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

function FresherProject() {
  const f = FRESHER_PROJECT
  return (
    <Section>
      <div className="overflow-hidden rounded-3xl bg-navy text-white">
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-brand px-3 py-1 text-[11px] font-bold uppercase tracking-wide">{f.badge}</span>
            <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">{f.title}</h2>
            <p className="mt-2 text-white/80">{f.subtitle}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {f.points.map((p) => (
                <li key={p.title}>
                  <p className="font-semibold text-brand">{p.title}</p>
                  <p className="text-sm text-white/70">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white/5 p-5">
            <h3 className="font-bold">Experience certificate documents</h3>
            <ul className="mt-3 grid gap-x-4 gap-y-1.5 text-sm text-white/80 sm:grid-cols-2">
              {f.documents.map((d) => (
                <li key={d} className="flex items-start gap-2"><BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {d}</li>
              ))}
            </ul>
            <h3 className="mt-5 flex items-center gap-2 font-bold"><ShieldCheck className="h-5 w-5 text-brand" /> Verification</h3>
            <p className="mt-1 text-sm text-white/80">{f.verification.join(' · ')}</p>
          </div>
        </div>
      </div>
    </Section>
  )
}

function DemoCta({ course }) {
  return (
    <Section title="Register for Free Demo Classes" subtitle="Talk to our counsellors and visit a campus.">
      <div className="mx-auto mb-8 max-w-md card p-5">
        <EnquiryForm source="course-demo-form" presetCourse={course.title} submitLabel="Register for Free Demo" />
        <p className="mt-3 text-center text-xs text-gray-500">Or call our counsellors: <a href={SITE.phoneHref} className="font-semibold text-brand">{SITE.phoneDisplay}</a></p>
      </div>
      <Campuses />
    </Section>
  )
}
