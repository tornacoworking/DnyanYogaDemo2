import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, Clock, Download } from 'lucide-react'
import { useEnquiry } from './EnquiryModal'

const banners = {
  SAP: 'from-sky-100 via-white to-orange-50',
  FULL_STACK: 'from-indigo-100 via-white to-sky-50',
  DATA_AI: 'from-emerald-100 via-white to-teal-50',
  CLOUD_MORE: 'from-amber-100 via-white to-orange-50',
}

const badge = { SAP: 'SAP', FULL_STACK: 'FULL STACK', DATA_AI: 'DATA & AI', CLOUD_MORE: 'CLOUD' }

export default function CourseCard({ course }) {
  const { open } = useEnquiry()

  function brochure() {
    if (course.brochureUrl) window.open(course.brochureUrl, '_blank', 'noopener')
    else open({ title: 'Download Brochure', course: course.title, source: 'brochure' })
  }

  return (
    <article className="card flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${banners[course.category] ?? banners.SAP}`}>
        {course.imageUrl ? (
          <img src={course.imageUrl} alt="" className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <span className={`rounded-md px-3 py-1 text-xl font-extrabold tracking-wide text-white ${course.category === 'SAP' ? 'bg-sky-600 italic' : 'bg-navy'}`}>
            {badge[course.category] ?? 'COURSE'}
          </span>
        )}
        {course.nextBatch && (
          <span className="absolute right-2 top-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold text-white">Next Batch: {course.nextBatch}</span>
        )}
        {course.seatsLeft && (
          <span className="absolute left-2 top-2 rounded-full bg-navy px-2 py-0.5 text-[10px] font-semibold text-white">{course.seatsLeft}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-bold text-navy">{course.title}</h3>
        {course.shortDescription && <p className="mt-1 text-xs text-gray-500">{course.shortDescription}</p>}

        {(course.duration || course.batchType) && (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
            {course.duration && (
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-brand" /> {course.duration}</span>
            )}
            {course.batchType && (
              <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5 text-brand" /> {course.batchType}</span>
            )}
          </div>
        )}

        <div className="mt-auto flex gap-2 pt-4">
          <button type="button" onClick={brochure} className="btn-primary flex-1 !px-2 !py-2 text-[11px]">
            Download Brochure <Download className="h-3 w-3" />
          </button>
          <Link to={`/courses/${course.slug}`} className="btn-outline flex-1 !px-2 !py-2 text-[11px]">
            Know More <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </article>
  )
}
