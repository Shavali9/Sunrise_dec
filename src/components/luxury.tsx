import { t } from '../i18n'
import { LanguageSwitch } from './language-switch'
import { CalendarPlus, CaretDown, Crown, List, Phone, Siren, UserCircle, WhatsappLogo } from '@phosphor-icons/react'
import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { Link } from '../router'
import { Logo } from './ui/logo'
import { SiteFooter } from './chrome'
import { MegaNav, MobileDrawer } from './nav'
import { GROUP_TEL, GROUP_PHONE, GROUP_WA } from '../content'
import { cn } from '../lib/cn'

/** Shared building blocks for every page: layout constants, label, text link, header, action dock and page frame. */
export const wrap = 'mx-auto w-full max-w-[80rem] px-6 md:px-10'
export const section = 'py-24 md:py-36'

/** Small numbered label. The number is decorative; the words carry the meaning. */
export function Label({ n, children }: { n?: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-4 text-[0.75rem] font-bold uppercase tracking-[.22em] text-peacock">
      {n && <span aria-hidden className="tabular-nums text-chrome">{n}</span>}
      <span aria-hidden className="h-px w-10 bg-sand" />
      {children}
    </p>
  )
}

export const P = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn('max-w-[60ch] text-[1.0625rem] leading-[1.8] text-muted', className)}>{children}</p>
)

/** Text link: the underline sits under the words (not the whole box), a faint rule at rest that draws in solid on hover or focus, and an arrow that nudges forward. Follows skiper-ui Link002. */
export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  const link = (
    <a
      href={to.startsWith('#') ? to : `#${to}`}
      className="group inline-flex min-h-12 items-center gap-2 text-[0.9688rem] font-bold text-ink transition-colors hover:text-peacock-600 focus-visible:text-peacock-600"
    >
      <span className="relative pb-1 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.4,0,0.2,1)] before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-current before:opacity-25 group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 motion-reduce:after:transition-none">{children}</span>
      <svg aria-hidden viewBox="0 0 10 10" fill="none" className="size-[0.6em] shrink-0 -translate-y-0.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none">
        <path d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  )
  // The router lives in the URL hash, so an in-page anchor must scroll instead of navigating.
  if (!to.startsWith('#')) return link
  return (
    <span onClick={(e) => {
      e.preventDefault()
      document.getElementById(to.slice(1))?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    }}>{link}</span>
  )
}

/* ───────────────────────── Header ───────────────────────── */

function UtilityBar() {
  return (
    <div className="utility hidden border-b border-line/60 text-[0.8125rem] font-bold text-ink lg:block">
      <div className={cn(wrap, 'flex h-10 items-center justify-between')}>
        <a href={`tel:${GROUP_TEL}`} className="inline-flex items-center gap-2 text-alert hover:underline"><Siren size={16} weight="bold" aria-hidden /> {t('Emergency 24×7')} · {GROUP_PHONE}</a>
        <div className="flex items-center gap-6">
          <LanguageSwitch />
          <a href={GROUP_WA} className="inline-flex items-center gap-1.5 hover:text-peacock-600"><WhatsappLogo size={16} weight="bold" aria-hidden /> {t('WhatsApp')}</a>
          <Link to="/feedback" className="hover:text-peacock-600">{t('Feedback & grievance')}</Link>
          <Link to="/patient-login" className="inline-flex items-center gap-1.5 hover:text-peacock-600"><UserCircle size={16} weight="bold" aria-hidden /> {t('Patient login')}</Link>
        </div>
      </div>
    </div>
  )
}

/** `overlay`: sits on top of a full-screen hero with white type, and turns into the normal white bar once the page scrolls. */
export function Header({ overlay, teal }: { overlay?: boolean; teal?: boolean }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    if (!overlay) return
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [overlay])
  // `teal` keeps a solid brand-teal bar, with the same white type, at every scroll position.
  const dark = !!teal || (!!overlay && !scrolled)
  // Stable, so re-rendering on a language change does not reset the open menu's focus.
  const close = useCallback(() => setOpen(false), [])
  return (
    <header data-tone={dark ? 'dark' : 'light'} className={cn('z-[70] border-b transition-colors duration-300', overlay ? 'fixed inset-x-0 top-0' : 'sticky top-0', teal && 'bg-peacock', dark ? (teal ? 'border-white/20' : 'border-transparent') : 'border-white/50 shadow-[0_0.5rem_2rem_-1rem_rgba(35,31,32,.25)]')}>
      {/* The frosted glass is its own layer, not the header's: a backdrop-filter on the header itself would stop the open menu panels (its children) from frosting the page behind them. */}
      <div aria-hidden className={cn('pointer-events-none absolute inset-0 -z-10 bg-white/60 backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-300', dark && 'opacity-0')} />
      <UtilityBar />
      <div className={cn(wrap, 'header-row flex flex-wrap items-center gap-x-10 md:pt-3 xl:h-[5.5rem] xl:flex-nowrap xl:pt-0')}>
        <Link to="/" aria-label={t('Sunrise Group of Hospitals, home')} className="shrink-0 py-4 xl:py-0"><Logo variant={dark ? 'white' : 'color'} className="h-14 xl:h-[4.25rem]" /></Link>
        <MegaNav className="header-nav order-last hidden w-full border-t border-line md:block xl:order-none xl:w-auto xl:border-0 [@media(max-height:520px)]:!hidden" />
        <div className="header-tools ml-auto flex items-center gap-3 py-3 xl:py-0">
          <LanguageSwitch className="lang-tablet hidden text-[0.8125rem] font-bold md:flex lg:hidden [@media(max-height:520px)]:!hidden" />
          <Link to="/book" className="book-btn hidden h-12 items-center gap-2 whitespace-nowrap rounded-full bg-peacock px-6 font-bold text-white transition hover:bg-peacock-600 sm:inline-flex">
            <CalendarPlus size={18} weight="bold" aria-hidden /> {t('Book Appointment')}
          </Link>
          <button type="button" onClick={() => setOpen(true)} aria-label={t('Open menu')} aria-haspopup="dialog" className="menu-btn flex h-12 w-12 items-center justify-center rounded-full hover:bg-mist md:hidden [@media(max-height:520px)]:!flex"><List size={24} weight="bold" /></button>
        </div>
      </div>
      <MobileDrawer open={open} onClose={close} />
    </header>
  )
}

