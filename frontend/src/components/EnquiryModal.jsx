import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'
import EnquiryForm from './EnquiryForm'

const EnquiryContext = createContext({ open: () => {} })

/** Any component can call: const { open } = useEnquiry(); open({ course: 'SAP FICO', source: 'brochure' }) */
export const useEnquiry = () => useContext(EnquiryContext)

export function EnquiryProvider({ children }) {
  const [state, setState] = useState(null)

  const open = useCallback((opts = {}) => setState({ title: 'Talk to a Career Counsellor', ...opts }), [])
  const close = useCallback(() => setState(null), [])
  const value = useMemo(() => ({ open }), [open])

  useEffect(() => {
    if (!state) return
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [state, close])

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      {state && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/60 p-4" onClick={close}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={state.title}
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 rounded-full p-1 text-gray-500 hover:bg-gray-100">
              <X className="h-5 w-5" />
            </button>
            <h2 className="mb-1 text-xl font-bold text-navy">{state.title}</h2>
            {state.course && <p className="mb-4 text-sm text-gray-500">{state.course}</p>}
            <EnquiryForm
              source={state.source || 'modal'}
              presetCourse={state.course || ''}
              onSuccess={() => state.onSuccess?.()}
            />
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  )
}
