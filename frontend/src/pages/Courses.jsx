import { useEffect, useState } from 'react'
import { api } from '../api'
import { useApi } from '../hooks/useApi'
import { CATEGORY_TABS } from '../content'
import CourseCard from '../components/CourseCard'
import { ErrorNote, Loading, Section } from '../components/ui'

export default function Courses() {
  const [tab, setTab] = useState('ALL')
  const { data, loading, error } = useApi(() => api.courses(tab === 'ALL' ? {} : { category: tab }), [tab])

  useEffect(() => {
    document.title = 'Courses | AIS Global'
  }, [])

  return (
    <Section title="All Courses" subtitle="SAP, Full Stack, Data & AI and Cloud training with placement support.">
      <div className="mb-6 flex flex-wrap justify-center gap-2" role="tablist">
        {[{ key: 'ALL', label: 'All' }, ...CATEGORY_TABS].map((t) => (
          <button key={t.key} type="button" role="tab" aria-selected={tab === t.key} onClick={() => setTab(t.key)}
            className={`rounded-md px-4 py-1.5 text-xs font-semibold transition ${tab === t.key ? 'bg-brand text-white' : 'text-gray-700 hover:bg-brand-soft'}`}>
            {t.label}
          </button>
        ))}
      </div>
      {loading && <Loading />}
      {error && <ErrorNote error={error} />}
      {data && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.map((c) => <CourseCard key={c.slug} course={c} />)}
        </div>
      )}
    </Section>
  )
}
