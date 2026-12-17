import { ArrowRight, Phone, Siren } from '@phosphor-icons/react'
import { useId, useRef, useState } from 'react'
import { Link } from '../router'
import { Mark } from '../components/ui/logo'
import { Reveal } from '../components/ui/reveal'
import { GROUP_PHONE, GROUP_TEL } from '../content'
import { hospitals } from '../data'
import { cn } from '../lib/cn'
import { Label, LuxuryFrame, P, TextLink, section, wrap } from '../components/luxury'
import { useDocTitle } from '../components/chrome'
import { Confirmation, Consent, Field, PrototypeNote, describe, input, validEmail, validPhone } from '../components/form'

/**
 * Luxury Corporate: Sunrise Select page and Patient Feedback & Grievance page (client brief, v3 points 7 and 8).
 * Both forms are prototypes: they validate and show a confirmation, but nothing is sent anywhere yet.
 * DPDP: each form needs an explicit consent tick before it can be submitted.
 */

/* ───────────────────────── shared form pieces ───────────────────────── */

/* ───────────────────────── Sunrise Select ───────────────────────── */

function MembershipCard() {
  return (
    <figure aria-hidden className="relative mx-auto w-full max-w-[28.75rem]">
      <div className="absolute -bottom-4 -right-4 h-full w-full border border-chrome/50" />
      <div className="relative flex aspect-[1.6/1] flex-col justify-between overflow-hidden border border-ink/10 bg-white p-8 shadow-[0_1.5rem_3rem_-1.5rem_rgba(35,31,32,.25)]">
        <Mark className="absolute -right-1 top-1/2 h-[170%] -translate-y-1/2 opacity-[.12]" />
        <div className="relative flex items-start justify-between">
          <p className="text-[0.75rem] font-bold uppercase tracking-[.26em] text-chrome">Membership</p>
          <p className="text-[0.75rem] font-bold uppercase tracking-[.2em] text-muted">Sunrise Group of Hospitals</p>
        </div>
        <div className="relative">
          <p className="text-[2.2rem] font-bold leading-none tracking-[-0.03em] text-ink">Sunrise Select</p>
          <p className="mt-3 text-[0.8125rem] tracking-[.12em] text-muted">MEMBER NAME · ID TO BE ISSUED</p>
        </div>
      </div>
    </figure>
  )
}

const hospitalOptions = hospitals.map((h) => h.town)

