import { t } from '../i18n'
import { LanguageSwitch } from './language-switch'
import { ArrowUpRight, CalendarPlus, CaretDown, Crown, MapPin, Phone, X } from '@phosphor-icons/react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link } from '../router'
import { Logo } from './ui/logo'
import { Link002 } from './ui/skiper-ui/skiper40'
import { departments, GROUP_PHONE, GROUP_TEL, treatments } from '../content'
import { hospitals } from '../data'
import { cn } from '../lib/cn'

/**
 * Main navigation with mega menus (layout reference: 21st.dev mega-menu navbars, a full-width panel with a category rail,
 * link lists and a feature column; skiper-ui Link002 for the animated "view all" links).
 *  - Desktop and tablet (md and up): a bar of top-level items. Departments, Treatments, Hospitals and About open a full-width
 *    panel; the others are plain links. Opens on hover (mouse) or click/Enter/Space (touch, keyboard). Escape, an outside
 *    click, tabbing away or choosing a link closes it.
 *  - Phone: a full-screen drawer with accordions.
 * Every link goes somewhere that works: departments and treatments open the doctor finder pre-filtered, hospitals open the
 * booking form pre-filled, and About lists the pages built so far.
 */

type Top = { id?: 'dept' | 'treat' | 'hosp' | 'about'; label: string; to?: string }
export const topNav: Top[] = [
  { label: 'Find a doctor', to: '/doctors' },
  { id: 'dept', label: 'Departments' },
  { id: 'treat', label: 'Treatments' },
  { id: 'hosp', label: 'Hospitals' },
  { label: 'International patients', to: '/international' },
  { label: 'Health hub', to: '/health-hub' },
  { id: 'about', label: 'About' },
]

