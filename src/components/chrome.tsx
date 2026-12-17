import { t } from '../i18n'
import { MagnifyingGlass, Phone } from '@phosphor-icons/react'
import { useEffect } from 'react'
import { Link } from '../router'
import { Logo } from './ui/logo'
import { GROUP_PHONE, GROUP_TEL } from '../content'
import { hospitals } from '../data'
import { cn } from '../lib/cn'

/** Set the browser tab title for a page. */
export function useDocTitle(title: string) {
  useEffect(() => { document.title = `${title} · ${t('Sunrise Group of Hospitals')}` }, [title])
}

export type NavItem = { label: string; to: string }
export const mainNav: NavItem[] = [
  { label: 'Find a doctor', to: '/doctors' },
  { label: 'Departments', to: '/specialities' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Hospitals', to: '/hospitals' },
  { label: 'International patients', to: '/international' },
  { label: 'Health hub', to: '/health-hub' },
  { label: 'About', to: '/about' },
]

/** Hamburger sheet used by all three headers below the lg breakpoint. */
export function SearchLink({ className }: { className?: string }) {
  return <Link to="/search" aria-label="Search" className={cn('flex h-12 w-12 items-center justify-center rounded-full', className)}><MagnifyingGlass size={22} weight="bold" /></Link>
}

/** Shared footer skeleton; each concept passes its own tone. */
export function SiteFooter({ tone = 'light' }: { tone?: 'light' | 'dark' | 'sun' }) {
  const dark = tone === 'dark'
  return (
    <footer className={cn('px-5 pb-28 pt-16 lg:pb-16', dark ? 'on-dark bg-ink text-white' : tone === 'sun' ? 'bg-peacock text-white' : 'bg-mist text-ink')}>
      <div className="mx-auto grid max-w-[82.5rem] gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <Logo variant={dark ? 'white' : 'color'} className="h-12" />
          <p className={cn('mt-4 max-w-[34ch] text-[0.9375rem] leading-relaxed', dark ? 'text-white/70' : 'text-ink/70')}>{t('Sunrise Group of Hospitals, Kerala. Emergency care is open 24×7.')}</p>
          <a href={`tel:${GROUP_TEL}`} className="mt-4 inline-flex min-h-11 items-center gap-2 text-lg font-extrabold"><Phone size={20} weight="bold" /> {GROUP_PHONE}</a>
        </div>
        <nav aria-label={t('Patients')} className="text-[0.9375rem]">
          <h2 className="mb-3 text-[0.8125rem] font-extrabold uppercase tracking-[.12em] opacity-70">{t('Patients')}</h2>
          <ul className="space-y-1">
            {mainNav.slice(0, 5).map((n) => <li key={n.to}><Link to={n.to} className="inline-flex min-h-9 items-center font-semibold hover:underline">{t(n.label)}</Link></li>)}
            <li><Link to="/book" className="inline-flex min-h-9 items-center font-semibold hover:underline">{t('Book appointment')}</Link></li>
          </ul>
        </nav>
        <nav aria-label={t('Hospitals')} className="text-[0.9375rem]">
          <h2 className="mb-3 text-[0.8125rem] font-extrabold uppercase tracking-[.12em] opacity-70">{t('Hospitals')}</h2>
          <ul className="space-y-1">{hospitals.map((h) => <li key={h.id}><Link to={`/hospitals/${h.id}`} className="inline-flex min-h-9 items-center font-semibold hover:underline">{t(h.town)}</Link></li>)}</ul>
        </nav>
        <nav aria-label={t('About')} className="text-[0.9375rem]">
          <h2 className="mb-3 text-[0.8125rem] font-extrabold uppercase tracking-[.12em] opacity-70">{t('About')}</h2>
          <ul className="space-y-1">
            {[['About Sunrise', '/about'], ['Leadership', '/about/leadership'], ['Awards', '/about/awards'], ['Contact', '/contact']].map(([l, to]) => <li key={to}><Link to={to} className="inline-flex min-h-9 items-center font-semibold hover:underline">{t(l)}</Link></li>)}
          </ul>
        </nav>
      </div>
      <p className={cn('mx-auto mt-12 max-w-[82.5rem] border-t pt-6 text-sm', dark ? 'border-white/15 text-white/60' : 'border-ink/10 text-ink/60')}>{t('Prototype for review. Photographs are illustrative; copy and figures are from the current site.')}</p>
    </footer>
  )
}

