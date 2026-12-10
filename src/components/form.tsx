import { CheckCircle, WarningCircle } from '@phosphor-icons/react'
import { useEffect, useRef, type ReactNode } from 'react'

/** Shared form pieces: field with label and error, consent tick, confirmation panel, validators. Used by every form. */
export const input = 'h-12 w-full border border-line bg-white px-4 text-[1rem] text-ink placeholder:text-muted/60 focus:border-peacock-600 focus-visible:outline-none aria-[invalid=true]:border-alert'

export function Field({ label, error, hint, optional, children, htmlFor }: { label: string; error?: string; hint?: string; optional?: boolean; children: ReactNode; htmlFor: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">
        {label}{optional && <span className="ml-2 font-normal normal-case tracking-normal text-muted/70">optional</span>}
      </label>
      {children}
      {hint && !error && <p id={`${htmlFor}-hint`} className="mt-1.5 text-[0.8125rem] text-muted">{hint}</p>}
      {error && <p id={`${htmlFor}-err`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[0.8125rem] font-bold text-alert"><WarningCircle size={15} weight="bold" aria-hidden />{error}</p>}
    </div>
  )
}

export const describe = (id: string, error?: string, hint?: string) => (error ? `${id}-err` : hint ? `${id}-hint` : undefined)
export const validPhone = (v: string) => /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, ''))
export const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

export function Consent({ id, checked, onChange, error, children }: { id: string; checked: boolean; onChange: (v: boolean) => void; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-[0.9375rem] leading-relaxed text-muted">
        <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className="mt-1 h-5 w-5 shrink-0 accent-[#006B80]" />
        <span>{children}</span>
      </label>
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[0.8125rem] font-bold text-alert"><WarningCircle size={15} weight="bold" aria-hidden />{error}</p>}
    </div>
  )
}

export const PrototypeNote = ({ children }: { children: ReactNode }) => (
  <p className="mt-6 border-l-2 border-chrome pl-4 text-[0.8438rem] leading-relaxed text-muted">{children}</p>
)

/** Moves focus to the confirmation so screen-reader and keyboard users land on the result. */
export function useFocusOnMount<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => { ref.current?.focus() }, [])
  return ref
}


export function Confirmation({ title, children, onReset, resetLabel = 'Submit another response' }: { title: string; children: ReactNode; onReset: () => void; resetLabel?: string }) {
  const ref = useFocusOnMount<HTMLDivElement>()
  return (
    <div ref={ref} tabIndex={-1} role="status" className="border border-line p-8 outline-none md:p-12">
      <CheckCircle size={36} weight="regular" aria-hidden className="text-peacock-600" />
      <h3 className="mt-5 text-[1.6rem] font-bold tracking-[-0.02em] text-ink">{title}</h3>
      {children}
      <button onClick={onReset} className="mt-8 min-h-11 font-bold text-peacock-600 underline">{resetLabel}</button>
    </div>
  )
}