const doctorsIn = (slug: string) => `/doctors?dept=${slug}`
const treatDepts = departments.filter((d) => d.treatments.some((s) => treatments.some((t) => t.slug === s)))
const treatmentsOf = (deptSlug: string) => (departments.find((d) => d.slug === deptSlug)?.treatments ?? []).map((s) => treatments.find((t) => t.slug === s)).filter((t): t is NonNullable<typeof t> => !!t)
const mapsUrl = (town: string, address?: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address ?? `Sunrise Hospital ${town} Kerala`)}`

/** Pages built so far, grouped for the About panel and the phone drawer. */
export const aboutGroups: { title: string; links: { label: string; to: string; note?: string }[] }[] = [
  { title: 'About Sunrise', links: [
    { label: 'About Sunrise', to: '/about', note: 'Two decades of care in Kerala' },
    { label: 'Leadership and awards', to: '/about/leadership' },
    { label: 'Contact us', to: '/contact' },
  ] },
  { title: 'Initiatives and services', links: [
    { label: 'Leadership in Minimally Invasive Surgery', to: '/mis', note: 'Procedures, surgeons, education' },
    { label: 'Sunrise Select', to: '/select', note: 'Membership' },
    { label: 'Sunrise Pharmacy Network', to: '/pharmacy', note: 'Locations and home delivery' },
    { label: 'Feedback and grievance', to: '/feedback', note: 'Routed to your hospital’s team' },
  ] },
]

/* ------------------------------ panels ------------------------------ */

const PanelLink = ({ to, close, children, className }: { to: string; close: () => void; children: ReactNode; className?: string }) => (
  <Link to={to} onClick={close} className={cn('group flex min-h-11 items-center gap-2 py-2 text-[0.9375rem] font-bold text-ink/85 underline-offset-[0.4rem] decoration-chrome decoration-2 hover:text-peacock-600 hover:underline focus-visible:underline', className)}>{children}</Link>
)

const PanelHead = ({ label, title, text }: { label: string; title: string; text: string }) => (
  <div>
    <p className="text-[0.75rem] font-bold uppercase tracking-[.22em] text-peacock-600">{t(label)}</p>
    <p className="mt-4 max-w-[16ch] text-[1.6rem] font-bold leading-[1.15] tracking-[-0.02em] text-ink">{t(title)}</p>
    <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-relaxed text-muted">{t(text)}</p>
  </div>
)

function DeptPanel({ close }: { close: () => void }) {
  return (
    <div className="grid gap-8 md:grid-cols-[14rem_1fr] xl:grid-cols-[18rem_1fr] xl:gap-14">
      <div>
        <PanelHead label="Departments" title="Find care by speciality" text="Choose a speciality to see the Sunrise doctors in it." />
        <div className="mt-5"><Link002 href="#/doctors" className="inline-flex min-h-11 items-center pb-1 text-[0.9375rem] font-bold text-ink">{t('All doctors')}</Link002></div>
      </div>
      <ul className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
        {departments.map((d) => (
          <li key={d.slug} className="border-b border-line"><PanelLink to={doctorsIn(d.slug)} close={close}>{t(d.name)}</PanelLink></li>
        ))}
      </ul>
    </div>
  )
}

function TreatPanel({ close }: { close: () => void }) {
  const [active, setActive] = useState(treatDepts[0]?.slug ?? '')
  const dept = treatDepts.find((d) => d.slug === active) ?? treatDepts[0]
  const list = treatmentsOf(dept?.slug ?? '')
  return (
    <div className="grid gap-8 md:grid-cols-[15rem_1fr] xl:grid-cols-[18rem_16rem_1fr] xl:gap-12">
      <div className="hidden xl:block"><PanelHead label="Treatments" title="Explore treatments" text="Pick a speciality, then a treatment, to find the doctors who provide it." /></div>
      <ul aria-label={t('Specialities with treatments')} className="max-h-[22rem] overflow-y-auto border-line md:border-r md:pr-4">
        {treatDepts.map((d) => (
          <li key={d.slug}>
            <button type="button" aria-pressed={d.slug === active} onMouseEnter={() => setActive(d.slug)} onFocus={() => setActive(d.slug)} onClick={() => setActive(d.slug)}
              className={cn('flex min-h-11 w-full items-center justify-between gap-3 border-l-2 px-3 py-2 text-left text-[0.9375rem] font-bold transition', d.slug === active ? 'border-chrome bg-mist text-ink' : 'border-transparent text-muted hover:text-ink')}>
              <span>{t(d.name)}</span><CaretDown size={14} weight="bold" aria-hidden className="-rotate-90 shrink-0" />
            </button>
          </li>
        ))}
      </ul>
      <div>
        <p className="text-[0.75rem] font-bold uppercase tracking-[.2em] text-muted">{t(dept?.name ?? '')}</p>
        <ul className="mt-2 grid gap-x-8 sm:grid-cols-2">
          {list.map((x) => (
            <li key={x.slug} className="border-b border-line"><PanelLink to={`/doctors?treatment=${x.slug}`} close={close}>{t(x.name)}</PanelLink></li>
          ))}
        </ul>
        <div className="mt-4"><Link002 href={`#${doctorsIn(dept?.slug ?? '')}`} className="inline-flex min-h-11 items-center pb-1 text-[0.9375rem] font-bold text-ink">{t('Doctors in')} {t(dept?.name ?? '')}</Link002></div>
      </div>
    </div>
  )
}

