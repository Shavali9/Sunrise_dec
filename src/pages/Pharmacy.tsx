import { ArrowUpRight, CalendarPlus, House, MagnifyingGlass, MapPin, Phone, Pill, X } from '@phosphor-icons/react'
import { useMemo, useState } from 'react'
import { Link } from '../router'
import { Reveal } from '../components/ui/reveal'
import { GROUP_PHONE, GROUP_TEL, img } from '../content'
import { hospitals } from '../data'
import { cn } from '../lib/cn'
import { Label, LuxuryFrame, P, TextLink, section, wrap } from '../components/luxury'
import { useDocTitle } from '../components/chrome'

/**
 * Luxury Corporate: Sunrise Pharmacy Network page (client brief, About Sunrise point 3).
 * "When the Sunrise Pharmacy Network expands, there should be a dedicated page to add all network locations."
 * Pharmacy and Home Care are to become a separate business vertical.
 *
 * ADDING A LOCATION: add one object to `pharmacyLocations` below. The directory, filters, counts and map links update by themselves.
 * Nothing is invented: the client has not supplied any pharmacy addresses yet, so the seed rows are the six hospital towns,
 * flagged `confirmed: false`, and show "Details to be confirmed" until real data is filled in.
 */

export type PharmacyLocation = {
  id: string
  name: string
  town: string
  district: string
  address?: string
  phone?: string
  tel?: string
  hours?: string
  open24x7?: boolean
  homeDelivery?: boolean
  confirmed: boolean
}

export const pharmacyLocations: PharmacyLocation[] = hospitals.map((h) => ({
  id: `pharmacy-${h.id}`,
  name: `Sunrise Pharmacy, ${h.town}`,
  town: h.town,
  district: h.district.split(',').pop()!.trim(),
  confirmed: false,
}))

