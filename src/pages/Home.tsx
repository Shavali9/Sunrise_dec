import { t, useLang } from '../i18n'
import {
  ArrowRight, ArrowUpRight, CalendarPlus, Crown, Hospital as HospitalIcon, MagnifyingGlass, Siren, Stethoscope, Syringe, X,
} from '@phosphor-icons/react'
import { useMemo, useState, type ReactNode } from 'react'
import { Link } from '../router'
import { Reveal } from '../components/ui/reveal'
import { KochiHero } from '../components/kochi-hero'
import { HeroGallery } from '../components/hero-gallery'
import { Label, LuxuryFrame, P, Select, TextLink, section, wrap } from '../components/luxury'
import { useDocTitle } from '../components/chrome'
import { allDoctors, departments, GROUP_TEL, img, treatments } from '../content'
import { hospitals } from '../data'
import { cn } from '../lib/cn'

const about = (n: string) => `${import.meta.env.BASE_URL}images/about/${n}.jpg`

/** Section frame: label rail on the left, content on the right (stacks on phones). */
function Block({ id, n, label, tone = 'white', children }: { id: string; n: string; label: string; tone?: 'white' | 'mist'; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={cn(section, tone === 'mist' ? 'bg-mist' : 'bg-white')}>
      <div className={wrap}>
        <Reveal>
          <div className="mb-14 md:mb-20"><Label n={n}><span id={`${id}-l`}>{t(label)}</span></Label></div>
        </Reveal>
        {children}
      </div>
    </section>
  )
}

/* ───────────────────────── Hero, actions, key numbers ───────────────────────── */

const actions = [
  { to: '/book', label: 'Book an appointment', hint: 'Choose a doctor and a time', Icon: CalendarPlus, primary: true },
  { to: '#find-doctor', label: 'Find a doctor', hint: 'Search across all six hospitals', Icon: Stethoscope },
  { to: '/hospitals', label: 'Find a hospital', hint: 'Locations, timings, directions', Icon: HospitalIcon },
  { to: '/treatments', label: 'Explore treatments', hint: 'Procedures and conditions', Icon: Syringe },
  { to: `tel:${GROUP_TEL}`, label: 'Emergency assistance', hint: 'Open 24×7 · Call now', Icon: Siren, alert: true },
]

function ActionTile({ a }: { a: (typeof actions)[number] }) {
  const cls = cn(
    'group flex h-full min-h-[5.75rem] items-center gap-4 border-line px-5 py-4 text-left transition lg:min-h-[9.5rem] lg:flex-col lg:items-start lg:justify-start lg:gap-4 lg:p-6',
    a.primary ? 'bg-ink text-white hover:bg-ink-2' : a.alert ? 'bg-alert text-white hover:brightness-110' : 'bg-white text-ink hover:bg-mist',
  )
  const body = (
    <>
      <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1', a.primary ? 'bg-peacock text-white ring-peacock' : a.alert ? 'bg-white text-alert ring-white' : 'text-peacock-600 ring-line')}>
        <a.Icon size={22} weight="regular" aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.9688rem] font-bold leading-tight">{t(a.label)}</span>
        <span className={cn('mt-1 block text-[0.8125rem] leading-snug', a.primary || a.alert ? 'text-white/80' : 'text-muted')}>{t(a.hint)}</span>
      </span>
      <ArrowRight size={16} weight="bold" aria-hidden className="ml-auto hidden shrink-0 opacity-0 transition group-hover:opacity-100 sm:block lg:hidden" />
    </>
  )
  if (a.to.startsWith('tel:')) return <a href={a.to} className={cls}>{body}</a>
  if (a.to.startsWith('#')) return <a href={a.to} onClick={(e) => { e.preventDefault(); document.getElementById('find-doctor')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }} className={cls}>{body}</a>
  return <Link to={a.to} className={cls}>{body}</Link>
}

function HeroActions() {
  return (
    <>
      {/* The five actions: visible in the first screen on desktop and straight after the headline on phones. */}
      <nav aria-label={t('Primary actions')} className="border-y border-line bg-white">
        <ul className={cn(wrap, 'grid divide-line sm:grid-cols-2 sm:divide-x lg:grid-cols-5 [&>li]:border-line max-sm:[&>li:not(:first-child)]:border-t sm:[&>li:nth-child(n+3)]:border-t lg:[&>li:nth-child(n+3)]:border-t-0 sm:[&>li:last-child]:col-span-2 lg:[&>li:last-child]:col-span-1')}>
          {actions.map((a) => <li key={a.label}><ActionTile a={a} /></li>)}
        </ul>
      </nav>

      <div className={cn(wrap, 'grid gap-6 py-16 md:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-16')}>
        <Reveal>
          <p className="max-w-[26ch] text-[clamp(1.4rem,2.2vw,1.9rem)] font-bold leading-snug text-ink">{t('Over two decades of healthcare excellence, surgical innovation, and specialised medical expertise.')}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <P>{t('From pioneering minimally invasive surgical techniques to developing a multi-specialty hospital network, Sunrise Group of Hospitals continues to shape the future of healthcare through clinical expertise, advanced technology, medical education, and compassionate care.')}</P>
        </Reveal>
      </div>
    </>
  )
}

