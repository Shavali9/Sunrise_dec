import { Ambulance, CaretDown, Stethoscope, UserFocus, type Icon } from '@phosphor-icons/react'
import { useRef, useState } from 'react'
import { Archive, Network, Specialities, Statement } from '../components/portfolio'
import { DawnScene } from '../components/three/dawn-scene'
import { VersionSwitch } from '../components/version-switch'
import { Confirmation, Consent, Field, PrototypeNote, describe, input, validEmail, validPhone } from '../components/form'
import { LuxuryFrame, P, Select, wrap } from '../components/luxury'
import { Reveal } from '../components/ui/reveal'
import { useDocTitle } from '../components/chrome'
import { departments, doctorBySlug, GROUP_PHONE, GROUP_TEL, GROUP_WA, treatments } from '../content'
import { t, useLang } from '../i18n'
import { cn } from '../lib/cn'
import { Link } from '../router'

/**
 * Version 3 of the home page: the hospital group's portfolio, opening with Dr. Hafeez Rahman Padiyath (client's design
 * reference; layout ideas from landonorris.com). The 3D scenes are in `components/three`.
 * Profile text comes from `content.ts`, copied verbatim from the current Sunrise site; counts and "first/record"
 * claims in it (and in the hero) need NMC sign-off before launch.
 */

const v3 = (file: string) => `${import.meta.env.BASE_URL}images/v3/${file}`
const h2 = 'text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock'

const stats = [
  ['2,00,000+', 'Laparoscopic surgeries'],
  ['10,000+', 'Surgeons trained'],
  ['20+', 'Years of care'],
  ['6', 'Hospitals across Kerala'],
]