const mapsUrl = (l: PharmacyLocation) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.address ?? `Sunrise Pharmacy ${l.town} ${l.district} Kerala`)}`

function Directory() {
  const [q, setQ] = useState('')
  const [district, setDistrict] = useState('')
  const [delivery, setDelivery] = useState(false)
  const districts = useMemo(() => [...new Set(pharmacyLocations.map((l) => l.district))].sort(), [])
  const list = useMemo(() => pharmacyLocations.filter((l) =>
    (!q || `${l.name} ${l.town} ${l.district} ${l.address ?? ''}`.toLowerCase().includes(q.toLowerCase()))
    && (!district || l.district === district)
    && (!delivery || l.homeDelivery)), [q, district, delivery])
  const active = !!(q || district || delivery)

  return (
    <div className="mt-14">
      <form role="search" aria-label="Find a Sunrise Pharmacy" onSubmit={(e) => e.preventDefault()} className="border border-line p-6 md:p-8">
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <div>
            <label htmlFor="ph-q" className="mb-2 block text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">Town, area or district</label>
            <div className="flex items-center border border-line focus-within:border-peacock-600">
              <MagnifyingGlass size={20} aria-hidden className="ml-4 shrink-0 text-muted" />
              <input id="ph-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="For example “Kochi”" className="h-12 min-w-0 flex-1 bg-transparent px-3 text-[1rem] font-semibold text-ink outline-none placeholder:font-normal placeholder:text-muted/70 focus-visible:outline-none" />
            </div>
          </div>
          <div>
            <label htmlFor="ph-d" className="mb-2 block text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">District</label>
            <select id="ph-d" value={district} onChange={(e) => setDistrict(e.target.value)} className="h-12 w-full border border-line bg-white px-4 text-[0.9375rem] font-semibold text-ink focus:border-peacock-600">
              <option value="">All districts</option>
              {districts.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[0.9375rem] font-bold text-ink">
            <input type="checkbox" checked={delivery} onChange={(e) => setDelivery(e.target.checked)} className="h-5 w-5 accent-[#006B80]" /> Offers home delivery
          </label>
          <div className="flex items-center gap-5">
            <p aria-live="polite" className="text-[0.9375rem] font-bold text-ink">{list.length} {list.length === 1 ? 'location' : 'locations'}</p>
            {active && <button type="button" onClick={() => { setQ(''); setDistrict(''); setDelivery(false) }} className="inline-flex min-h-11 items-center gap-1.5 font-bold text-peacock-600 hover:underline"><X size={16} weight="bold" aria-hidden /> Clear</button>}
          </div>
        </div>
      </form>

      {list.length === 0 ? (
        <p className="mt-8 border border-line p-8 text-[1rem] text-muted">No Sunrise Pharmacy matches these filters yet. The network is growing; call <a href={`tel:${GROUP_TEL}`} className="font-bold text-ink underline">{GROUP_PHONE}</a> and we will help.</p>
      ) : (
        <ul className="mt-8 grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((l) => (
            <li key={l.id} className="bg-white">
              <article className="flex h-full flex-col p-6 md:p-8">
                <p className="flex items-center gap-2 text-[0.75rem] font-bold uppercase tracking-[.16em] text-chrome"><MapPin size={14} weight="bold" aria-hidden /> {l.district}</p>
                <h3 className="mt-3 text-[1.2rem] font-bold leading-snug tracking-[-0.01em] text-ink">{l.name}</h3>
                {l.confirmed ? (
                  <dl className="mt-4 space-y-2 text-[0.9375rem] leading-relaxed text-muted">
                    {l.address && <div><dt className="sr-only">Address</dt><dd>{l.address}</dd></div>}
                    {l.hours && <div><dt className="sr-only">Hours</dt><dd>{l.open24x7 ? 'Open 24×7' : l.hours}</dd></div>}
                    {l.homeDelivery && <div><dt className="sr-only">Home delivery</dt><dd className="font-bold text-ink">Home delivery available</dd></div>}
                  </dl>
                ) : (
                  <p className="mt-4 inline-block self-start border border-line px-3 py-1 text-[0.8125rem] font-bold text-muted">Details to be confirmed</p>
                )}
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-1 pt-6">
                  <a href={mapsUrl(l)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-[0.9062rem] font-bold text-ink underline-offset-4 hover:text-peacock-600 hover:underline">Directions <ArrowUpRight size={15} weight="bold" aria-hidden /><span className="sr-only"> to {l.name} (opens in a new tab)</span></a>
                  {l.confirmed && l.tel && <a href={`tel:${l.tel}`} className="inline-flex min-h-11 items-center gap-1.5 text-[0.9062rem] font-bold text-ink underline-offset-4 hover:text-peacock-600 hover:underline"><Phone size={15} weight="bold" aria-hidden /> {l.phone}</a>}
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-6 border-l-2 border-chrome pl-4 text-[0.8438rem] leading-relaxed text-muted">Placeholder. The client has not yet supplied pharmacy addresses, hours or phone numbers, so each location shows “Details to be confirmed”. To add or confirm a location, edit one entry in <code className="font-mono text-[0.7812rem]">pharmacyLocations</code>; this list, the filters and the counts update by themselves.</p>
    </div>
  )
}

export function LuxuryPharmacy() {
  useDocTitle('Sunrise Pharmacy network')
  return (
    <LuxuryFrame>
      {/* Hero */}
      <section aria-labelledby="ph-h" className="bg-white">
        <div className={cn(wrap, 'grid items-center gap-12 pb-20 pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:pb-28 lg:pt-20')}>
          <div>
            <Reveal><Label>Healthcare initiative</Label></Reveal>
            <Reveal delay={0.08}>
              <h1 id="ph-h" className="mt-8 max-w-[14ch] text-[clamp(2.4rem,5vw,4.4rem)] font-bold leading-[1.06] tracking-[-0.035em] text-peacock">Sunrise Pharmacy Network</h1>
              <p className="mt-7 max-w-[44ch] text-[1.1875rem] font-bold leading-snug text-ink">Medicines and pharmacy care from Sunrise, closer to where you live.</p>
              <P className="mt-5">Our pharmacy network is growing across Kerala. Find a Sunrise Pharmacy near you, or ask about home delivery.</P>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
                <a href="#find" onClick={(e) => { e.preventDefault(); document.getElementById('find')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }} className="inline-flex h-14 items-center gap-2 rounded-full bg-peacock px-8 font-bold text-white transition hover:bg-peacock-600"><MapPin size={18} weight="bold" aria-hidden /> Find a pharmacy</a>
                <TextLink to="#home-care">Home care services</TextLink>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.12} y={32}>
            <figure className="relative">
              <div aria-hidden className="absolute -bottom-4 -right-4 hidden h-full w-full border border-chrome/50 md:block" />
              <img src={img('consult')} alt="A doctor speaking with a patient (illustrative photo)" className="relative aspect-[5/4] w-full object-cover" />
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="ph-svc" className={cn(section, 'bg-mist')}>
        <div className={wrap}>
          <Reveal>
            <Label n="01">What we offer</Label>
            <h2 id="ph-svc" className="mt-8 max-w-[20ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">Pharmacy care, made convenient.</h2>
          </Reveal>
          <ul className="mt-14 grid gap-px bg-ink/15 md:grid-cols-2">
            {[
              { Icon: Pill, t: 'Pharmacy', d: 'Prescription medicines and pharmacy services at Sunrise Pharmacy locations.' },
              { Icon: House, t: 'Home delivery', d: 'Medicines delivered to your door where the service is available. Ask your nearest Sunrise Pharmacy.' },
            ].map(({ Icon, t, d }, i) => (
              <li key={t} className="bg-mist">
                <Reveal delay={i * 0.08} className="h-full border-t-2 border-chrome pt-8 md:pr-10">
                  <Icon size={30} weight="regular" aria-hidden className="text-peacock-600" />
                  <h3 className="mt-5 text-[1.35rem] font-bold text-ink">{t}</h3>
                  <p className="mt-3 max-w-[48ch] text-[1rem] leading-[1.75] text-muted">{d}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-l-2 border-chrome pl-4 text-[0.8438rem] leading-relaxed text-muted">Draft wording. The client content does not yet describe the pharmacy services, so this is kept to what the site map names (Pharmacy, home delivery). Sunrise to confirm services, and avoid discount or offer claims (NMC).</p>
        </div>
      </section>

      {/* Directory */}
      <section id="find" aria-labelledby="ph-find" className={cn(section, 'scroll-mt-24 bg-white')}>
        <div className={wrap}>
          <Reveal>
            <Label n="02">Find a pharmacy</Label>
            <h2 id="ph-find" className="mt-8 max-w-[20ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">Our network of locations</h2>
            <P className="mt-6">Search by town or district. New locations appear here as the network grows.</P>
          </Reveal>
          <Directory />
        </div>
      </section>

      {/* Home care: second business vertical */}
      <section id="home-care" aria-labelledby="ph-hc" className={cn(section, 'scroll-mt-24 bg-mist')}>
        <div className={cn(wrap, 'grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-24')}>
          <Reveal>
            <Label n="03">Sunrise Home Care</Label>
            <h2 id="ph-hc" className="mt-8 max-w-[16ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">Care that comes to you.</h2>
            <P className="mt-6">Pharmacy and home care are planned to grow together as a separate Sunrise vertical, extending care beyond hospital walls.</P>
            <P className="mt-4">To ask about home care services, call us and we will connect you with the right team.</P>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <a href={`tel:${GROUP_TEL}`} className="inline-flex h-14 items-center gap-2 rounded-full bg-ink px-8 font-bold text-white hover:bg-ink-2"><Phone size={18} weight="bold" aria-hidden /> {GROUP_PHONE}</a>
              <TextLink to="/services/home-care">Home care services</TextLink>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <figure><img src={img('centres/ortho')} alt="A physiotherapist helping an elderly patient (illustrative photo)" loading="lazy" className="aspect-[4/3] w-full object-cover" /></figure>
          </Reveal>
        </div>
      </section>

      {/* Closing */}
      <section aria-labelledby="ph-cta" className="on-dark bg-ink py-24 text-white md:py-32">
        <Reveal className={cn(wrap, 'text-center')}>
          <h2 id="ph-cta" className="mx-auto max-w-[20ch] text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.03em]">Need a medicine, or a consultation?</h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/book" className="inline-flex h-14 items-center gap-2 rounded-full bg-peacock px-8 font-bold text-white hover:bg-peacock-600"><CalendarPlus size={18} weight="bold" aria-hidden /> Book Appointment</Link>
            <a href={`tel:${GROUP_TEL}`} className="inline-flex h-14 items-center gap-2 rounded-full px-8 font-bold ring-1 ring-white/40 hover:bg-white/10"><Phone size={18} weight="bold" aria-hidden /> {GROUP_PHONE}</a>
          </div>
        </Reveal>
      </section>
    </LuxuryFrame>
  )
}