/** Version 1: the first hero, small photographs and silent clips drifting on a white canvas. Served at #/v1. */
function HeroV1() {
  return (
    <section aria-labelledby="hero-h" className="bg-white">
      <HeroGallery>
        <div className={cn(wrap, 'pb-20 pt-4 lg:py-10 [@media(max-height:520px)]:pb-14 [@media(max-height:520px)]:pt-3')}>
          <Reveal><Label>{t('Sunrise Group of Hospitals')}</Label></Reveal>
          <Reveal delay={0.08}>
            <h1 id="hero-h" className="mt-6 text-[clamp(2rem,3.5vw,3.25rem)] font-bold leading-[1.28] tracking-[-0.02em] text-peacock [@media(max-height:520px)]:mt-3 [@media(max-height:520px)]:text-[clamp(1.5rem,5vh,2rem)]">
              <span className="block">{t('Advancing Healthcare.')}</span>{' '}
              <span className="block">{t('Transforming Lives.')}</span>{' '}
              <span className="block lg:max-w-[15em]">{t('Building a Healthier Tomorrow.')}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 font-bold italic text-peacock-600 [@media(max-height:520px)]:mt-3">{t('Care Beyond Cure.')}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-0">
              <TextLink to="/hospitals">{t('Explore Our Hospitals')}</TextLink>
              <TextLink to="/about/history">{t('Discover Our Journey')}</TextLink>
            </div>
          </Reveal>
        </div>
      </HeroGallery>
      <WhoWeAre />
      <HeroActions />
    </section>
  )
}

function Hero() {
  return (
    <>
      <KochiHero />
      <WhoWeAre />
      <section aria-labelledby="intro-h" className="bg-white">
        <div className={cn(wrap, 'py-16 md:py-24')}>
          <Reveal><Label>{t('Sunrise Group of Hospitals')}</Label></Reveal>
          <Reveal delay={0.08}>
            <h2 id="intro-h" className="mt-6 text-[clamp(2rem,3.5vw,3.25rem)] font-bold leading-[1.28] tracking-[-0.02em] text-peacock">
              <span className="block">{t('Advancing Healthcare.')}</span>{' '}
              <span className="block">{t('Transforming Lives.')}</span>{' '}
              <span className="block lg:max-w-[15em]">{t('Building a Healthier Tomorrow.')}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 font-bold italic text-peacock-600">{t('Care Beyond Cure.')}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-0">
              <TextLink to="/hospitals">{t('Explore Our Hospitals')}</TextLink>
              <TextLink to="/about/history">{t('Discover Our Journey')}</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <HeroActions />
    </>
  )
}

const numbers = [
  ['20+', 'Years', 'Of healthcare experience'],
  ['6', 'Hospitals', 'Across Kerala'],
  ['300+', 'Doctors', 'Across medical specialities'],
  ['2005', 'Established', 'Year of establishment'],
  ['Multiple', 'Specialities', 'Integrated medical and surgical expertise'],
]

