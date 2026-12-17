import { ArrowRight, CalendarCheck, Phone, Siren, WhatsappLogo } from '@phosphor-icons/react'
import { useId, useMemo, useRef, useState } from 'react'
import { Link, getQuery } from '../router'
import { Reveal } from '../components/ui/reveal'
import { useDocTitle } from '../components/chrome'
import { Confirmation, Consent, Field, PrototypeNote, describe, input, validEmail, validPhone } from '../components/form'
import { Label, LuxuryFrame, P, Select, TextLink, wrap } from '../components/luxury'
import { allDoctors, departments, doctorBySlug, GROUP_PHONE, GROUP_TEL, GROUP_WA, img } from '../content'
import { hospitals } from '../data'
import { cn } from '../lib/cn'

/**
 * Book an appointment (client brief: an always-present Appointment CTA and Find a doctor flow).
 * This is an appointment REQUEST: there is no live slot data yet, so the visitor gives a preferred date and time of day
 * and the hospital confirms by phone. It validates and shows a confirmation, but sends nothing until it is connected to
 * the hospital booking system or CRM. DPDP: explicit consent is required.
 */

const times = ['Morning', 'Afternoon', 'Evening', 'Any time']
const visitTypes = ['First visit', 'Follow-up visit']
const ref = () => `AP-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`
const isoDay = (d: Date) => d.toLocaleDateString('en-CA')
const prettyDate = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

type V = { hospital: string; dept: string; doctor: string; visit: string; date: string; time: string; name: string; phone: string; email: string; note: string }

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-8 first:border-0 first:pt-0">
      <legend className="mb-6 flex items-center gap-4 text-[1.25rem] font-bold tracking-[-0.01em] text-ink"><span aria-hidden className="text-[0.75rem] tabular-nums tracking-[.2em] text-chrome">{n}</span>{title}</legend>
      {children}
    </fieldset>
  )
}

