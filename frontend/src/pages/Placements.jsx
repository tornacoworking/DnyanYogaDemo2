import { useEffect } from 'react'
import { PLACEMENT_COUNT, placementImage } from '../content'
import {
  ALUMNI_LOGO_IDS, PLACED_STUDENTS, PLACEMENTS_COPY, RECRUITER_COUNT, alumniLogo, formatPackage, recruiterImage,
} from '../placements'
import { Section } from '../components/ui'

export default function Placements() {
  useEffect(() => {
    document.title = 'Placements | AIS Global'
  }, [])

  return (
    <>
      <Section title={PLACEMENTS_COPY.banner} subtitle={PLACEMENTS_COPY.intro}>
        <p className="mx-auto -mt-4 mb-8 max-w-2xl text-center text-sm font-semibold text-brand">{PLACEMENTS_COPY.stat}</p>

        <h2 className="mb-4 text-center text-xl font-bold text-navy">{PLACEMENTS_COPY.heading}</h2>
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="bg-navy text-xs uppercase tracking-wide text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Candidate Name</th>
                <th scope="col" className="px-4 py-3 font-semibold">Company Name</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Package</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-orange-100">
              {PLACED_STUDENTS.map((s) => (
                <tr key={s.name} className="odd:bg-white even:bg-cream/60">
                  <td className="px-4 py-2.5 font-medium text-navy">{s.name}</td>
                  <td className="px-4 py-2.5 text-gray-700">{s.company}</td>
                  <td className="px-4 py-2.5 text-right font-semibold text-gray-800">{formatPackage(s.package)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-center text-sm font-semibold text-gray-600">{PLACEMENTS_COPY.more}</p>
      </Section>

      <Section title="Placement Success Posters">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: PLACEMENT_COUNT }, (_, i) => i + 1).map((n) => (
            <img key={n} src={placementImage(n)} alt={`Placed student ${n}`} loading="lazy" className="w-full rounded-xl border border-orange-100 shadow-sm" />
          ))}
        </div>
      </Section>

      <Section title="Our Alumni Work At">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {ALUMNI_LOGO_IDS.map((n) => (
            <div key={n} className="flex items-center justify-center rounded-lg border border-orange-100 bg-white p-2">
              <img src={alumniLogo(n)} alt="Company where our alumni work" loading="lazy" className="h-14 w-full object-contain" />
            </div>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {Array.from({ length: RECRUITER_COUNT }, (_, i) => i + 1).map((n) => (
            <div key={n} className="flex items-center justify-center rounded-lg border border-orange-100 bg-white p-2">
              <img src={recruiterImage(n)} alt="Recruiting company" loading="lazy" className="h-14 w-full object-contain" />
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