function JoinForm() {
  const uid = useId().replace(/:/g, '')
  const [v, setV] = useState({ name: '', phone: '', email: '', hospital: '', type: 'Individual' })
  const [consent, setConsent] = useState(false)
  const [err, setErr] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }))
  const form = useRef<HTMLFormElement>(null)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (v.name.trim().length < 2) er.name = 'Please enter your full name.'
    if (!validPhone(v.phone)) er.phone = 'Enter a 10-digit mobile number, for example 98470 12345.'
    if (v.email && !validEmail(v.email)) er.email = 'This email address looks incomplete.'
    if (!consent) er.consent = 'Please tick the box so we can contact you about Sunrise Select.'
    setErr(er)
    if (Object.keys(er).length) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      return
    }
    setDone(true)
  }

  if (done) return <Confirmation title="Thank you. Your interest is noted." onReset={() => { setDone(false); setV({ name: '', phone: '', email: '', hospital: '', type: 'Individual' }); setConsent(false) }}>
    <p className="mt-4 max-w-[52ch] text-[1rem] leading-relaxed text-muted">A Sunrise Select coordinator will contact you on <strong className="text-ink">{v.phone}</strong> to explain membership and answer your questions.</p>
    <PrototypeNote>Prototype: this form validates but sends nothing yet. It will connect to the CRM / lead management module in the site map.</PrototypeNote>
  </Confirmation>

  return (
    <form ref={form} onSubmit={submit} noValidate className="border border-line p-6 md:p-10" aria-label="Join Sunrise Select">
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Full name" htmlFor={`${uid}n`} error={err.name}>
          <input id={`${uid}n`} value={v.name} onChange={set('name')} autoComplete="name" aria-invalid={!!err.name} aria-describedby={describe(`${uid}n`, err.name)} className={input} />
        </Field>
        <Field label="Mobile number" htmlFor={`${uid}p`} error={err.phone}>
          <input id={`${uid}p`} value={v.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" aria-invalid={!!err.phone} aria-describedby={describe(`${uid}p`, err.phone)} className={input} />
        </Field>
        <Field label="Email" htmlFor={`${uid}e`} error={err.email} optional>
          <input id={`${uid}e`} type="email" value={v.email} onChange={set('email')} autoComplete="email" aria-invalid={!!err.email} aria-describedby={describe(`${uid}e`, err.email)} className={input} />
        </Field>
        <Field label="Preferred hospital" htmlFor={`${uid}h`} optional>
          <select id={`${uid}h`} value={v.hospital} onChange={set('hospital')} className={input}>
            <option value="">No preference</option>
            {hospitalOptions.map((h) => <option key={h}>{h}</option>)}
          </select>
        </Field>
      </div>
      <fieldset className="mt-6">
        <legend className="mb-3 text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">Membership for</legend>
        <div className="flex flex-wrap gap-3">
          {['Individual', 'Family'].map((t) => (
            <label key={t} className={cn('flex min-h-12 cursor-pointer items-center gap-3 border px-5 font-bold text-ink has-[:checked]:border-ink has-[:checked]:bg-mist has-[:focus-visible]:outline has-[:focus-visible]:outline-[0.1875rem] has-[:focus-visible]:outline-peacock', 'border-line')}>
              <input type="radio" name={`${uid}t`} checked={v.type === t} onChange={() => setV((p) => ({ ...p, type: t }))} className="h-4 w-4 accent-[#006B80]" /> {t}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-8"><Consent id={`${uid}c`} checked={consent} onChange={setConsent} error={err.consent}>I agree that Sunrise may use my name and contact details to get in touch about Sunrise Select, as described in the <Link to="/privacy" className="font-bold text-peacock-600 underline">privacy notice</Link>. (DPDP consent)</Consent></div>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <button className="inline-flex h-14 items-center gap-2 rounded-full bg-peacock px-8 font-bold text-white transition hover:bg-peacock-600">Request membership <ArrowRight size={18} weight="bold" aria-hidden /></button>
        <p className="text-[0.875rem] text-muted">Or call <a href={`tel:${GROUP_TEL}`} className="font-bold text-ink underline">{GROUP_PHONE}</a></p>
      </div>
    </form>
  )
}

export function LuxurySelect() {
  useDocTitle('Sunrise Select')
  return (
    <LuxuryFrame>
      <section aria-labelledby="sel-h" className="bg-white">
        <div className={cn(wrap, 'grid items-center gap-14 pb-20 pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:pb-28 lg:pt-24')}>
          <div>
            <Reveal><Label>Healthcare initiative</Label></Reveal>
            <Reveal delay={0.08}>
              <h1 id="sel-h" className="mt-8 text-[clamp(2.6rem,5.4vw,4.6rem)] font-bold leading-[1.05] tracking-[-0.035em] text-peacock">Sunrise Select</h1>
              <p className="mt-6 max-w-[34ch] text-[clamp(1.2rem,1.8vw,1.5rem)] font-bold leading-snug text-ink">An exclusive healthcare membership for individuals and families.</p>
              <P className="mt-6">Sunrise Select is an exclusive healthcare membership initiative designed to make selected healthcare services and benefits more accessible to individuals and families.</P>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
                <a href="#join" className="inline-flex h-14 items-center gap-2 rounded-full bg-peacock px-8 font-bold text-white transition hover:bg-peacock-600">Join Sunrise Select <ArrowRight size={18} weight="bold" aria-hidden /></a>
                <TextLink to="/about/initiatives">All initiatives</TextLink>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.12} y={32}><MembershipCard /></Reveal>
        </div>
      </section>

      <section aria-labelledby="sel-about" className={cn(section, 'bg-mist')}>
        <div className={cn(wrap, 'grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24')}>
          <Reveal><Label n="01">About the membership</Label><h2 id="sel-about" className="mt-8 max-w-[14ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">Healthcare that is easier to reach.</h2></Reveal>
          <Reveal delay={0.08} className="space-y-6">
            <P>Through membership benefits, we aim to encourage greater engagement with healthcare and make access to eligible services more convenient.</P>
            <P>Sunrise Select is part of our wider commitment to healthcare that extends beyond hospital walls, alongside Sunrise Haven, corporate wellness and preventive healthcare.</P>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="sel-ben" className={cn(section, 'bg-white')}>
        <div className={wrap}>
          <Reveal><Label n="02">Membership details</Label><h2 id="sel-ben" className="mt-8 max-w-[18ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">Benefits, eligibility and fees</h2></Reveal>
          <ul className="mt-14 grid gap-px bg-ink/15 md:grid-cols-3">
            {['Membership benefits', 'Who can join', 'Plans and fees'].map((t, i) => (
              <li key={t} className="bg-white">
                <Reveal delay={i * 0.08} className="h-full border-t-2 border-chrome pt-8 md:pr-8">
                  <span aria-hidden className="text-[0.75rem] font-bold tabular-nums text-chrome">0{i + 1}</span>
                  <h3 className="mt-3 text-[1.3rem] font-bold text-ink">{t}</h3>
                  <p className="mt-4 text-[1rem] leading-[1.75] text-muted">To be confirmed by Sunrise.</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <PrototypeNote>Placeholder. The client content does not yet state the benefits, eligibility or fees, so none are shown. Promotional offers and discount claims should not be published here without NMC advertising review.</PrototypeNote>
        </div>
      </section>

      <section aria-labelledby="sel-how" className={cn(section, 'bg-mist')}>
        <div className={wrap}>
          <Reveal><Label n="03">How to join</Label><h2 id="sel-how" className="mt-8 max-w-[18ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">Three simple steps.</h2></Reveal>
          <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
            {[['Register your interest', 'Fill in the short form below, or call us.'], ['Speak to our team', 'A Sunrise Select coordinator explains membership and answers questions.'], ['Confirm membership', 'Complete enrolment and receive your membership details.']].map(([t, d], i) => (
              <li key={t}><Reveal delay={i * 0.08}><span className="text-[2.6rem] font-bold leading-none tracking-[-0.03em] text-chrome">{i + 1}</span><h3 className="mt-4 text-[1.25rem] font-bold text-ink">{t}</h3><p className="mt-2 max-w-[34ch] text-[1rem] leading-[1.75] text-muted">{d}</p></Reveal></li>
            ))}
          </ol>
        </div>
      </section>

      <section id="join" aria-labelledby="sel-join" className={cn(section, 'scroll-mt-24 bg-white')}>
        <div className={cn(wrap, 'grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24')}>
          <Reveal><Label n="04">Join</Label><h2 id="sel-join" className="mt-8 max-w-[12ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">Request membership</h2><P className="mt-6">Leave your details and our team will get in touch. There is no obligation to join.</P></Reveal>
          <Reveal delay={0.08}><JoinForm /></Reveal>
        </div>
      </section>
    </LuxuryFrame>
  )
}

/* ───────────────────────── Feedback & Grievance ───────────────────────── */

const kinds = [
  { id: 'Feedback', d: 'Share a compliment or a suggestion.' },
  { id: 'Complaint', d: 'Tell us what went wrong. This opens a grievance.' },
  { id: 'Query', d: 'Ask about a bill, a report or a service.' },
] as const
const topics = ['Doctor or clinical care', 'Nursing and patient care', 'Billing and insurance', 'Admission or discharge', 'Appointments', 'Facilities and cleanliness', 'Emergency services', 'Other']
const hospitalUnits = hospitals.map((h) => ({ id: h.id, town: h.town }))
const ref = () => `GR-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`

function FeedbackForm() {
  const uid = useId().replace(/:/g, '')
  const empty = { kind: 'Feedback', unit: '', topic: '', name: '', phone: '', email: '', visit: '', message: '' }
  const [v, setV] = useState(empty)
  const [consent, setConsent] = useState(false)
  const [err, setErr] = useState<Record<string, string>>({})
  const [sent, setSent] = useState<{ ref: string; unit: string; id: string; kind: string } | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }))
  const unit = hospitalUnits.find((u) => u.id === v.unit)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (!v.unit) er.unit = 'Choose the hospital this is about, so it reaches the right team.'
    if (!v.topic) er.topic = 'Choose what this is about.'
    if (v.name.trim().length < 2) er.name = 'Please enter your name.'
    if (!validPhone(v.phone)) er.phone = 'Enter a 10-digit mobile number, for example 98470 12345.'
    if (v.email && !validEmail(v.email)) er.email = 'This email address looks incomplete.'
    if (v.message.trim().length < 10) er.message = 'Please tell us a little more (at least a sentence).'
    if (!consent) er.consent = 'Please tick the box so we can look into this and reply to you.'
    setErr(er)
    if (Object.keys(er).length) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      return
    }
    setSent({ ref: ref(), unit: unit!.town, id: unit!.id, kind: v.kind })
  }

  if (sent) return (
    <Confirmation title={sent.kind === 'Complaint' ? 'Your grievance has been logged.' : 'Thank you. We have received your message.'} onReset={() => { setSent(null); setV(empty); setConsent(false) }}>
      <dl className="mt-8 grid gap-6 border-y border-line py-6 sm:grid-cols-2">
        <div><dt className="text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">Reference number</dt><dd className="mt-1 text-[1.3rem] font-bold tabular-nums text-ink">{sent.ref}</dd></div>
        <div><dt className="text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">Routed to</dt><dd className="mt-1 text-[1.1rem] font-bold text-ink">Operations team, Sunrise Hospital {sent.unit}</dd><dd className="text-[0.8125rem] text-muted">Unit ID: {sent.id}</dd></div>
      </dl>
      <p className="mt-6 max-w-[56ch] text-[1rem] leading-relaxed text-muted">Please keep your reference number. The patient relations team will review this and reply on <strong className="text-ink">{v.phone}</strong>.</p>
      <PrototypeNote>Prototype: nothing has been sent. In production the entry is created against the hospital’s unit ID and assigned to that unit’s Operations team. The reply time is not yet stated by Sunrise.</PrototypeNote>
    </Confirmation>
  )

  return (
    <form ref={form} onSubmit={submit} noValidate aria-label="Feedback and grievance form" className="border border-line p-6 md:p-10">
      <fieldset>
        <legend className="mb-3 text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">What would you like to do?</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {kinds.map((k) => (
            <label key={k.id} className="flex min-h-[5.5rem] cursor-pointer flex-col justify-center border border-line p-4 has-[:checked]:border-ink has-[:checked]:bg-mist has-[:focus-visible]:outline has-[:focus-visible]:outline-[0.1875rem] has-[:focus-visible]:outline-peacock">
              <span className="flex items-center gap-3 font-bold text-ink"><input type="radio" name={`${uid}k`} checked={v.kind === k.id} onChange={() => setV((p) => ({ ...p, kind: k.id }))} className="h-4 w-4 accent-[#006B80]" />{k.id}</span>
              <span className="mt-1 pl-7 text-[0.8438rem] leading-snug text-muted">{k.d}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Field label="Hospital" htmlFor={`${uid}u`} error={err.unit} hint={unit ? `Goes to the Operations team at Sunrise ${unit.town} (unit ID: ${unit.id}).` : 'Your message goes to that hospital’s Operations team.'}>
          <select id={`${uid}u`} value={v.unit} onChange={set('unit')} aria-invalid={!!err.unit} aria-describedby={describe(`${uid}u`, err.unit, 'x')} className={input}>
            <option value="">Select a hospital</option>
            {hospitalUnits.map((u) => <option key={u.id} value={u.id}>{u.town}</option>)}
          </select>
        </Field>
        <Field label="About" htmlFor={`${uid}t`} error={err.topic}>
          <select id={`${uid}t`} value={v.topic} onChange={set('topic')} aria-invalid={!!err.topic} aria-describedby={describe(`${uid}t`, err.topic)} className={input}>
            <option value="">Select a topic</option>
            {topics.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Your name" htmlFor={`${uid}n`} error={err.name}>
          <input id={`${uid}n`} value={v.name} onChange={set('name')} autoComplete="name" aria-invalid={!!err.name} aria-describedby={describe(`${uid}n`, err.name)} className={input} />
        </Field>
        <Field label="Mobile number" htmlFor={`${uid}p`} error={err.phone}>
          <input id={`${uid}p`} value={v.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" aria-invalid={!!err.phone} aria-describedby={describe(`${uid}p`, err.phone)} className={input} />
        </Field>
        <Field label="Email" htmlFor={`${uid}e`} error={err.email} optional>
          <input id={`${uid}e`} type="email" value={v.email} onChange={set('email')} autoComplete="email" aria-invalid={!!err.email} aria-describedby={describe(`${uid}e`, err.email)} className={input} />
        </Field>
        <Field label="Patient ID or visit date" htmlFor={`${uid}d`} optional hint="Helps the team find your record faster.">
          <input id={`${uid}d`} value={v.visit} onChange={set('visit')} className={input} />
        </Field>
      </div>
      <div className="mt-6">
        <Field label="Your message" htmlFor={`${uid}m`} error={err.message} hint="Please do not include medical report details here.">
          <textarea id={`${uid}m`} value={v.message} onChange={set('message')} rows={6} maxLength={2000} aria-invalid={!!err.message} aria-describedby={describe(`${uid}m`, err.message, 'x')} className={cn(input, 'h-auto min-h-[9.375rem] py-3 leading-relaxed')} />
        </Field>
      </div>
      <div className="mt-8"><Consent id={`${uid}c`} checked={consent} onChange={setConsent} error={err.consent}>I agree that Sunrise may use my name and contact details to look into this and reply to me, as described in the <Link to="/privacy" className="font-bold text-peacock-600 underline">privacy notice</Link>. (DPDP consent)</Consent></div>
      <div className="mt-8"><button className="inline-flex h-14 items-center gap-2 rounded-full bg-peacock px-8 font-bold text-white transition hover:bg-peacock-600">{v.kind === 'Complaint' ? 'Submit grievance' : v.kind === 'Query' ? 'Send query' : 'Send feedback'} <ArrowRight size={18} weight="bold" aria-hidden /></button></div>
    </form>
  )
}

export function LuxuryFeedback() {
  useDocTitle('Feedback & grievance')
  return (
    <LuxuryFrame>
      <section aria-labelledby="fb-h" className="bg-white">
        <div className={cn(wrap, 'pb-14 pt-16 md:pt-24')}>
          <Reveal><Label>Patient relations</Label></Reveal>
          <Reveal delay={0.08}>
            <h1 id="fb-h" className="mt-8 max-w-[18ch] text-[clamp(2.4rem,5vw,4.2rem)] font-bold leading-[1.08] tracking-[-0.035em] text-peacock">Feedback and grievance redressal</h1>
            <P className="mt-6">Tell us what went well and what did not. We respond to every grievance. Your message goes to the Operations team of the hospital you choose.</P>
          </Reveal>
          <Reveal delay={0.12}>
            <a href={`tel:${GROUP_TEL}`} className="mt-10 flex max-w-[40rem] items-center gap-4 border border-alert/30 p-5 text-ink hover:bg-mist">
              <Siren size={26} aria-hidden className="shrink-0 text-alert" />
              <span><strong className="block">Is this an emergency?</strong><span className="text-[0.9375rem] text-muted">Do not use this form. Call {GROUP_PHONE}, open 24×7.</span></span>
              <Phone size={20} weight="bold" aria-hidden className="ml-auto shrink-0" />
            </a>
          </Reveal>
        </div>
      </section>

      <section aria-label="Submit feedback or a grievance" className="bg-white pb-24 md:pb-32">
        <div className={cn(wrap, 'grid gap-12 lg:grid-cols-[1.5fr_0.7fr] lg:gap-16')}>
          <Reveal><FeedbackForm /></Reveal>
          <Reveal delay={0.08}>
            <aside className="lg:sticky lg:top-32">
              <h2 className="text-[0.75rem] font-bold uppercase tracking-[.2em] text-chrome">What happens next</h2>
              <ol className="mt-6 space-y-7">
                {[['Submit', 'Share your feedback or grievance and receive a reference number.'], ['Review', 'The patient relations team and the hospital’s Operations team review it.'], ['Reply', 'We reply to you. The response time will be stated here once Sunrise confirms it.']].map(([t, d], i) => (
                  <li key={t} className="flex gap-4"><span aria-hidden className="text-[1.6rem] font-bold leading-none text-chrome">{i + 1}</span><div><h3 className="font-bold text-ink">{t}</h3><p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{d}</p></div></li>
                ))}
              </ol>
              <p className="mt-10 text-[0.875rem] leading-relaxed text-muted">Prefer to speak to someone? Call <a href={`tel:${GROUP_TEL}`} className="font-bold text-ink underline">{GROUP_PHONE}</a> or email <a href="mailto:enquiry@sunrisehospital.in" className="font-bold text-ink underline">enquiry@sunrisehospital.in</a>.</p>
            </aside>
          </Reveal>
        </div>
      </section>
    </LuxuryFrame>
  )
}