function HospPanel({ close }: { close: () => void }) {
  return (
    <div className="grid gap-8 xl:grid-cols-[16rem_1fr] xl:gap-12">
      <PanelHead label="Hospitals" title="Six hospitals across Kerala" text="Book a visit, call, or get directions to the hospital nearest you." />
      <ul className="grid gap-px border border-line bg-line/70 sm:grid-cols-2 lg:grid-cols-3">
        {hospitals.map((h) => (
          <li key={h.id} className="bg-white/40 p-5">
            <p className="flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[.16em] text-chrome"><MapPin size={13} weight="bold" aria-hidden /> {t(h.district.split(',').pop()!.trim())}</p>
            <p className="mt-2 text-[1.0625rem] font-bold text-ink">{`${t('Sunrise')} ${t(h.town)}`}</p>
            <p className="mt-1 text-[0.8125rem] text-muted">{t(h.note)}</p>
            <div className="mt-3 flex flex-wrap gap-x-5">
              <Link to={`/book?hospital=${h.town}`} onClick={close} className="inline-flex min-h-11 items-center text-[0.875rem] font-bold text-peacock-600 hover:underline">{t('Book here')}</Link>
              {h.tel && <a href={`tel:${h.tel}`} className="inline-flex min-h-11 items-center text-[0.875rem] font-bold text-ink hover:text-peacock-600">{t('Call')}</a>}
              <a href={mapsUrl(h.town, h.address)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 text-[0.875rem] font-bold text-ink hover:text-peacock-600">{t('Directions')} <ArrowUpRight size={13} weight="bold" aria-hidden /><span className="sr-only"> to Sunrise {h.town} (opens in a new tab)</span></a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function AboutPanel({ close }: { close: () => void }) {
  return (
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-[16rem_1fr_1fr_16rem] xl:gap-12">
      <div className="md:col-span-2 xl:col-span-1"><PanelHead label="About" title="Who we are and what we do" text="Our story, our initiatives and how to reach us." /></div>
      {aboutGroups.map((g) => (
        <div key={g.title}>
          <p className="text-[0.75rem] font-bold uppercase tracking-[.2em] text-muted">{t(g.title)}</p>
          <ul className="mt-2">
            {g.links.map((l) => (
              <li key={l.to} className="border-b border-line">
                <Link to={l.to} onClick={close} className="group block py-2.5">
                  <span className="block text-[0.9375rem] font-bold text-ink/85 group-hover:text-peacock-600">{t(l.label)}</span>
                  {l.note && <span className="block text-[0.8125rem] text-muted">{t(l.note)}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Link to="/select" onClick={close} className="group relative hidden flex-col justify-end overflow-hidden border border-line bg-white/50 p-6 xl:flex">
        <Crown size={26} aria-hidden className="text-chrome" />
        <p className="mt-4 text-[1.25rem] font-bold leading-tight text-ink">{t('Sunrise Select')}</p>
        <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">{t('Membership for priority access and personal coordination.')}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[0.875rem] font-bold text-peacock-600">{t('Learn more')} <ArrowUpRight size={14} weight="bold" aria-hidden /></span>
      </Link>
    </div>
  )
}

const panels = { dept: DeptPanel, treat: TreatPanel, hosp: HospPanel, about: AboutPanel } as const

/* ------------------------- desktop / tablet bar ------------------------- */

const linkCls = 'inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap py-2 text-[0.8125rem] font-bold text-ink/80 underline-offset-[0.625rem] decoration-chrome decoration-2 hover:text-ink hover:underline lg:text-[0.9062rem]'

/** Renders the top-level items and the open mega panel. `children` lets the header place this inside its own layout. */
export function MegaNav({ className }: { className?: string }) {
  const [active, setActive] = useState<Top['id'] | null>(null)
  const reduce = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const hoverOpened = useRef(false)
  const uid = useId().replace(/:/g, '')
  const timer = useRef<number>(0)
  const cancelClose = () => window.clearTimeout(timer.current)
  const close = () => { cancelClose(); hoverOpened.current = false; setActive(null) }
  // Hover-intent: leaving the menu only closes it after a short grace period, so a small slip of the mouse
  // (or crossing the gap between a tab and the panel) does not shut it.
  const closeSoon = () => { cancelClose(); timer.current = window.setTimeout(close, 350) }
  useEffect(() => cancelClose, [])

  useEffect(() => {
    if (!active) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setActive(null); root.current?.querySelector<HTMLElement>(`[data-top="${active}"]`)?.focus() } }
    const down = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) close() }
    const hash = () => close()
    window.addEventListener('keydown', key); window.addEventListener('pointerdown', down); window.addEventListener('hashchange', hash)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('pointerdown', down); window.removeEventListener('hashchange', hash) }
  }, [active])

  const canHover = () => window.matchMedia('(hover: hover) and (min-width: 1024px)').matches
  const Panel = active ? panels[active] : null

  return (
    <div ref={root} className={className}
      onMouseEnter={cancelClose}
      onMouseLeave={() => { if (hoverOpened.current) closeSoon() }}
      onBlur={(e) => { if (active && !root.current?.contains(e.relatedTarget as Node)) close() }}>
      <nav aria-label={t('Main')} className="flex items-center justify-between gap-x-3 xl:justify-start xl:gap-x-7">
        {topNav.map((n) => n.id ? (
          <button key={n.id} type="button" data-top={n.id} aria-expanded={active === n.id} aria-controls={`${uid}-${n.id}`}
            onClick={() => { hoverOpened.current = false; setActive(active === n.id ? null : n.id) }}
            onMouseEnter={() => { cancelClose(); if (canHover()) { hoverOpened.current = true; setActive(n.id!) } }}
            className={cn(linkCls, active === n.id && 'text-ink underline')}>
            {t(n.label)}<CaretDown size={13} weight="bold" aria-hidden className={cn('transition', active === n.id && 'rotate-180')} />
          </button>
        ) : (
          <Link key={n.to} to={n.to!} onMouseEnter={() => { if (hoverOpened.current) closeSoon() }} className={linkCls}>{t(n.label)}</Link>
        ))}
      </nav>

      <AnimatePresence>
        {Panel && active && (
          <motion.div key={active} id={`${uid}-${active}`} role="region" aria-label={t(topNav.find((x) => x.id === active)?.label ?? '')}
            initial={reduce ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }} transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full z-40 before:absolute before:inset-x-0 before:-top-8 before:h-8 before:content-[''] border-b border-white/60 bg-white/70 backdrop-blur-xl backdrop-saturate-150 shadow-[0_1.5rem_2.5rem_-1.5rem_rgba(35,31,32,.25)]">
            <div className="mx-auto max-h-[calc(100dvh-13rem)] w-full max-w-[80rem] overflow-y-auto px-6 py-8 md:px-10 md:py-10"><Panel close={close} /></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ------------------------------- phone drawer ------------------------------- */

const row = 'flex min-h-14 w-full items-center justify-between text-left text-[1.125rem] font-bold text-ink'

function Accordion({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group border-b border-line">
      <summary className={cn(row, 'cursor-pointer list-none [&::-webkit-details-marker]:hidden')}>{t(label)}<CaretDown size={18} weight="bold" aria-hidden className="transition group-open:rotate-180" /></summary>
      <div className="pb-4">{children}</div>
    </details>
  )
}

export function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return
    returnTo.current = document.activeElement as HTMLElement
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.querySelector<HTMLElement>('[data-first]')?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab' || !ref.current) return
      const f = [...ref.current.querySelectorAll<HTMLElement>('a[href], button, summary')].filter((x) => x.offsetParent !== null)
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = prev; returnTo.current?.focus() }
  }, [open, onClose])

  const treat = useMemo(() => treatDepts.map((d) => ({ d, list: treatmentsOf(d.slug) })), [])
  if (!open) return null
  const sub = 'flex min-h-12 items-center border-t border-line/70 pl-3 text-[1rem] font-bold text-ink/85 first:border-0'

  // Portal to <body>: the header uses backdrop-blur, which would otherwise trap a fixed child inside the header's own box.
  return createPortal(
    <div ref={ref} role="dialog" aria-modal="true" aria-label={t('Menu')} className="fixed inset-0 z-[80] flex h-dvh flex-col bg-white/80 text-ink backdrop-blur-2xl backdrop-saturate-150">
      <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-3">
        <Link to="/" onClick={onClose} aria-label={t('Sunrise Group of Hospitals, home')}><Logo className="h-10" /></Link>
        <button data-first type="button" onClick={onClose} aria-label={t('Close menu')} className="flex h-12 w-12 items-center justify-center rounded-full ring-1 ring-ink/20"><X size={22} weight="bold" /></button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6">
        <LanguageSwitch large className="border-b border-line py-2 text-[1rem] font-bold" />
        <nav aria-label={t('Main')}>
          <Link to="/doctors" onClick={onClose} className={cn(row, 'border-b border-line')}>{t('Find a doctor')}</Link>

          <Accordion label="Departments">
            <ul>{departments.map((d) => <li key={d.slug}><Link to={doctorsIn(d.slug)} onClick={onClose} className={sub}>{t(d.name)}</Link></li>)}</ul>
          </Accordion>

          <Accordion label="Treatments">
            <div className="space-y-1">
              {treat.map(({ d, list }) => (
                <details key={d.slug} className="group/t">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between pl-3 text-[1rem] font-bold text-ink/85 [&::-webkit-details-marker]:hidden">{t(d.name)}<CaretDown size={15} weight="bold" aria-hidden className="transition group-open/t:rotate-180" /></summary>
                  <ul className="mb-2 ml-3 border-l-2 border-chrome/60">
                    {list.map((x) => <li key={x.slug}><Link to={`/doctors?treatment=${x.slug}`} onClick={onClose} className="flex min-h-12 items-center pl-4 text-[0.9375rem] text-ink/80">{t(x.name)}</Link></li>)}
                  </ul>
                </details>
              ))}
            </div>
          </Accordion>

          <Accordion label="Hospitals">
            <ul>
              {hospitals.map((h) => (
                <li key={h.id} className="border-t border-line/70 py-3 pl-3 first:border-0">
                  <p className="font-bold text-ink">{`${t('Sunrise')} ${t(h.town)}`}</p>
                  <p className="text-[0.8125rem] text-muted">{t(h.district)}</p>
                  <div className="mt-1 flex flex-wrap gap-x-5">
                    <Link to={`/book?hospital=${h.town}`} onClick={onClose} className="inline-flex min-h-11 items-center text-[0.9375rem] font-bold text-peacock-600">{t('Book here')}</Link>
                    {h.tel && <a href={`tel:${h.tel}`} className="inline-flex min-h-11 items-center text-[0.9375rem] font-bold text-ink">{t('Call')}</a>}
                    <a href={mapsUrl(h.town, h.address)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-[0.9375rem] font-bold text-ink">{t('Directions')}<span className="sr-only"> to Sunrise {h.town} (opens in a new tab)</span></a>
                  </div>
                </li>
              ))}
            </ul>
          </Accordion>

          <Link to="/international" onClick={onClose} className={cn(row, 'border-b border-line')}>{t('International patients')}</Link>
          <Link to="/health-hub" onClick={onClose} className={cn(row, 'border-b border-line')}>{t('Health hub')}</Link>

          <Accordion label="About">
            {aboutGroups.map((g) => (
              <div key={g.title} className="mb-2">
                <p className="pl-3 pt-2 text-[0.75rem] font-bold uppercase tracking-[.18em] text-muted">{t(g.title)}</p>
                <ul>{g.links.map((l) => <li key={l.to}><Link to={l.to} onClick={onClose} className={sub}>{t(l.label)}</Link></li>)}</ul>
              </div>
            ))}
          </Accordion>
        </nav>
      </div>

      <div className="grid shrink-0 gap-3 border-t border-line bg-white/60 px-5 py-4">
        <Link to="/book" onClick={onClose} className="flex h-14 items-center justify-center gap-2 rounded-full bg-peacock font-bold text-white"><CalendarPlus size={20} weight="bold" aria-hidden /> {t('Book appointment')}</Link>
        <a href={`tel:${GROUP_TEL}`} className="flex h-14 items-center justify-center gap-2 rounded-full font-bold ring-1 ring-ink/30"><Phone size={20} weight="bold" aria-hidden /> {GROUP_PHONE}</a>
      </div>
    </div>,
    document.body,
  )
}
