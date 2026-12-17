import { ArrowRight, CalendarPlus, Phone } from '@phosphor-icons/react'
import { useState, type ReactNode } from 'react'
import { Link } from '../router'
import { Reveal } from '../components/ui/reveal'
import { allDoctors, GROUP_PHONE, GROUP_TEL, getTreatment, img, posts } from '../content'
import { cn } from '../lib/cn'
import { Label, LuxuryFrame, P, TextLink, section, wrap } from '../components/luxury'
import { useDocTitle } from '../components/chrome'

/**
 * Luxury Corporate: Leadership in Minimally Invasive Surgery (MIS).
 * Client brief (v3, About Sunrise point 2): a separate page for Leadership in MIS with Procedure Categories,
 * Surgeon Expertise, Patient Education and more.
 * Copy that describes Sunrise's capability is the client's own (PDF "Home Corporate – Kochi Hospital", sections 4 and 6).
 * Procedures, surgeons and articles are read from the site's own data, so nothing here is invented.
 * No surgery counts, success rates or "best" claims: NMC advertising rules.
 */

const about = (n: string) => `${import.meta.env.BASE_URL}images/about/${n}.jpg`

const H2 = ({ id, children, className }: { id: string; children: ReactNode; className?: string }) => (
  <h2 id={id} className={cn('mt-8 max-w-[20ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock', className)}>{children}</h2>
)

/* Procedure categories: grouped from the client's focus areas; each procedure comes from the treatments data. */
const categories = [
  { id: 'gi', name: 'Gastrointestinal and abdominal wall', lead: 'Advanced gastrointestinal surgery, and advanced hernia and abdominal wall surgery.', slugs: ['hernia-surgery', 'gallbladder-removal', 'piles-surgery', 'fissure-treatment'] },
  { id: 'gyn', name: 'Gynaecological and endoscopic', lead: 'Gynaecological and endoscopic procedures through small incisions.', slugs: ['laparoscopic-hysterectomy'] },
  { id: 'uro', name: 'Urological', lead: 'Telescope-based and keyhole treatment of the urinary tract.', slugs: ['kidney-stone-removal'] },
  { id: 'ortho', name: 'Orthopaedic and joint replacement', lead: 'Specialised orthopaedic and joint replacement procedures.', slugs: ['knee-replacement'] },
] as const