function BookingForm() {
  const uid = useId().replace(/:/g, '')
  const q = getQuery()
  const pre = q.doctor ? doctorBySlug(q.doctor) : undefined
  const blank: V = { hospital: pre ? pre.hospital : hospitals.find((h) => h.town === q.hospital)?.town ?? '', dept: pre?.dept ?? '', doctor: pre?.slug ?? '', visit: 'First visit', date: '', time: 'Any time', name: '', phone: '', email: '', note: '' }
  const [v, setV] = useState<V>(blank)
  const [consent, setConsent] = useState(false)
  const [err, setErr] = useState<Record<string, string>>({})
  const [done, setDone] = useState<{ ref: string; v: V } | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const set = (k: keyof V) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }))

  const today = new Date(), min = isoDay(today), max = isoDay(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 90))
  const hasDoctors = (town: string) => allDoctors.some((d) => d.hospital === town)
  const doctors = useMemo(() => allDoctors.filter((d) => d.hospital === v.hospital && (!v.dept || d.dept === v.dept)).sort((a, b) => a.name.localeCompare(b.name)), [v.hospital, v.dept])
  const chosen = v.doctor ? doctorBySlug(v.doctor) : undefined

  function pickDept(dept: string) { setV((p) => ({ ...p, dept, doctor: p.doctor && doctorBySlug(p.doctor)?.dept !== dept ? '' : p.doctor })) }
  function pickHospital(h: string) { setV((p) => ({ ...p, hospital: h, doctor: h && hasDoctors(h) ? p.doctor : '' })) }
  function pickDoctor(slug: string) { const d = doctorBySlug(slug); setV((p) => ({ ...p, doctor: slug, dept: d ? d.dept : p.dept })) }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (!v.hospital) er.hospital = 'Please choose a hospital.'
    if (!v.dept && !v.doctor) er.dept = 'Please choose a speciality, or a doctor.'
    if (!v.date) er.date = 'Please choose the day you would like to come.'
    else if (v.date < min) er.date = 'Please choose today or a later date.'
    else if (v.date > max) er.date = 'Please choose a date within the next 90 days.'
    if (v.name.trim().length < 2) er.name = 'Please enter the patient’s full name.'
    if (!validPhone(v.phone)) er.phone = 'Enter a 10-digit mobile number, for example 98470 12345.'
    if (v.email && !validEmail(v.email)) er.email = 'This email address looks incomplete.'
    if (!consent) er.consent = 'Please tick the box so the hospital can contact you to confirm.'
    setErr(er)
    if (Object.keys(er).length) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      return
    }
    setDone({ ref: ref(), v })
  }

  if (done) {
    const x = done.v, d = x.doctor ? doctorBySlug(x.doctor) : undefined
    const rows: [string, string][] = [
      ['Hospital', `Sunrise ${x.hospital}`],
      ['Doctor', d ? d.name : 'First available doctor'],
      ['Speciality', departments.find((s) => s.slug === (d?.dept ?? x.dept))?.name ?? ''],
      ['Preferred day', `${prettyDate(x.date)}, ${x.time.toLowerCase()}`],
      ['Visit', x.visit],
    ]
    return (
      <Confirmation title="Thank you. Your request is received." resetLabel="Make another request" onReset={() => { setDone(null); setV(blank); setConsent(false); setErr({}) }}>
        <p className="mt-4 max-w-[52ch] text-[1rem] leading-relaxed text-muted">Sunrise {x.hospital} will call <strong className="text-ink">{x.phone}</strong> to confirm your appointment time. Your reference number is <strong className="text-ink">{done.ref}</strong>.</p>
        <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
          {rows.map(([k, val]) => <div key={k} className="bg-white p-5"><dt className="text-[0.6875rem] font-bold uppercase tracking-[.14em] text-muted">{k}</dt><dd className="mt-1 font-bold text-ink">{val}</dd></div>)}
        </dl>
        <PrototypeNote>Prototype: this form validates but sends nothing yet. It will connect to the hospital booking system or CRM, which will also provide live slots and the confirmation message.</PrototypeNote>
      </Confirmation>
    )
  }

  return (
    <form ref={form} onSubmit={submit} noValidate aria-label="Book an appointment" className="space-y-10 border border-line bg-white p-6 md:p-10">
      <Step n="01" title="Where and with whom">
        <div className="grid gap-6 md:grid-cols-2">
          <Select id={`${uid}h`} label="Hospital" value={v.hospital} onChange={pickHospital} error={err.hospital} options={hospitals.map((h) => ({ value: h.town, label: `${h.town}, ${h.district.split(',').pop()!.trim()}` }))} any="Choose a hospital" />
          <Select id={`${uid}d`} label="Speciality" value={v.dept} onChange={pickDept} error={err.dept} options={departments.map((d) => ({ value: d.slug, label: d.name }))} any="Choose a speciality" />
        </div>
        <div className="mt-6">
          <Select id={`${uid}dr`} label="Doctor (optional)" value={v.doctor} onChange={pickDoctor} options={doctors.map((d) => ({ value: d.slug, label: d.name }))}
            disabled={!v.hospital || !hasDoctors(v.hospital) || doctors.length === 0} any="First available doctor"
            hint={!v.hospital ? 'Choose a hospital first.' : !hasDoctors(v.hospital) ? `Doctor profiles for Sunrise ${v.hospital} are being added. We will match you with a doctor in the speciality you choose.` : doctors.length === 0 ? 'No profile in this speciality yet. We will match you with the right doctor.' : `${doctors.length} ${doctors.length === 1 ? 'doctor' : 'doctors'} available to choose from, or leave this and we will match you.`} />
        </div>
        {chosen && (
          <div className="mt-5 flex items-center gap-4 border border-line bg-mist p-4">
            <img src={img(chosen.photo!)} alt="" className="h-16 w-14 shrink-0 object-cover object-top" />
            <div className="min-w-0"><p className="font-bold text-ink">{chosen.name}</p><p className="text-[0.875rem] text-muted">{chosen.area}</p></div>
            <Link to={`/doctors/${chosen.slug}`} className="ml-auto shrink-0 text-[0.875rem] font-bold text-peacock-600 hover:underline">Profile</Link>
          </div>
        )}
        <p className="mt-5 text-[0.9375rem] text-muted">Not sure which speciality? <TextLink to="/symptom-checker">Find the right specialist from your symptoms</TextLink></p>
      </Step>

      <Step n="02" title="When would you like to come?">
        <div className="grid gap-6 md:grid-cols-2">
          <Field label="Preferred day" htmlFor={`${uid}dt`} error={err.date} hint="The hospital will confirm the exact time with you.">
            <input id={`${uid}dt`} type="date" min={min} max={max} value={v.date} onChange={set('date')} aria-invalid={!!err.date} aria-describedby={describe(`${uid}dt`, err.date, 'x')} className={input} />
          </Field>
          <fieldset>
            <legend className="mb-2 text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">Time of day</legend>
            <div className="flex flex-wrap gap-3">
              {times.map((t) => (
                <label key={t} className="flex min-h-12 cursor-pointer items-center gap-2.5 border border-line px-4 text-[0.9375rem] font-bold text-ink has-[:checked]:border-ink has-[:checked]:bg-mist has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-peacock-600">
                  <input type="radio" name={`${uid}t`} checked={v.time === t} onChange={() => setV((p) => ({ ...p, time: t }))} className="h-4 w-4 accent-[#006B80]" /> {t}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <fieldset className="mt-6">
          <legend className="mb-2 text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">Type of visit</legend>
          <div className="flex flex-wrap gap-3">
            {visitTypes.map((t) => (
              <label key={t} className="flex min-h-12 cursor-pointer items-center gap-2.5 border border-line px-4 text-[0.9375rem] font-bold text-ink has-[:checked]:border-ink has-[:checked]:bg-mist has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-peacock-600">
                <input type="radio" name={`${uid}v`} checked={v.visit === t} onChange={() => setV((p) => ({ ...p, visit: t }))} className="h-4 w-4 accent-[#006B80]" /> {t}
              </label>
            ))}
          </div>
        </fieldset>
      </Step>

      <Step n="03" title="Patient details">
        <div className="grid gap-6 md:grid-cols-2">
          <Field label="Patient’s full name" htmlFor={`${uid}n`} error={err.name}>
            <input id={`${uid}n`} value={v.name} onChange={set('name')} autoComplete="name" aria-invalid={!!err.name} aria-describedby={describe(`${uid}n`, err.name)} className={input} />
          </Field>
          <Field label="Mobile number" htmlFor={`${uid}p`} error={err.phone} hint="The hospital will call this number to confirm.">
            <input id={`${uid}p`} value={v.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" aria-invalid={!!err.phone} aria-describedby={describe(`${uid}p`, err.phone, 'x')} className={input} />
          </Field>
          <Field label="Email" htmlFor={`${uid}e`} error={err.email} optional>
            <input id={`${uid}e`} type="email" value={v.email} onChange={set('email')} autoComplete="email" aria-invalid={!!err.email} aria-describedby={describe(`${uid}e`, err.email)} className={input} />
          </Field>
        </div>
        <div className="mt-6">
          <Field label="Reason for visit" htmlFor={`${uid}r`} optional hint="A few words are enough. Please do not share detailed medical history here.">
            <textarea id={`${uid}r`} rows={3} value={v.note} onChange={set('note')} aria-describedby={`${uid}r-hint`} className={cn(input, 'h-auto py-3')} />
          </Field>
        </div>
      </Step>

      <div>
        <Consent id={`${uid}c`} checked={consent} onChange={setConsent} error={err.consent}>I agree that Sunrise may use my name and contact details to confirm this appointment and contact me about it, as described in the <Link to="/privacy" className="font-bold text-ink underline">privacy policy</Link>.</Consent>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <button className="inline-flex h-14 items-center gap-2 rounded-full bg-peacock px-8 font-bold text-white transition hover:bg-peacock-600">Request appointment <ArrowRight size={18} weight="bold" aria-hidden /></button>
        <p className="text-[0.875rem] text-muted">Or call <a href={`tel:${GROUP_TEL}`} className="font-bold text-ink underline">{GROUP_PHONE}</a></p>
      </div>
    </form>
  )
}

export function LuxuryBook() {
  useDocTitle('Book an appointment')
  return (
    <LuxuryFrame>
      <section aria-labelledby="bk-h" className="bg-white">
        <div className={cn(wrap, 'pb-12 pt-14 lg:pb-16 lg:pt-20')}>
          <Reveal><Label>Appointments</Label></Reveal>
          <Reveal delay={0.08}>
            <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
              <h1 id="bk-h" className="max-w-[14ch] text-[clamp(2.4rem,5vw,4.4rem)] font-bold leading-[1.06] tracking-[-0.035em] text-peacock">Book an appointment.</h1>
              <P>Tell us where, with whom and when. A Sunrise coordinator will call to confirm your time, usually within working hours.</P>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-label="Appointment request" className="border-t border-line bg-mist pb-24 pt-10 md:pb-36 md:pt-14">
        <div className={cn(wrap, 'grid items-start gap-10 lg:grid-cols-[1fr_22rem] lg:gap-14')}>
          <div className="min-w-0">
            <div className="mb-6 flex items-start gap-4 border border-alert/30 bg-white p-5">
              <Siren size={22} weight="bold" aria-hidden className="mt-0.5 shrink-0 text-alert" />
              <div>
                <p className="font-bold text-ink">Is this an emergency?</p>
                <p className="mt-1 text-[0.9375rem] text-muted">Do not use this form. Call <a href={`tel:${GROUP_TEL}`} className="font-bold text-alert underline">{GROUP_PHONE}</a> now. Emergency care is open 24×7.</p>
              </div>
            </div>
            <BookingForm />
          </div>
          <aside aria-label="Help" className="space-y-6 lg:sticky lg:top-28">
            <div className="border border-line bg-white p-6">
              <CalendarCheck size={28} aria-hidden className="text-peacock-600" />
              <h2 className="mt-4 text-[1.125rem] font-bold text-ink">What happens next</h2>
              <ol className="mt-4 space-y-4 text-[0.9375rem] leading-relaxed text-muted">
                {['You send your request.', 'The hospital calls you to confirm a time that suits you.', 'You get a confirmation. Bring any earlier reports on the day.'].map((t, i) => (
                  <li key={t} className="flex gap-3"><span aria-hidden className="mt-0.5 text-[0.75rem] font-bold tabular-nums text-chrome">0{i + 1}</span>{t}</li>
                ))}
              </ol>
            </div>
            <div className="border border-line bg-white p-6">
              <h2 className="text-[1.125rem] font-bold text-ink">Prefer to talk?</h2>
              <a href={`tel:${GROUP_TEL}`} className="mt-4 flex min-h-12 items-center gap-3 font-bold text-ink hover:text-peacock-600"><Phone size={20} weight="bold" aria-hidden /> {GROUP_PHONE}</a>
              <a href={GROUP_WA} className="flex min-h-12 items-center gap-3 font-bold text-ink hover:text-peacock-600"><WhatsappLogo size={20} weight="bold" aria-hidden /> Chat on WhatsApp</a>
            </div>
          </aside>
        </div>
      </section>
    </LuxuryFrame>
  )
}
