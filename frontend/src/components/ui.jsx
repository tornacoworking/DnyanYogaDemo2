import { Loader2, Star } from 'lucide-react'

export function Loading({ label = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center gap-2 py-10 text-sm text-gray-500" role="status">
      <Loader2 className="h-4 w-4 animate-spin" /> {label}
    </div>
  )
}

export function ErrorNote({ error }) {
  return (
    <p className="rounded-lg bg-red-50 px-4 py-3 text-center text-sm text-red-700" role="alert">
      {error?.message?.includes('Failed to fetch') || error?.name === 'TypeError'
        ? 'Could not reach the server. Please try again in a moment.'
        : error?.message || 'Something went wrong.'}
    </p>
  )
}

export function Stars({ value = 5, className = 'h-4 w-4' }) {
  return (
    <span className="inline-flex" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`${className} ${n <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
      ))}
    </span>
  )
}

/** Section wrapper with the centered title used on the home page. */
export function Section({ id, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`scroll-mt-20 py-10 sm:py-14 ${className}`}>
      <div className="container-page">
        {title && <h2 className="section-title">{title}</h2>}
        {subtitle && <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-gray-500">{subtitle}</p>}
        <div className={title ? 'mt-8' : ''}>{children}</div>
      </div>
    </section>
  )
}