function Categories() {
  const [i, setI] = useState(0)
  const c = categories[i]
  const items = c.slugs.map((s) => getTreatment(s)).filter((t): t is NonNullable<typeof t> => !!t)
  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End', 'ArrowDown', 'ArrowUp'].includes(k)) return
    e.preventDefault()
    const n = k === 'Home' ? 0 : k === 'End' ? categories.length - 1 : (i + (k === 'ArrowRight' || k === 'ArrowDown' ? 1 : -1) + categories.length) % categories.length
    setI(n)
    document.getElementById(`mis-tab-${categories[n].id}`)?.focus()
  }
  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
      <div role="tablist" aria-label="Procedure categories" aria-orientation="vertical" onKeyDown={onKey} className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
        {categories.map((t, n) => (
          <button key={t.id} role="tab" id={`mis-tab-${t.id}`} aria-selected={n === i} aria-controls="mis-panel" tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}
            className={cn('flex min-h-14 shrink-0 items-center gap-4 border-ink/15 px-1 text-left text-[1rem] font-bold transition max-lg:border-b-2 max-lg:px-3 lg:border-t lg:py-4 lg:last:border-b',
              n === i ? 'border-chrome text-ink max-lg:border-chrome' : 'text-muted hover:text-ink max-lg:border-transparent')}>
            <span aria-hidden className={cn('text-[0.75rem] tabular-nums', n === i ? 'text-chrome' : 'text-muted/60')}>0{n + 1}</span>{t.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="mis-panel" aria-labelledby={`mis-tab-${c.id}`} tabIndex={0} className="min-w-0 outline-offset-8">
        <p className="max-w-[56ch] text-[1.1875rem] font-bold leading-snug text-ink">{c.lead}</p>
        <ul className="mt-8">
          {items.map((t) => (
            <li key={t.slug} className="border-t border-ink/15 last:border-b">
              <Link to={`/treatments/${t.slug}`} className="group grid gap-2 py-6 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
                <span>
                  <span className="block text-[1.25rem] font-bold tracking-[-0.01em] text-ink">{t.name}</span>
                  <span className="mt-2 block max-w-[62ch] text-[0.9688rem] leading-[1.7] text-muted">{t.summary}</span>
                </span>
                <span className="inline-flex items-center gap-2 text-[0.875rem] font-bold text-peacock-600 md:justify-end">Read more <ArrowRight size={16} weight="bold" aria-hidden className="transition group-hover:translate-x-1 motion-reduce:transform-none" /></span>
              </Link>
            </li>
          ))}
        </ul>
        {items.length === 1 && <p className="mt-6 text-[0.875rem] text-muted">More procedures in this category will be added as Sunrise confirms them.</p>}
      </div>
    </div>
  )
}

const capabilities = [
  ['Laparoscopic Surgery', 'Advanced minimally invasive surgical procedures across relevant specialities, designed to reduce the need for large surgical incisions where clinically appropriate.'],
  ['Endoscopic Procedures', 'Specialised endoscopic techniques that support diagnosis and treatment across selected medical and surgical conditions.'],
  ['Robotic-Assisted Surgery', 'Integration of robotic technology into selected surgical procedures, supporting advanced surgical approaches based on individual patient requirements.'],
  ['Advanced Surgical Infrastructure', 'Modern operating theatres, specialised equipment and supporting facilities that contribute to safe and effective surgical care.'],
]

const askSurgeon = [
  'Why do you recommend this procedure, and what are the other options?',
  'Is a keyhole approach suitable for me, or is open surgery safer in my case?',
  'What will happen before, during and after the operation?',
  'How long will I stay in hospital, and when can I return to normal activity?',
  'What are the risks that apply to me, and how are they managed?',
  'What follow-up care will I need?',
]

export function LuxuryMIS() {
  useDocTitle('Leadership in Minimally Invasive Surgery')

  // Surgeons: Sunrise doctors whose designation or profile text mentions laparoscopic, endoscopic, arthroscopic, keyhole or
  // minimally invasive work (read from the doctors data, not typed here). Laparoscopic designations come first.
  const mis = /laparoscop|endoscop|arthroscop|keyhole|minimally invasive|minimal access/i
  const surgeons = allDoctors
    .filter((d) => /laparoscop|gynaecolog|urolog|gastro|orthopaedic|general surg/i.test(d.area) && !/\bENT\b|neuro|plastic|cardio/i.test(d.area) && mis.test(`${d.area} ${d.bio} ${d.overview.join(' ')}`))
    .sort((x, y) => Number(/laparoscop/i.test(y.area)) - Number(/laparoscop/i.test(x.area)))
    .slice(0, 6)
  const articles = posts.filter((p) => p.cat === 'Surgery' || ['hernia-surgery', 'gallbladder-removal', 'laparoscopic-hysterectomy'].includes(p.treatment ?? '')).slice(0, 3)

  return (
    <LuxuryFrame>
      {/* Hero */}
      <section aria-labelledby="mis-h" className="bg-white">
        <div className={cn(wrap, 'grid items-center gap-12 pb-20 pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:pb-28 lg:pt-20')}>
          <div>
            <Reveal><Label>Surgical excellence</Label></Reveal>
            <Reveal delay={0.08}>
              <h1 id="mis-h" className="mt-8 max-w-[16ch] text-[clamp(2.4rem,4.8vw,4.2rem)] font-bold leading-[1.08] tracking-[-0.035em] text-peacock">Leadership in Minimally Invasive Surgery</h1>
              <p className="mt-7 max-w-[46ch] text-[1.1875rem] font-bold leading-snug text-ink">Sunrise has developed a strong foundation in minimally invasive surgery and advanced surgical techniques.</p>
              <P className="mt-5">Our clinical capabilities include laparoscopic, endoscopic and robotic-assisted procedures across selected medical and surgical specialities.</P>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
                <Link to="/book" className="inline-flex h-14 items-center gap-2 rounded-full bg-peacock px-8 font-bold text-white transition hover:bg-peacock-600"><CalendarPlus size={18} weight="bold" aria-hidden /> Book a consultation</Link>
                <TextLink to="#surgeons">Meet our surgeons</TextLink>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.12} y={32}>
            <figure className="relative">
              <div aria-hidden className="absolute -bottom-4 -right-4 hidden h-full w-full border border-chrome/50 md:block" />
              <img src={img('surgery')} alt="A surgical team in an operating theatre (illustrative photo)" className="relative aspect-[5/4] w-full object-cover" />
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Approach */}
      <section aria-labelledby="mis-app" className={cn(section, 'bg-mist')}>
        <div className={cn(wrap, 'grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24')}>
          <Reveal>
            <Label n="01">Our approach</Label>
            <H2 id="mis-app">Innovation that translates into better care</H2>
            <P className="mt-8">With a strong focus on minimally invasive techniques, we continue to develop our surgical capabilities through advanced equipment, specialised operating facilities and experienced surgical teams.</P>
            <P className="mt-4">We continue to invest in surgical infrastructure, technology, specialist expertise and clinical development to support the changing needs of modern healthcare.</P>
            <p className="mt-6 max-w-[60ch] border-l-2 border-chrome pl-6 text-[1.125rem] font-bold leading-[1.6] text-ink">Our approach is driven by the belief that innovation should translate into meaningful advancements in patient care.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <dl>
              {capabilities.map(([t, d]) => (
                <div key={t} className="border-t border-ink/15 py-7 last:border-b">
                  <dt className="text-[1.25rem] font-bold tracking-[-0.01em] text-ink">{t}</dt>
                  <dd className="mt-2 max-w-[56ch] text-[1rem] leading-[1.75] text-muted">{d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Procedure categories */}
      <section id="procedures" aria-labelledby="mis-proc" className={cn(section, 'scroll-mt-24 bg-white')}>
        <div className={wrap}>
          <Reveal>
            <Label n="02">Procedure categories</Label>
            <H2 id="mis-proc" className="max-w-[22ch]">Minimally invasive procedures at Sunrise</H2>
            <P className="mt-6">Choose a category to see the procedures and read what each involves. Whether keyhole surgery is right for you is a decision for you and your surgeon.</P>
          </Reveal>
          <Categories />
        </div>
      </section>

      {/* Surgeon expertise */}
      <section id="surgeons" aria-labelledby="mis-doc" className={cn(section, 'scroll-mt-24 bg-mist')}>
        <div className={wrap}>
          <Reveal>
            <Label n="03">Surgeon expertise</Label>
            <H2 id="mis-doc" className="max-w-[22ch]">The surgeons behind the technique</H2>
            <P className="mt-6">Our surgical teams bring experience across laparoscopic, gynaecological, gastrointestinal and joint procedures.</P>
          </Reveal>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {surgeons.map((d, i) => (
              <li key={d.slug}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <Link to={`/doctors/${d.slug}`} className="group flex h-full gap-5 border border-line bg-white p-5 transition hover:border-ink/40">
                    <img src={img(d.photo!)} alt="" loading="lazy" className="h-28 w-24 shrink-0 bg-mist object-cover object-top" />
                    <div className="min-w-0">
                      <h3 className="text-[1.0625rem] font-bold leading-snug text-ink">{d.name}</h3>
                      <p className="mt-1 text-[0.875rem] leading-snug text-muted">{d.area}</p>
                      <p className="mt-3 text-[0.8125rem] text-muted">Sunrise Kochi · {d.exp} yrs</p>
                      <p className="mt-1 text-[0.75rem] text-muted/80">Reg. no.: to be supplied</p>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-10 flex flex-wrap gap-x-8"><TextLink to="/doctors">Find any Sunrise doctor</TextLink><TextLink to="/about/chairman">About Dr. Hafeez Rahman Padiyath</TextLink></Reveal>
        </div>
      </section>

      {/* Patient education */}
      <section aria-labelledby="mis-edu" className={cn(section, 'bg-white')}>
        <div className={cn(wrap, 'grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24')}>
          <Reveal>
            <Label n="04">Patient education</Label>
            <H2 id="mis-edu">Know what to ask. Know what to expect.</H2>
            <P className="mt-6">Good decisions start with good questions. Here are some to take to your consultation.</P>
            <ul className="mt-8">
              {askSurgeon.map((q) => <li key={q} className="flex gap-4 border-t border-ink/12 py-4 text-[1.0312rem] font-bold leading-snug text-ink last:border-b"><span aria-hidden className="mt-[0.5625rem] h-1.5 w-1.5 shrink-0 rounded-full bg-chrome" />{q}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mb-2 text-[0.75rem] font-bold uppercase tracking-[.2em] text-muted">From the Health Hub</p>
            <ul>
              {articles.map((a) => (
                <li key={a.slug} className="border-t border-ink/15 last:border-b">
                  <Link to={`/health-hub/${a.slug}`} className="group block py-6">
                    <span className="text-[0.75rem] font-bold uppercase tracking-[.16em] text-chrome">{a.cat} · {a.mins} min read</span>
                    <span className="mt-2 block text-[1.25rem] font-bold leading-snug tracking-[-0.01em] text-ink group-hover:text-peacock-600">{a.title}</span>
                    <span className="mt-2 block max-w-[56ch] text-[0.9688rem] leading-[1.7] text-muted">{a.intro}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8"><TextLink to="/health-hub">Explore the Health Hub</TextLink></div>
          </Reveal>
        </div>
      </section>

      {/* Training and knowledge */}
      <section aria-labelledby="mis-train" className={cn(section, 'bg-mist')}>
        <div className={wrap}>
          <div className="grid items-stretch gap-0 border border-line bg-white lg:grid-cols-[1fr_1.2fr]">
            <img src={about('tl-legends')} alt="Dr. Hafeez Rahman Padiyath speaking at the LEGENDS international conference" loading="lazy" className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto" />
            <div className="p-8 md:p-12">
              <Label n="05">Training and knowledge sharing</Label>
              <h2 id="mis-train" className="mt-6 max-w-[20ch] text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-peacock">Advancing surgery by teaching it</h2>
              <P className="mt-5">Through surgeon training programmes, international medical conferences, workshops and educational initiatives, Sunrise supports the development of medical professionals and the advancement of surgical practice.</P>
              <ul className="mt-6 space-y-3 text-[1rem] leading-relaxed text-muted">
                <li><strong className="text-ink">LEGENDS</strong> – International Gynaecology Conference, bringing specialists together to share knowledge.</li>
                <li><strong className="text-ink">2009</strong> – Sunrise hosted a National Hernia Conference, contributing to knowledge-sharing in surgical practice.</li>
              </ul>
              <div className="mt-6"><TextLink to="/academy">Explore Medical Education &amp; Training</TextLink></div>
            </div>
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section aria-labelledby="mis-rec" className={cn(section, 'bg-white')}>
        <div className={cn(wrap, 'grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24')}>
          <Reveal><Label n="06">Recognition</Label><H2 id="mis-rec" className="max-w-[14ch]">Recognised by peers</H2></Reveal>
          <Reveal delay={0.08}>
            <ul>
              {['Dubai Health Authority – Best Laparoscopic Surgeon Award', 'World Association of Laparoscopic Surgeons'].map((t) => <li key={t} className="flex gap-4 border-t border-ink/15 py-5 text-[1.15rem] font-bold text-ink last:border-b"><span aria-hidden className="mt-[0.6875rem] h-1.5 w-1.5 shrink-0 rounded-full bg-chrome" />{t}</li>)}
            </ul>
            <p className="mt-6 border-l-2 border-chrome pl-4 text-[0.8438rem] leading-relaxed text-muted">Taken from the current Sunrise website. Awards and recognitions need NMC compliance review before publication, and the issuing body and year should be added.</p>
            <div className="mt-6"><TextLink to="/about/awards">All awards</TextLink></div>
          </Reveal>
        </div>
      </section>

      {/* Closing */}
      <section aria-labelledby="mis-cta" className="on-dark bg-ink py-24 text-white md:py-32">
        <Reveal className={cn(wrap, 'text-center')}>
          <h2 id="mis-cta" className="mx-auto max-w-[20ch] text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.03em]">Talk to a Sunrise surgeon about your options.</h2>
          <p className="mx-auto mt-6 max-w-[56ch] text-[1.125rem] leading-[1.8] text-white/75">Book a consultation and your surgeon will explain which approach is right for you.</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/book" className="inline-flex h-14 items-center gap-2 rounded-full bg-peacock px-8 font-bold text-white hover:bg-peacock-600"><CalendarPlus size={18} weight="bold" aria-hidden /> Book Appointment</Link>
            <a href={`tel:${GROUP_TEL}`} className="inline-flex h-14 items-center gap-2 rounded-full px-8 font-bold ring-1 ring-white/40 hover:bg-white/10"><Phone size={18} weight="bold" aria-hidden /> {GROUP_PHONE}</a>
          </div>
        </Reveal>
      </section>
    </LuxuryFrame>
  )
}
