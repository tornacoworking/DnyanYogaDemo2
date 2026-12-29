import { Link } from 'react-router-dom'
import { GraduationCap, Mail, Phone } from 'lucide-react'
import { SITE } from '../content'
import { WhatsAppIcon } from './icons'
import { useEnquiry } from './EnquiryModal'

/** Round WhatsApp button + the pill-shaped quick action bar fixed to the bottom of every page. */
export default function FloatingActions() {
  const { open } = useEnquiry()
  const item = 'flex flex-1 items-center justify-center gap-2 px-2 py-3 text-xs font-semibold text-white transition hover:bg-white/10 sm:text-sm'

  return (
    <>
      <a
        href={SITE.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-24 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 sm:right-6 sm:h-14 sm:w-14"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>

      <nav
        aria-label="Quick actions"
        className="fixed bottom-3 left-1/2 z-40 flex w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 items-stretch divide-x divide-white/30 overflow-hidden rounded-full bg-brand shadow-xl"
      >
        <Link to="/courses" className={item}>
          <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" /> Courses
        </Link>
        <a href={SITE.phoneHref} className={item}>
          <Phone className="h-4 w-4 sm:h-5 sm:w-5" /> Call
        </a>
        <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className={item}>
          <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5" /> WhatsApp
        </a>
        <button type="button" className={item} onClick={() => open({ title: 'Enquire Now', source: 'bottom-bar' })}>
          <Mail className="h-4 w-4 sm:h-5 sm:w-5" /> Enquire
        </button>
      </nav>
    </>
  )
}