/* ───────────────────────── Always-present action dock ───────────────────────── */

/**
 * Client brief: Appointment, Sunrise Select sign-up and click-to-call must be visible on every page, at all times.
 * It is a docked bar, not a modal: it never blocks reading, never steals focus, and can be minimised to a single button
 * that stays on screen. On phones it becomes a three-button bar along the bottom edge.
 */
export function ActionDock() {
  const [min, setMin] = useState(false)
  const item = 'inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap px-5 text-[0.875rem] font-bold'
  return (
    <>
      <div role="region" aria-label={t('Quick actions')} className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-3 border-t border-line bg-white shadow-[0_-0.5rem_1.5rem_-0.75rem_rgba(35,31,32,.18)] lg:hidden">
        <Link to="/book" className={cn(item, 'bg-peacock text-white')}><CalendarPlus size={18} weight="bold" aria-hidden /> {t('Book')}</Link>
        <Link to="/select" className={cn(item, 'text-ink')}><Crown size={18} weight="bold" aria-hidden /> {t('Select')}</Link>
        <a href={`tel:${GROUP_TEL}`} className={cn(item, 'text-ink')}><Phone size={18} weight="bold" aria-hidden /> {t('Call')}</a>
      </div>

      <div role="region" aria-label={t('Quick actions')} className="fixed bottom-6 right-6 z-[60] hidden lg:block">
        {min ? (
          <button onClick={() => setMin(false)} aria-label={t('Show quick actions')} className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white shadow-[0_0.75rem_2rem_-0.5rem_rgba(35,31,32,.5)] hover:bg-ink-2"><CalendarPlus size={22} weight="bold" aria-hidden /></button>
        ) : (
          <div className="flex items-stretch overflow-hidden rounded-full border border-line bg-white shadow-[0_0.75rem_2rem_-0.625rem_rgba(35,31,32,.35)]">
            <Link to="/book" className={cn(item, 'bg-peacock text-white hover:bg-peacock-600')}><CalendarPlus size={18} weight="bold" aria-hidden /> {t('Book Appointment')}</Link>
            <Link to="/select" className={cn(item, 'border-l border-line text-ink hover:bg-mist')}><Crown size={18} weight="bold" aria-hidden className="text-chrome" /> {t('Sunrise Select')}</Link>
            <a href={`tel:${GROUP_TEL}`} className={cn(item, 'border-l border-line text-ink hover:bg-mist')}><Phone size={18} weight="bold" aria-hidden /> {t('Call')}</a>
            <button onClick={() => setMin(true)} aria-label={t('Minimise quick actions')} className="flex w-11 items-center justify-center border-l border-line text-muted hover:bg-mist hover:text-ink"><CaretDown size={16} weight="bold" aria-hidden /></button>
          </div>
        )}
      </div>
    </>
  )
}


export type Opt = string | { value: string; label: string }
// The "nothing chosen" wording for each filter; "All hospital / location" is not English.
const anyLabel: Record<string, string> = { Speciality: 'All specialities', Subspeciality: 'All subspecialities', 'Hospital / location': 'All hospitals', 'Treatment or procedure': 'All treatments', 'Language spoken': 'All languages' }

/** Labelled native select. Options are plain strings or {value,label}. */
export function Select({ id, label, value, onChange, options, disabled, hint, any, error }: { id: string; label: string; value: string; onChange: (v: string) => void; options: Opt[]; disabled?: boolean; hint?: string; any?: string; error?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">{t(label)}</label>
      <select id={id} value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined} className="h-12 w-full rounded-none border border-line bg-white px-4 text-[0.9375rem] font-semibold text-ink focus:border-peacock-600 disabled:bg-mist disabled:text-muted">
        <option value="">{any ?? (disabled ? t('Any') : t(anyLabel[label] ?? 'All'))}</option>
        {options.map((o) => typeof o === 'string' ? <option key={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-[0.75rem] text-muted">{t(hint)}</p>}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 text-[0.8125rem] font-bold text-alert">{error}</p>}
    </div>
  )
}

/** Shared page frame for every Luxury Corporate page: header, footer and the always-present dock. */
export function LuxuryFrame({ children, overlay, teal }: { children: ReactNode; overlay?: boolean; teal?: boolean }) {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:p-3 focus:font-bold">{t('Skip to content')}</a>
      <Header overlay={overlay} teal={teal} />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <SiteFooter />
      <ActionDock />
    </>
  )
}