function KeyNumbers() {
  return (
    <section id="glance" aria-labelledby="glance-h" className={cn(section, 'bg-mist')}>
      <div className={wrap}>
        <Reveal>
          <Label n="02">{t('Sunrise at a glance')}</Label>
          <h2 id="glance-h" className="mt-8 max-w-[22ch] text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">{t('Two Decades of Progress. One Vision for Healthcare.')}</h2>
          <P className="mt-6">{t('What began as a 20-bed hospital in Kochi in 2005 has grown into a multi-speciality healthcare group with a presence across Kerala.')}</P>
          <P className="mt-3">{t('Our growth reflects a continuous commitment to medical advancement, specialised healthcare and accessible treatment.')}</P>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="mt-16 grid border-y border-ink/15 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-ink/15">
            {numbers.map(([n, term, d]) => (
              <div key={term} className="border-ink/15 py-9 max-lg:border-b last:max-lg:border-b-0 lg:px-8 lg:first:pl-0">
                <dt className="sr-only">{t(term)}</dt>
                <dd>
                  <span className="block text-[clamp(2.2rem,3.6vw,3.2rem)] font-bold leading-none tracking-[-0.03em] text-ink">{t(n)}</span>
                  <span className="mt-3 block text-[0.75rem] font-bold uppercase tracking-[.2em] text-chrome" aria-hidden>{t(term)}</span>
                  <span className="mt-2 block text-[0.9062rem] leading-snug text-muted">{t(d)}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────────────────── Doctor discovery ───────────────────────── */

const split = (s: string) => s.split(/,|&|\band\b|\//).map((x) => x.trim()).filter(Boolean)

function DoctorDiscovery() {
  const lang = useLang()
  const [f, setF] = useState({ q: '', dept: '', sub: '', hospital: '', treatment: '', lang: '' })
  const set = (k: keyof typeof f) => (v: string) => setF((p) => ({ ...p, [k]: v }))

  const opts = useMemo(() => {
    const uniq = (a: string[]) => [...new Set(a)].sort((x, y) => x.localeCompare(y))
    return {
      dept: uniq(allDoctors.map((d) => departments.find((x) => x.slug === d.dept)?.name ?? '').filter(Boolean)),
      sub: uniq(allDoctors.map((d) => d.area)),
      treatment: [...new Set(allDoctors.flatMap((d) => d.treatments))].map((s) => ({ value: s, label: treatments.find((t) => t.slug === s)?.name ?? s })).sort((x, y) => x.label.localeCompare(y.label)),
      lang: uniq(allDoctors.flatMap((d) => split(d.langs))),
    }
  }, [])

  const results = useMemo(() => allDoctors.filter((d) => {
    const dept = departments.find((x) => x.slug === d.dept)?.name
    return (!f.q || d.name.toLowerCase().includes(f.q.toLowerCase()))
      && (!f.dept || dept === f.dept)
      && (!f.sub || d.area === f.sub)
      && (!f.hospital || f.hospital === 'Kochi')
      && (!f.treatment || d.treatments.includes(f.treatment))
      && (!f.lang || split(d.langs).includes(f.lang))
  }), [f])

  const active = Object.values(f).some(Boolean)
  const shown = results.slice(0, 6)

  return (
    <section id="find-doctor" aria-labelledby="find-doctor-h" className={cn(section, 'scroll-mt-24 bg-white')}>
      <div className={wrap}>
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <Label n="03">{t('Find a doctor')}</Label>
              <h2 id="find-doctor-h" className="mt-8 max-w-[18ch] text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">{t('Every Sunrise specialist, in one place.')}</h2>
            </div>
            <P>{t('Search doctors across all six hospitals by name, speciality, treatment, language and location.')}</P>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form role="search" aria-label={t('Find a doctor')} onSubmit={(e) => e.preventDefault()} className="mt-14 border border-line p-6 md:p-10">
            <div>
              <label htmlFor="dd-q" className="mb-2 block text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">{t('Doctor’s name')}</label>
              <div className="flex items-center border border-line focus-within:border-peacock-600">
                <MagnifyingGlass size={20} aria-hidden className="ml-4 shrink-0 text-muted" />
                <input id="dd-q" value={f.q} onChange={(e) => set('q')(e.target.value)} placeholder={t('Search by name, for example “Hafeez”')} className="h-14 min-w-0 flex-1 bg-transparent px-3 text-[1rem] font-semibold text-ink outline-none placeholder:font-normal placeholder:text-muted/70 focus-visible:outline-none" />
              </div>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <Select id="dd-dept" label="Speciality" value={f.dept} onChange={set('dept')} options={opts.dept.map((v) => ({ value: v, label: t(v) }))} />
              <Select id="dd-sub" label="Subspeciality" value={f.sub} onChange={set('sub')} options={opts.sub.map((v) => ({ value: v, label: t(v) }))} />
              <Select id="dd-hosp" label="Hospital / location" value={f.hospital} onChange={set('hospital')} options={hospitals.map((h) => ({ value: h.town, label: t(h.town) }))} />
              <Select id="dd-tr" label="Treatment or procedure" value={f.treatment} onChange={set('treatment')} options={opts.treatment.map((o) => ({ ...o, label: t(o.label) }))} />
              <Select id="dd-lang" label="Language spoken" value={f.lang} onChange={set('lang')} options={opts.lang.map((v) => ({ value: v, label: t(v) }))} />
              <Select id="dd-av" label="Consultation availability" value="" onChange={() => {}} options={[]} disabled hint="Live slots appear once connected to the hospital system." />
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <p aria-live="polite" className="text-[0.9375rem] font-bold text-ink">{results.length} {t(results.length === 1 ? 'doctor' : 'doctors')} {t(active ? 'match your search' : 'across the network')}</p>
              {active && <button type="button" onClick={() => setF({ q: '', dept: '', sub: '', hospital: '', treatment: '', lang: '' })} className="inline-flex min-h-11 items-center gap-1.5 font-bold text-peacock-600 hover:underline"><X size={16} weight="bold" aria-hidden /> {t('Clear filters')}</button>}
            </div>
          </form>
        </Reveal>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((d) => (
            <li key={d.slug}>
              <Link to={`/doctors/${d.slug}`} className="group flex h-full gap-5 border border-line p-5 transition hover:border-ink/40">
                <img src={img(d.photo!)} alt="" loading="lazy" className="h-24 w-20 shrink-0 bg-mist object-cover object-top" />
                <div className="min-w-0">
                  <h3 className="text-[1.0625rem] font-bold leading-snug text-ink">{d.name}</h3>
                  <p className="mt-1 text-[0.875rem] leading-snug text-muted">{t(d.area)}</p>
                  <p className="mt-3 text-[0.8125rem] text-muted">{t('Sunrise Kochi')} · {d.exp} {t('yrs')}</p>
                  <p className="mt-1 text-[0.75rem] text-muted/80">{t('Reg. no.: to be supplied')}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {results.length === 0 && (
          <p className="mt-10 border border-line p-8 text-[1rem] text-muted">{f.hospital && f.hospital !== 'Kochi' ? lang === 'ml' ? `${t(f.hospital)}: ${t('The doctor list for this hospital will be added soon.')}` : `The doctor list for Sunrise ${f.hospital} will be added soon.` : t('No doctors match these filters. Try removing one.')}</p>
        )}
        <div className="mt-10"><TextLink to="/doctors">{t('View all doctors')}</TextLink></div>
      </div>
    </section>
  )
}

/* ───────────────────────── Body sections (client copy, verbatim) ───────────────────────── */

function List({ items, cols = 2 }: { items: string[]; cols?: 1 | 2 }) {
  return (
    <ul className={cn('grid gap-x-16', cols === 2 && 'md:grid-cols-2')}>
      {items.map((x) => <li key={x} className="flex items-baseline gap-4 border-t border-ink/12 py-4 text-[1.0312rem] font-bold text-ink last:border-b md:[&:nth-last-child(2):nth-child(odd)]:border-b"><span aria-hidden className="h-1.5 w-1.5 shrink-0 translate-y-[-0.1875rem] rounded-full bg-chrome" />{t(x)}</li>)}
    </ul>
  )
}

const focus = ['Minimally Invasive Surgery', 'Laparoscopic Surgery', 'Robotic-Assisted Surgery', 'Advanced Gastrointestinal Surgery', 'Gynaecological and Endoscopic Procedures', 'Advanced Hernia and Abdominal Wall Surgery', 'Specialised Orthopaedic and Joint Replacement Procedures']
const expertise = ['General and Minimally Invasive Surgery', 'Obstetrics and Gynaecology', 'Orthopaedics and Joint Replacement', 'Cardiology and Cardiothoracic Surgery', 'Neurology and Neurosurgery', 'Urology', 'Gastroenterology', 'Medical and Surgical Oncology', 'Paediatrics and Neonatology', 'ENT', 'Plastic and Reconstructive Surgery', 'Critical Care and Emergency Medicine', 'Radiology and Diagnostic Services']
const infra = ['Advanced CT and diagnostic imaging capabilities', 'Cardiac diagnostic and interventional facilities', 'Robotic-assisted surgical technology', 'Modern laparoscopic surgical systems', 'Specialised operating theatres', 'Critical care and intensive care facilities', 'Neonatal and specialised patient-care infrastructure']

const capabilities = [
  ['Laparoscopic Surgery', 'Advanced minimally invasive surgical procedures across relevant specialities, designed to reduce the need for large surgical incisions where clinically appropriate.'],
  ['Endoscopic Procedures', 'Specialised endoscopic techniques that support diagnosis and treatment across selected medical and surgical conditions.'],
  ['Robotic-Assisted Surgery', 'Integration of robotic technology into selected surgical procedures, supporting advanced surgical approaches based on individual patient requirements.'],
  ['Advanced Surgical Infrastructure', 'Modern operating theatres, specialised equipment and supporting facilities that contribute to safe and effective surgical care.'],
]

const education = [
  ['Surgeon Training Programmes', 'We support professional learning through structured training initiatives and opportunities to develop practical knowledge of advanced surgical techniques.'],
  ['International Medical Conferences', 'Our conferences bring together medical professionals, surgeons and experts to share knowledge, discuss developments and explore advancements in clinical practice.'],
  ['Surgical Workshops and Knowledge Exchange', 'Specialised workshops and professional interactions provide opportunities for medical professionals to learn from experienced practitioners and exchange clinical insights.'],
]

const initiatives = [
  { t: 'Sunrise Haven', d: 'A dedicated maternity and women-focused healthcare initiative designed to bring together specialist medical care, maternity services and neonatal support.', e: 'Sunrise Haven reflects our commitment to supporting women and families through important stages of their healthcare journey.', cta: 'Discover Sunrise Haven', to: '/about/initiatives' },
  { t: 'Sunrise Select', d: 'Sunrise Select is an exclusive healthcare membership initiative designed to make selected healthcare services and benefits more accessible to individuals and families.', e: 'Through membership benefits, we aim to encourage greater engagement with healthcare and make access to eligible services more convenient.', cta: 'Explore Sunrise Select', to: '/select' },
  { t: 'Corporate Wellness', d: 'We work towards extending healthcare services to organisations through corporate healthcare initiatives, medical assessments and employee wellness programmes.' },
  { t: 'Preventive Healthcare', d: 'We believe that better healthcare begins with awareness, early evaluation and timely medical attention.', e: 'Through health campaigns, medical camps and preventive health initiatives, we aim to encourage individuals and communities to take a more proactive approach to their health.' },
]

const milestones = [
  ['2005', 'The Beginning', 'Sunrise began its journey in Kochi as a 20-bed hospital with two departments.'],
  ['2006', 'Expanding Diagnostic Capabilities', 'The introduction of advanced diagnostic services marked an important step in strengthening the hospital’s clinical infrastructure.'],
  ['2009', 'Surgical Knowledge Sharing', 'Sunrise hosted a National Hernia Conference, contributing to professional interaction and knowledge-sharing in surgical practice.'],
  ['2013 Onwards', 'Expanding Healthcare Services', 'The organisation continued to strengthen its medical specialities and expand its presence across Kerala.'],
  ['2018–2019', 'Advancing Surgical Capabilities', 'Continued development of minimally invasive surgical techniques, medical education and specialised clinical programmes.'],
  ['2025–2026', 'Strengthening the Healthcare Network', 'Further investment in specialised infrastructure, advanced medical capabilities and healthcare initiatives.'],
]

const hospitalList = [
  ['Kochi', 'kochi'], ['Kozhikode', 'calicut'], ['Erattupetta', 'erattupetta'], ['Changaramkulam', 'changaramkulam'], ['Kulanada', 'kulanada'], ['Kanhangad', 'kanhangad'],
]

/** Bold, dark-teal names inside running text. Matches the English names and their Malayalam spellings (with the "-um" ending kept whole). */
const NAME_RE = /(Dr\. Hafeez Rahman Padiyath|Mrs\. Parveen Hafeez|ഡോ\. ഹഫീസ് റഹ്മാൻ പടിയത്ത(?:്|ും)?|ശ്രീമതി പർവീൺ ഹഫീസ(?:്|ും)?)/g
function Names({ children }: { children: string }) {
  return <>{children.split(NAME_RE).map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-peacock-600">{part}</strong> : part))}</>
}

function WhoWeAre() {
  return (
      <Block id="who" n="01" label="Who we are" tone="mist">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <Reveal>
            <h2 id="who-h" className="max-w-[16ch] text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">{t('From a Vision in Kochi to a Growing Healthcare Network')}</h2>
            <figure className="mt-12 hidden lg:block">
              <img src={`${import.meta.env.BASE_URL}images/about/hafeez-rahman.png`} alt={t('Dr. Hafeez Rahman Padiyath, founder of Sunrise')} width={832} height={1064} loading="lazy" className="mx-auto h-auto w-full max-w-[26rem]" />
            </figure>
          </Reveal>
          <Reveal delay={0.08} className="space-y-6">
            <P><Names>{t('Founded in 2005 by Dr. Hafeez Rahman Padiyath and Mrs. Parveen Hafeez, Sunrise Group of Hospitals began with a vision to make advanced healthcare accessible through medical expertise, innovation and compassionate service.')}</Names></P>
            <P>{t('Starting with a 20-bed hospital and two departments in Kochi, Sunrise has steadily expanded its clinical capabilities, infrastructure and geographical presence.')}</P>
            <P>{t('Over the years, we have developed expertise in minimally invasive surgery, strengthened our multi-speciality medical services, invested in advanced technologies and established a network of hospitals serving communities across Kerala.')}</P>
            <p className="max-w-[60ch] border-l-2 border-chrome pl-6 text-[1.1875rem] font-bold leading-[1.6] text-ink">{t('Today, Sunrise represents a growing healthcare organisation built around two core strengths: advanced medical and surgical capabilities, and a connected network of specialised hospitals.')}</p>
            <P>{t('Our journey continues with a commitment to advancing healthcare standards, developing medical talent and bringing specialised treatment closer to the people who need it.')}</P>
            <div className="pt-2"><TextLink to="/about">{t('Read Our Story')}</TextLink></div>
          </Reveal>
        </div>
      </Block>
  )
}

function Body() {
  return (
    <>
      <Block id="pillars" n="04" label="Our two core pillars" tone="mist">
        <Reveal>
          <h2 id="pillars-h" className="max-w-[20ch] text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">{t('Built on Surgical Excellence. Connected Through a Strong Healthcare Network.')}</h2>
          <P className="mt-6">{t('Our identity is shaped by two equally important commitments.')}</P>
        </Reveal>
        <div className="mt-16 grid gap-px bg-ink/15 lg:grid-cols-2">
          <Reveal className="bg-mist pb-4 lg:pr-14">
            <div className="border-t-2 border-chrome pt-8">
              <h3 className="text-[1.7rem] font-bold tracking-[-0.02em] text-ink">{t('Advanced Surgical Excellence')}</h3>
              <P className="mt-5">{t('Sunrise has developed a strong foundation in minimally invasive surgery and advanced surgical techniques.')}</P>
              <P className="mt-4">{t('Our clinical capabilities include laparoscopic, endoscopic and robotic-assisted procedures across selected medical and surgical specialities.')}</P>
              <P className="mt-4">{t('We continue to invest in surgical infrastructure, technology, specialist expertise and clinical development to support the changing needs of modern healthcare.')}</P>
              <p className="mt-8 text-[0.75rem] font-bold uppercase tracking-[.2em] text-muted">{t('Our focus areas include')}</p>
              <div className="mt-4"><List items={focus} cols={1} /></div>
              <div className="mt-8"><TextLink to="/mis">{t('Explore Our Surgical Expertise')}</TextLink></div>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="bg-mist pb-4 lg:pl-14">
            <div className="border-t-2 border-chrome pt-8">
              <h3 className="text-[1.7rem] font-bold tracking-[-0.02em] text-ink">{t('A Growing Multi-Speciality Hospital Network')}</h3>
              <P className="mt-5">{t('Sunrise has expanded from its beginnings in Kochi into a six-hospital network serving different communities across Kerala.')}</P>
              <P className="mt-4">{t('Our hospitals bring together specialist doctors, medical departments, diagnostic capabilities and treatment facilities under a shared organisational vision.')}</P>
              <P className="mt-4">{t('Each hospital contributes to our larger goal of making quality healthcare and specialised medical services more accessible.')}</P>
              <figure className="mt-10"><img src={img('kerala')} alt={t('Kerala backwaters at sunrise')} loading="lazy" className="aspect-[16/10] w-full object-cover" /></figure>
              <div className="mt-8"><TextLink to="/hospitals">{t('Explore Our Hospital Network')}</TextLink></div>
            </div>
          </Reveal>
        </div>
      </Block>

      <Block id="expertise" n="05" label="Our medical expertise">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <Reveal>
            <h2 id="expertise-h" className="max-w-[16ch] text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">{t('Comprehensive Specialities. Connected Medical Capabilities.')}</h2>
            <P className="mt-8">{t('Our medical network brings together experienced doctors and specialised departments across a broad range of healthcare disciplines.')}</P>
            <P className="mt-4">{t('From preventive consultations and diagnostic services to complex surgical procedures, our teams work across specialities to address diverse patient needs.')}</P>
            <P className="mt-4">{t('Our multidisciplinary approach supports coordinated medical care and access to relevant specialist expertise.')}</P>
            <div className="mt-8 flex flex-wrap gap-x-8"><TextLink to="/specialities">{t('Explore All Departments')}</TextLink><TextLink to="#find-doctor">{t('Find a Doctor')}</TextLink></div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mb-4 text-[0.75rem] font-bold uppercase tracking-[.2em] text-muted">{t('Our areas of medical expertise include')}</p>
            <List items={expertise} cols={1} />
          </Reveal>
        </div>
      </Block>

      <Block id="surgical" n="06" label="Surgical innovation and advanced technology" tone="mist">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <Reveal>
            <h2 id="surgical-h" className="max-w-[16ch] text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">{t('Pushing the Boundaries of Modern Surgical Care')}</h2>
            <P className="mt-8">{t('Medical innovation has been an important part of the Sunrise journey.')}</P>
            <P className="mt-4">{t('With a strong focus on minimally invasive techniques, we continue to develop our surgical capabilities through advanced equipment, specialised operating facilities and experienced surgical teams.')}</P>
            <figure className="mt-10"><img src={img('surgery')} alt={t('A surgical team in an operating theatre (illustrative photo)')} loading="lazy" className="aspect-[4/3] w-full object-cover" /></figure>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mb-2 text-[0.75rem] font-bold uppercase tracking-[.2em] text-muted">{t('Our surgical capabilities include')}</p>
            <dl>
              {capabilities.map(([title, d]) => (
                <div key={title} className="border-t border-ink/15 py-7 last:border-b">
                  <dt className="text-[1.25rem] font-bold tracking-[-0.01em] text-ink">{t(title)}</dt>
                  <dd className="mt-2 max-w-[52ch] text-[1rem] leading-[1.75] text-muted">{t(d)}</dd>
                </div>
              ))}
            </dl>
            <P className="mt-8">{t('Our approach is driven by the belief that innovation should translate into meaningful advancements in patient care.')}</P>
            <div className="mt-6"><TextLink to="/mis">{t('Discover Our Surgical Capabilities')}</TextLink></div>
          </Reveal>
        </div>
      </Block>

      <Block id="education" n="07" label="Medical education and surgeon training">
        <Reveal>
          <h2 id="education-h" className="max-w-[22ch] text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">{t('Advancing Healthcare Through Knowledge. Empowering Surgeons Through Training.')}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3 md:gap-12">
            <P>{t('At Sunrise, our contribution to healthcare extends beyond our hospitals.')}</P>
            <P>{t('We believe that the future of medicine depends on continuous learning, practical training, professional collaboration and the exchange of medical knowledge.')}</P>
            <P>{t('Through surgeon training programmes, international medical conferences, workshops and educational initiatives, Sunrise supports the development of medical professionals and the advancement of surgical practice.')}</P>
          </div>
        </Reveal>
        <ul className="mt-16 grid border-t-2 border-chrome md:grid-cols-3">
          {education.map(([title, d], i) => (
            <li key={title} className={cn('border-line py-8 md:py-10', i > 0 && 'border-t md:border-t-0', i > 0 && 'md:border-l', i > 0 ? 'md:pl-10' : '', i < education.length - 1 ? 'md:pr-10' : '')}>
              <Reveal delay={i * 0.08}>
                <span aria-hidden className="text-[0.75rem] font-bold tabular-nums text-chrome">0{i + 1}</span>
                <h3 className="mt-3 text-[1.35rem] font-bold leading-snug tracking-[-0.01em] text-ink md:min-h-[2.75em]">{t(title)}</h3>
                <p className="mt-4 text-[1rem] leading-[1.75] text-muted">{t(d)}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-16 grid items-stretch gap-0 border border-line lg:grid-cols-[1fr_1.2fr]">
          <img src={about('tl-legends')} alt={t('Dr. Hafeez Rahman Padiyath speaking at the LEGENDS international conference')} loading="lazy" className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto" />
          <div className="p-8 md:p-12">
            <p className="text-[0.75rem] font-bold uppercase tracking-[.2em] text-chrome">{t('International conference')}</p>
            <h3 className="mt-4 text-[clamp(1.5rem,2.6vw,2.2rem)] font-bold leading-[1.2] tracking-[-0.02em] text-ink">{t('LEGENDS – International Gynaecology Conference')}</h3>
            <P className="mt-5">{t('LEGENDS represents Sunrise’s commitment to international medical collaboration and professional education, bringing together specialists to share knowledge and discuss developments in gynaecological practice.')}</P>
            <h4 className="mt-8 text-[1.15rem] font-bold text-ink">{t('Building the Next Generation of Medical Expertise')}</h4>
            <P className="mt-2">{t('Our commitment to medical education reflects a larger vision: contributing to the development of skilled healthcare professionals who can take advanced medical practice forward.')}</P>
            <p className="mt-5 max-w-[60ch] font-bold leading-[1.7] text-ink">{t('We believe that advancing healthcare means not only delivering better treatment today, but also preparing medical professionals for tomorrow.')}</p>
            <div className="mt-6"><TextLink to="/academy">{t('Explore Medical Education & Training')}</TextLink></div>
          </div>
        </Reveal>
      </Block>

      <Block id="leadership" n="08" label="Our leadership and medical legacy" tone="mist">
        <Reveal>
          <h2 id="leadership-h" className="max-w-[18ch] text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">{t('A Vision That Continues to Shape Healthcare')}</h2>
          <P className="mt-6">{t('The Sunrise journey is closely connected to the vision of its founders and the commitment of its medical professionals.')}</P>
        </Reveal>
        <div className="mt-16 grid gap-12 md:grid-cols-2 lg:gap-20">
          {[
            { n: 'Dr. Hafeez Rahman Padiyath', r: 'Founder and Chairman', src: about('chairman'), alt: 'Dr. Hafeez Rahman Padiyath', ps: ['Dr. Hafeez Rahman Padiyath founded Sunrise with a vision to advance minimally invasive surgery and make quality healthcare accessible to more people.', 'His experience in laparoscopic and gynaecological surgery, along with his involvement in surgical education and professional knowledge-sharing, has contributed to the organisation’s medical identity.', 'His commitment to surgical innovation, training and clinical development continues to influence the direction of Sunrise.'] },
            { n: 'Mrs. Parveen Hafeez', r: 'Co-Founder and Managing Director', src: about('team-parveen'), alt: 'Mrs. Parveen Hafeez', ps: ['Mrs. Parveen Hafeez has been part of the journey of Sunrise since its inception, contributing to the organisation’s development, management and growth.', 'Together, the founders established the foundation on which Sunrise continues to build its healthcare network.'] },
          ].map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08}>
              <article>
                <img src={p.src} alt={t(p.alt)} loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
                <h3 className="mt-8 text-[1.6rem] font-bold tracking-[-0.02em] text-ink">{t(p.n)}</h3>
                <p className="mt-1 text-[0.75rem] font-bold uppercase tracking-[.2em] text-chrome">{t(p.r)}</p>
                <div className="mt-5 space-y-4">{p.ps.map((x) => <P key={x}>{t(x)}</P>)}</div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14"><TextLink to="/about/leadership">{t('Meet Our Leadership Team')}</TextLink></Reveal>
      </Block>

      <Block id="infrastructure" n="09" label="Technology and healthcare infrastructure">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <Reveal>
            <h2 id="infrastructure-h" className="max-w-[18ch] text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">{t('Investing in the Infrastructure of Tomorrow’s Healthcare')}</h2>
            <P className="mt-8">{t('Building a strong healthcare network requires continuous investment in infrastructure, technology and people.')}</P>
            <P className="mt-4">{t('Sunrise continues to strengthen its hospitals through advanced diagnostic equipment, specialised treatment facilities, modern operating theatres and critical care infrastructure.')}</P>
            <figure className="mt-10"><img src={img('imaging')} alt={t('A CT scanner (illustrative photo)')} loading="lazy" className="aspect-[4/3] w-full object-cover" /></figure>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mb-4 text-[0.75rem] font-bold uppercase tracking-[.2em] text-muted">{t('Our healthcare infrastructure includes')}</p>
            <List items={infra} cols={1} />
            <P className="mt-8">{t('Through these investments, we aim to strengthen the diagnostic and treatment capabilities of our hospitals and support the delivery of specialised healthcare.')}</P>
            <div className="mt-6"><TextLink to="/facilities">{t('Explore Our Facilities')}</TextLink></div>
          </Reveal>
        </div>
      </Block>

      <Block id="initiatives" n="10" label="Our healthcare initiatives" tone="mist">
        <Reveal>
          <h2 id="initiatives-h" className="max-w-[18ch] text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">{t('Extending Healthcare Beyond Hospital Walls')}</h2>
          <P className="mt-6">{t('Our vision for healthcare goes beyond conventional hospital services.')}</P>
          <P className="mt-3">{t('Through specialised initiatives and patient-focused programmes, Sunrise continues to explore new ways of making healthcare more accessible, personalised and preventive.')}</P>
        </Reveal>
        <ul className="mt-16 grid gap-px bg-ink/15 md:grid-cols-2">
          {initiatives.map((it, i) => (
            <li key={it.t} className="bg-mist">
              <Reveal delay={(i % 2) * 0.08} className="flex h-full flex-col p-8 md:p-12 [li:nth-child(odd)_&]:md:pl-0 [li:nth-child(even)_&]:md:pr-0">
                <h3 className="flex items-center gap-3 text-[1.5rem] font-bold tracking-[-0.02em] text-ink">{it.t === 'Sunrise Select' && <Crown size={22} weight="regular" aria-hidden className="text-chrome" />}{t(it.t)}</h3>
                <P className="mt-4">{t(it.d)}</P>
                {it.e && <P className="mt-3">{t(it.e)}</P>}
                {it.cta && <div className="mt-auto pt-6"><TextLink to={it.to!}>{t(it.cta)}</TextLink></div>}
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-12 flex flex-wrap gap-x-8"><TextLink to="/about/initiatives">{t('Explore Our Healthcare Initiatives')}</TextLink><TextLink to="/pharmacy">{t('Sunrise Pharmacy network')}</TextLink></Reveal>
      </Block>

      <Block id="network" n="11" label="Our six-hospital network">
        <Reveal>
          <h2 id="network-h" className="max-w-[20ch] text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">{t('One Group. Six Hospitals. A Shared Commitment to Care.')}</h2>
          <P className="mt-6">{t('From our founding location in Kochi to our growing presence across Kerala, Sunrise has developed a network of hospitals serving diverse communities.')}</P>
          <P className="mt-3">{t('Our six hospital locations are:')}</P>
        </Reveal>
        <ul className="mt-12 grid border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-3">
          {hospitalList.map(([town, id], i) => {
            const h = hospitals.find((x) => x.id === id)!
            return (
              <li key={id} className="border-b border-ink/15">
                <Link to={`/hospitals/${id}`} className="group flex min-h-[8.25rem] flex-col justify-between gap-6 p-6 transition hover:bg-mist md:p-8">
                  <span className="flex items-start justify-between">
                    <span aria-hidden className="text-[0.75rem] font-bold tabular-nums text-chrome">0{i + 1}</span>
                    <ArrowUpRight size={20} weight="bold" aria-hidden className="text-ink/30 transition group-hover:text-peacock-600" />
                  </span>
                  <span>
                    <span className="block text-[1.35rem] font-bold tracking-[-0.01em] text-ink">{t('Sunrise Hospital,')} {t(town)}</span>
                    <span className="mt-1 block text-[0.875rem] text-muted">{t(h.district)}{h.nabh ? ` · ${t('NABH accredited')}` : ''}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        <Reveal className="mt-10">
          <P>{t('Each hospital contributes to the larger Sunrise network through its medical teams, speciality services and healthcare facilities.')}</P>
          <P className="mt-3">{t('Our network allows us to bring the Sunrise philosophy and medical expertise closer to the communities we serve.')}</P>
          <div className="mt-6"><TextLink to="/hospitals">{t('Explore All Six Hospitals')}</TextLink></div>
        </Reveal>
      </Block>

      <Block id="journey" n="12" label="Our journey and milestones" tone="mist">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <h2 id="journey-h" className="max-w-[14ch] text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">{t('Every Milestone Is Part of a Bigger Vision')}</h2>
            <P className="mt-8">{t('Since 2005, Sunrise has continued to evolve through medical advancements, infrastructure development, professional collaboration, and the expansion of its healthcare network.')}</P>
            <div className="mt-8"><TextLink to="/about/history">{t('Explore Our Complete Journey')}</TextLink></div>
          </Reveal>
          <ol className="relative">
            <span aria-hidden className="absolute bottom-3 left-[0.3125rem] top-3 w-px bg-chrome/50" />
            {milestones.map(([y, title, d], i) => (
              <li key={y}>
                <Reveal delay={Math.min(i, 3) * 0.05} className="relative pb-10 pl-10 last:pb-0">
                  <span aria-hidden className="absolute left-0 top-[0.4375rem] h-[0.6875rem] w-[0.6875rem] rounded-full border-2 border-chrome bg-mist" />
                  <p className="text-[0.8125rem] font-bold uppercase tracking-[.18em] text-chrome">{t(y)}</p>
                  <h3 className="mt-1 text-[1.2rem] font-bold tracking-[-0.01em] text-ink">{t(title)}</h3>
                  <p className="mt-2 max-w-[56ch] text-[1rem] leading-[1.75] text-muted">{t(d)}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Block>

      <Block id="philosophy" n="13" label="Our philosophy">
        <Reveal className="mx-auto max-w-[51.25rem] text-center">
          <h2 id="philosophy-h" className="text-[clamp(2.4rem,5.6vw,4.6rem)] font-bold leading-[1.1] tracking-[-0.035em] text-peacock">{t('Care Beyond Cure')}</h2>
          <span aria-hidden className="mx-auto mt-10 block h-px w-16 bg-chrome" />
          <div className="mx-auto mt-10 max-w-[60ch] space-y-5 text-[1.1875rem] leading-[1.8] text-muted">
            <p>{t('At Sunrise, we believe that healthcare is about more than treating a medical condition.')}</p>
            <p>{t('It is about understanding people, supporting families, respecting individual needs, and making every healthcare interaction meaningful.')}</p>
            <p>{t('Our philosophy, Care Beyond Cure, reflects our commitment to combining clinical expertise with empathy, integrity and responsibility.')}</p>
            <p className="font-bold text-ink">{t('It is the belief that guides our doctors, supports our teams and shapes the way we continue to grow as a healthcare organisation.')}</p>
          </div>
        </Reveal>
      </Block>

      <section id="closing" aria-labelledby="closing-h" className="on-dark bg-ink py-24 text-white md:py-36">
        <Reveal className={cn(wrap, 'text-center')}>
          <p className="mb-8 flex items-center justify-center gap-4 text-[0.75rem] font-bold uppercase tracking-[.22em] text-sun"><span aria-hidden className="tabular-nums text-chrome">14</span><span aria-hidden className="h-px w-10 bg-sand" />{t('Closing')}</p>
          <h2 id="closing-h" className="mx-auto max-w-[18ch] text-[clamp(2.2rem,4.8vw,4rem)] font-bold leading-[1.12] tracking-[-0.03em]">{t('Building the Future of Healthcare, Together.')}</h2>
          <p className="mx-auto mt-8 max-w-[62ch] text-[1.125rem] leading-[1.8] text-white/75">{t('From advancing surgical techniques and strengthening medical education to expanding our hospital network and developing new healthcare initiatives, Sunrise continues to move forward with a clear purpose.')}</p>
          <p className="mx-auto mt-4 max-w-[62ch] text-[1.125rem] leading-[1.8] text-white/75">{t('We remain committed to medical excellence, innovation, professional development, and compassionate care.')}</p>
          <p className="mt-8 font-bold">{t('Sunrise Group of Hospitals – Care Beyond Cure.')}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/hospitals" className="inline-flex h-14 items-center gap-2 rounded-full bg-peacock px-8 font-bold text-white hover:bg-peacock-600">{t('Explore Our Hospitals')} <ArrowRight size={18} weight="bold" aria-hidden /></Link>
            <Link to="/contact" className="inline-flex h-14 items-center gap-2 rounded-full px-8 font-bold ring-1 ring-white/40 hover:bg-white/10">{t('Connect With Us')}</Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}


/** Review aid: flips between the two hero versions. Bottom left, clear of the floating Book bar on the right. */
function VersionSwitch({ version }: { version: 1 | 2 }) {
  const item = (v: 1 | 2, to: string) => (
    <Link
      to={to}
      aria-current={version === v ? 'page' : undefined}
      onClick={() => window.scrollTo({ top: 0 })}
      className={cn('px-4 py-2 text-[0.8125rem] font-bold transition-colors', version === v ? 'bg-peacock text-white' : 'text-ink hover:bg-mist')}
    >
      {t('Version')} {v}
    </Link>
  )
  return (
    <div role="group" aria-label={t('Hero version')} className="fixed bottom-20 left-4 z-[60] flex divide-x divide-line overflow-hidden rounded-full border border-line bg-white shadow-[0_10px_30px_-12px_rgba(35,31,32,0.35)] md:bottom-6 md:left-6">
      {item(1, '/v1')}
      {item(2, '/v2')}
    </div>
  )
}

export function LuxuryHome({ version = 2 }: { version?: 1 | 2 }) {
  useDocTitle(t('Home'))
  return (
    <LuxuryFrame overlay={version === 2}>
      {version === 1 ? <HeroV1 /> : <Hero />}
      <KeyNumbers />
      <DoctorDiscovery />
      <Body />
      <VersionSwitch version={version} />
    </LuxuryFrame>
  )
}