function HeroDoctor() {
  const portrait = useRef<HTMLImageElement>(null)
  return (
    <section aria-labelledby="v3-h" className="relative isolate overflow-hidden bg-peacock text-white">
      <DawnScene anchor={portrait} className="absolute inset-0 -z-10 h-full w-full" />
      <div className={cn(wrap, 'grid items-end gap-x-6 lg:min-h-[calc(100svh-12rem)] xl:min-h-[calc(100svh-8rem)] lg:grid-cols-[1fr_auto_1fr]')}>
        <div className="self-center pt-12 lg:py-8">
          <h1 id="v3-h" className="max-w-[13em] text-[clamp(1.9rem,3.1vw,2.9rem)] font-bold uppercase leading-[1.1] tracking-[-0.02em] text-white">
            {t('Welcome to Asia’s apex center for minimally invasive surgery')}
          </h1>
          <Link to="/doctors" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-8 font-bold text-peacock-600 transition hover:bg-mist">
            {t('Meet our doctors')} <span aria-hidden>›</span>
          </Link>
        </div>
        <figure className="relative mx-auto mt-24 self-end lg:mt-0">
          <img ref={portrait} src={v3('hafeez-hero.webp')} alt={t('Dr. Hafeez Rahman Padiyath, founder of Sunrise')} width={1102} height={1800} fetchPriority="high" className="block h-[27rem] w-auto [filter:drop-shadow(0_1.5rem_2rem_rgba(35,31,32,.25))] sm:h-[32rem] lg:h-[min(44rem,calc(100svh-13rem))] lg:min-h-[30rem] xl:h-[min(44rem,calc(100svh-9rem))]" />
          <figcaption className="absolute inset-x-0 bottom-4 mx-auto w-max max-w-[92vw] rounded-2xl bg-sun px-7 py-3.5 text-center text-ink shadow-[0_1rem_2.5rem_-0.75rem_rgba(35,31,32,.55)] lg:bottom-24">
            <span className="block text-[clamp(1.15rem,1.9vw,1.7rem)] font-bold leading-tight">{t('Dr. Hafeez Rahman Padiyath')}</span>
            <span className="mt-1 block text-[0.75rem] font-bold uppercase tracking-[.18em]">{t('Founding Chairman')}</span>
          </figcaption>
        </figure>
        <dl className="grid grid-cols-2 gap-6 self-center py-10 max-lg:-mx-6 max-lg:bg-[#06333d] max-lg:px-6 lg:grid-cols-1 lg:justify-items-end lg:py-12 lg:text-right">
          {stats.map(([n, d]) => (
            <div key={d} className="flex flex-col">
              <dt className="order-2 mt-1 text-[0.8125rem] font-bold uppercase tracking-[.14em]">{t(d)}</dt>
              <dd className="text-[clamp(1.9rem,3.2vw,2.9rem)] font-bold leading-none tracking-[-0.03em]">{n}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

const titles = [
  'Total Laparoscopic Hysterectomy (TLH) — World Record Holder',
  'Meshplasty — New Surgical Method (2023)',
  'MR-HIFU for Fibroid Treatment — First in Kerala & South India',
  'Hybrid Surgery for Diabetic Care — IFSO World Recognition',
  'Keyhole Surgery on Arab Patient — Half Uterus (2013)',
  'Amniopatch — Novel Surgical Procedure (2008)',
  'Laparoscopic Oncosurgery — First in Kerala, Among the First in India',
  'Live Surgery Broadcasts — First in India',
  'Emergency Laparoscopic Repair — Airlifted Uterine Rupture Case',
]

function About() {
  const d = doctorBySlug('dr-hafeez-rahman-padiyath')!
  const groups = [
    ['Awards and recognitions', d.awards.core],
    ['Administrative positions', d.awards.admin],
    ['Academic positions', d.awards.acad],
    ['Sunrise firsts', d.awards.honours],
  ] as const
  return (
    <>
      <section aria-labelledby="v3-about-h" className="bg-white py-20 md:py-28">
        <div className={cn(wrap, 'grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16')}>
          <Reveal>
            <img src={v3('hafeez-about.jpg')} alt={t('Dr. Hafeez Rahman Padiyath in his office')} width={1100} height={1375} loading="lazy" className="h-auto w-full lg:sticky lg:top-32" />
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="v3-about-h" className={h2}>{d.name}</h2>
            <p className="mt-4 text-[1.125rem] font-bold text-ink">{t('Chief Gynaecologist & Laparoscopic Surgeon')}</p>
            <p className="mt-1 text-[0.9375rem] text-muted">{d.quals}</p>
            {d.overview.map((x) => <P key={x.slice(0, 40)} className="mt-6">{x}</P>)}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/book?doctor=dr-hafeez-rahman-padiyath" className="inline-flex h-12 items-center rounded-full bg-peacock px-7 font-bold text-white transition hover:bg-peacock-600">{t('Book an appointment')}</Link>
              <Link to="/doctors/dr-hafeez-rahman-padiyath" className="inline-flex h-12 items-center rounded-full border border-line px-7 font-bold text-ink transition hover:bg-mist">{t('View full profile')}</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="v3-work-h" className="border-t border-line bg-white py-20 md:py-28">
        <div className={wrap}>
          <Reveal><h2 id="v3-work-h" className={h2}>{t('Surgical innovations and highlights')}</h2></Reveal>
          <div className="mt-12 grid items-start gap-x-12 lg:grid-cols-2">
            {d.highlights.map((x, i) => {
              const title = titles.find((h) => x.startsWith(h)) ?? `${t('Highlight')} ${i + 1}`
              return (
                <details key={title} className="group border-t border-line">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold text-ink [&::-webkit-details-marker]:hidden">
                    {title}
                    <CaretDown size={18} weight="bold" aria-hidden className="shrink-0 text-peacock transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                  </summary>
                  <P className="pb-6">{x.startsWith(title) ? x.slice(title.length).trim() : x}</P>
                </details>
              )
            })}
          </div>
          <div className="mt-20 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {groups.map(([name, items]) => items && (
              <div key={name}>
                <h3 className="text-[0.8125rem] font-bold uppercase tracking-[.18em] text-peacock-600">{t(name)}</h3>
                <ul className="mt-4">
                  {items.map((x) => <li key={x} className="border-t border-line py-3 text-[0.9688rem] leading-relaxed text-ink">{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

const blank = { name: '', email: '', phone: '', service: '', message: '' }

function Appointment() {
  const [v, setV] = useState(blank)
  const [consent, setConsent] = useState(false)
  const [err, setErr] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)
  const set = (k: keyof typeof blank) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }))
  const field = cn(input, 'bg-mist')

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (v.name.trim().length < 2) er.name = t('Please enter the patient’s full name.')
    if (!validPhone(v.phone)) er.phone = t('Enter a 10-digit mobile number, for example 98470 12345.')
    if (v.email && !validEmail(v.email)) er.email = t('This email address looks incomplete.')
    if (!v.service) er.service = t('Please choose a service.')
    if (!consent) er.consent = t('Please tick the box so the hospital can contact you to confirm.')
    setErr(er)
    const form = e.currentTarget
    if (Object.keys(er).length) requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
    else setDone(true)
  }

  return (
    <section aria-labelledby="v3-book-h" className="bg-mist pt-20 md:pt-28">
      <div className={cn(wrap, 'grid items-end gap-12 lg:grid-cols-[1.3fr_1fr]')}>
        <div className="pb-4 lg:pb-24">
          <h2 id="v3-book-h" className={h2}>{t('Book an appointment')}</h2>
          <div className="mt-10">
            {done ? (
              <div className="bg-white">
                <Confirmation title={t('Thank you. Your request is received.')} resetLabel={t('Make another request')} onReset={() => { setDone(false); setV(blank); setConsent(false) }}>
                  <p className="mt-4 text-muted">{t('A Sunrise coordinator will call you to confirm a time.')}</p>
                  <PrototypeNote>{t('Prototype: this form validates but sends nothing yet.')}</PrototypeNote>
                </Confirmation>
              </div>
            ) : (
              <form onSubmit={submit} noValidate aria-label={t('Book an appointment')} className="grid gap-5 bg-white p-6 md:grid-cols-2 md:p-8">
                <Field label={t('Name')} htmlFor="v3-name" error={err.name}>
                  <input id="v3-name" value={v.name} onChange={set('name')} autoComplete="name" aria-invalid={!!err.name} aria-describedby={describe('v3-name', err.name)} className={field} />
                </Field>
                <Field label={t('Email')} htmlFor="v3-email" error={err.email}>
                  <input id="v3-email" type="email" value={v.email} onChange={set('email')} autoComplete="email" aria-invalid={!!err.email} aria-describedby={describe('v3-email', err.email)} className={field} />
                </Field>
                <Field label={t('Phone number')} htmlFor="v3-phone" error={err.phone}>
                  <input id="v3-phone" value={v.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" aria-invalid={!!err.phone} aria-describedby={describe('v3-phone', err.phone)} className={field} />
                </Field>
                <Select id="v3-service" label="Select service" value={v.service} onChange={(service) => setV((p) => ({ ...p, service }))} error={err.service} options={departments.map((d) => ({ value: d.slug, label: d.name }))} any={t('Choose a speciality')} />
                <div className="md:col-span-2">
                  <Field label={t('Message')} htmlFor="v3-msg" hint={t('Please do not share detailed medical history here.')}>
                    <textarea id="v3-msg" rows={4} value={v.message} onChange={set('message')} aria-describedby="v3-msg-hint" className={cn(field, 'h-auto py-3')} />
                  </Field>
                </div>
                <div className="md:col-span-2">
                  <Consent id="v3-consent" checked={consent} onChange={setConsent} error={err.consent}>{t('I agree that Sunrise may use my name and contact details to contact me about this appointment.')} <Link to="/privacy" className="font-bold text-ink underline">{t('Privacy policy')}</Link></Consent>
                </div>
                <button className="h-13 min-h-12 bg-peacock font-bold text-white transition hover:bg-peacock-600 md:col-span-2">{t('Submit')}</button>
              </form>
            )}
          </div>
        </div>
        <img src={v3('hafeez-stethoscope.webp')} alt="" width={928} height={1203} loading="lazy" className="mx-auto block h-auto w-full max-w-[28rem] self-end" />
      </div>
    </section>
  )
}

const cards: { title: string; to: string; icon: Icon }[] = [
  { title: 'Looking for medical care', to: '/book', icon: Stethoscope },
  { title: 'Find doctors', to: '/doctors', icon: UserFocus },
  { title: 'Need an ambulance?', to: `tel:${GROUP_TEL}`, icon: Ambulance },
]

function CareCards() {
  return (
    <nav aria-label={t('Primary actions')} className="bg-white py-14">
      <ul className={cn(wrap, 'grid gap-10 md:grid-cols-3')}>
        {cards.map((c) => {
          const body = (
            <>
              <c.icon size={44} weight="light" aria-hidden className="text-chrome" />
              <span className="mt-4 block text-[1.125rem] font-bold text-peacock-600 group-hover:underline">{t(c.title)}</span>
              <span className="mt-2 block max-w-[34ch] text-[0.9375rem] leading-relaxed text-muted">{t('Your health is your greatest asset, and finding trusted medical and healthcare services is essential for quality of life.')}</span>
            </>
          )
          return (
            <li key={c.title}>
              {c.to.startsWith('tel:') ? <a href={c.to} className="group block">{body}</a> : <Link to={c.to} className="group block">{body}</Link>}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function Finder() {
  const [tab, setTab] = useState<'find' | 'help'>('find')
  const [treatment, setTreatment] = useState('')
  const [dept, setDept] = useState('')
  const tabs = [['find', 'Find department & doctors'], ['help', 'Booking assistance']] as const

  return (
    <section aria-label={t('Find department & doctors')} className="bg-mist py-12 md:py-16">
      <div className={wrap}>
        <div className="flex flex-wrap gap-x-8 border-b border-sand">
          {tabs.map(([id, label]) => (
            <button key={id} type="button" onClick={() => setTab(id)} aria-pressed={tab === id} className={cn('-mb-px min-h-12 border-b-2 font-bold', tab === id ? 'border-peacock text-peacock-600' : 'border-transparent text-ink hover:text-peacock-600')}>{t(label)}</button>
          ))}
        </div>
        {tab === 'find' ? (
          <form
            onSubmit={(e) => { e.preventDefault(); window.location.hash = treatment ? `/doctors?treatment=${treatment}` : dept ? `/doctors?dept=${dept}` : '/doctors' }}
            className="mt-8 grid items-end gap-5 md:grid-cols-[1fr_1fr_auto_auto]"
          >
            <Select id="v3-treatment" label="Treatment" value={treatment} onChange={setTreatment} options={treatments.map((x) => ({ value: x.slug, label: x.name }))} any={t('All treatments')} />
            <Select id="v3-dept" label="Department" value={dept} onChange={setDept} options={departments.map((x) => ({ value: x.slug, label: x.name }))} any={t('All departments')} />
            <button className="h-12 rounded-full bg-peacock px-10 font-bold text-white transition hover:bg-peacock-600">{t('Search')}</button>
            <Link to="/doctors" className="inline-flex min-h-12 items-center gap-2 text-[0.9375rem] font-bold text-ink hover:text-peacock-600">{t('View all specialities')} <span aria-hidden>›</span></Link>
          </form>
        ) : (
          <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-muted">
            {t('Our team can help you book.')}
            <a href={`tel:${GROUP_TEL}`} className="inline-flex min-h-12 items-center font-bold text-ink underline">{GROUP_PHONE}</a>
            <a href={GROUP_WA} className="inline-flex min-h-12 items-center font-bold text-ink underline">{t('Chat on WhatsApp')}</a>
          </p>
        )}
      </div>
    </section>
  )
}

export function LuxuryHomeV3() {
  useLang()
  useDocTitle('Dr. Hafeez Rahman Padiyath')
  return (
    <LuxuryFrame teal>
      <HeroDoctor />
      <Specialities />
      <Statement />
      <Archive />
      <Network />
      <About />
      <Appointment />
      <CareCards />
      <Finder />
      <VersionSwitch version={3} />
    </LuxuryFrame>
  )
}
