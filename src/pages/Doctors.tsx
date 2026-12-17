import { CalendarPlus, CaretDown, MagnifyingGlass, Phone, SlidersHorizontal, X } from '@phosphor-icons/react'
import { useMemo, useState } from 'react'
import { Link, getQuery } from '../router'
import { Reveal } from '../components/ui/reveal'
import { useDocTitle } from '../components/chrome'
import { Label, LuxuryFrame, P, Select, TextLink, section, wrap } from '../components/luxury'
import { allDoctors, departments, doctorBySlug, GROUP_PHONE, GROUP_TEL, img, treatments, type BranchDoctor } from '../content'
import { hospitals } from '../data'
import { cn } from '../lib/cn'

/**
 * Find a Doctor (client brief point 2): a searchable doctor database with filters for name, speciality, subspeciality,
 * hospital or location, treatment or procedure, language spoken and consultation availability.
 * Data: the 63 profiles copied from the current Sunrise site (all Kochi). Availability needs the hospital booking system,
 * so that filter is disabled until it is connected. Nothing is invented here.
 */

const split = (s: string) => s.split(/,|&|\band\b|\//).map((x) => x.trim()).filter(Boolean)
const deptName = (d: BranchDoctor) => departments.find((x) => x.slug === d.dept)?.name ?? ''
const pinnedFirst = ['dr-hafeez-rahman-padiyath', 'dr-sonia-farhan-p-h']
const uniq = (a: string[]) => [...new Set(a)].sort((x, y) => x.localeCompare(y))
const PAGE = 12

const empty = { q: '', dept: '', sub: '', hospital: '', treatment: '', lang: '' }
type F = typeof empty

function DoctorCard({ d }: { d: BranchDoctor }) {
  return (
    <article className="flex h-full flex-col border border-line bg-white transition hover:border-ink/40">
      <Link to={`/doctors/${d.slug}`} className="group block">
        <img src={img(d.photo!)} alt="" loading="lazy" className="aspect-[4/3] w-full bg-mist object-cover object-top" />
        <div className="p-5 md:p-6">
          <h3 className="text-[1.1875rem] font-bold leading-snug tracking-[-0.01em] text-ink group-hover:text-peacock-600">{d.name}</h3>
          <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{d.area}</p>
          <p className="mt-3 text-[0.8125rem] leading-relaxed text-muted">{d.quals}</p>
        </div>
      </Link>
      <dl className="mt-auto grid grid-cols-2 gap-x-4 gap-y-1 border-t border-line px-5 py-4 text-[0.8125rem] md:px-6">
        <div><dt className="font-bold uppercase tracking-[.12em] text-[0.6875rem] text-muted">Experience</dt><dd className="text-ink">{d.exp} years</dd></div>
        <div><dt className="font-bold uppercase tracking-[.12em] text-[0.6875rem] text-muted">Hospital</dt><dd className="text-ink">Sunrise {d.hospital}</dd></div>
        <div className="col-span-2 mt-1"><dt className="font-bold uppercase tracking-[.12em] text-[0.6875rem] text-muted">Languages</dt><dd className="text-ink">{d.langs}</dd></div>
      </dl>
      <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3 md:px-6">
        <span className="whitespace-nowrap"><TextLink to={`/doctors/${d.slug}`}>View profile</TextLink></span>
        <Link to={`/book?doctor=${d.slug}`} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-peacock px-4 text-[0.875rem] font-bold text-white transition hover:bg-peacock-600"><CalendarPlus size={16} weight="bold" aria-hidden /> Book</Link>
      </div>
    </article>
  )
}

export function LuxuryDoctors() {
  useDocTitle('Find a doctor')
  // Links can pre-fill filters (`#/doctors?dept=Cardiology`); values that match no known speciality or treatment are ignored.
  const [f, setF] = useState<F>(() => {
    const q = getQuery(), want = (v?: string) => (v ?? '').toLowerCase()
    const dept = departments.find((x) => want(x.name) === want(q.dept) || x.slug === q.dept)?.name
    const treatment = treatments.find((t) => t.slug === q.treatment)?.slug
    return { ...empty, q: q.q ?? '', dept: dept ?? '', treatment: treatment ?? '' }
  })
  const [sort, setSort] = useState<'name' | 'exp'>('name')
  const [limit, setLimit] = useState(PAGE)
  const [open, setOpen] = useState(false)
  const set = (k: keyof F) => (v: string) => { setF((p) => ({ ...p, [k]: v })); setLimit(PAGE) }

  // Every group speciality and treatment is listed, even when no doctor profile is on file yet, so menu links never lead nowhere.
  const opts = useMemo(() => ({
    dept: uniq(departments.map((d) => d.name)),
    sub: uniq(allDoctors.map((d) => d.area)),
    treatment: treatments.map((t) => ({ value: t.slug, label: t.name })).sort((a, b) => a.label.localeCompare(b.label)),
    lang: uniq(allDoctors.flatMap((d) => split(d.langs))),
  }), [])
  // Hospital options carry the number of profiles on file, so a visitor is never sent to an empty list without warning.
  const hospOpts = hospitals.map((h) => ({ value: h.town, label: `${h.town} (${allDoctors.filter((d) => d.hospital === h.town).length})` }))

  const results = useMemo(() => {
    const term = f.q.trim().toLowerCase()
    const list = allDoctors.filter((d) =>
      (!term || `${d.name} ${d.area}`.toLowerCase().includes(term))
      && (!f.dept || deptName(d) === f.dept)
      && (!f.sub || d.area === f.sub)
      && (!f.hospital || d.hospital === f.hospital)
      && (!f.treatment || d.treatments.includes(f.treatment))
      && (!f.lang || split(d.langs).includes(f.lang)))
    // Leadership first (the Managing Director, then the Chief Gynaecologist's team), then the chosen order.
    const rank = (d: { slug: string }) => { const i = pinnedFirst.indexOf(d.slug); return i < 0 ? pinnedFirst.length : i }
    return [...list].sort((a, b) => rank(a) - rank(b) || (sort === 'exp' ? b.exp - a.exp || a.name.localeCompare(b.name) : a.name.localeCompare(b.name)))
  }, [f, sort])

  const activeCount = Object.values(f).filter(Boolean).length
  const clear = () => { setF(empty); setLimit(PAGE) }
  const shown = results.slice(0, limit)
  const otherHospital = f.hospital && results.length === 0 && !allDoctors.some((d) => d.hospital === f.hospital)
  const pendingGroup = results.length === 0 && ((!!f.dept && !allDoctors.some((d) => deptName(d) === f.dept)) || (!!f.treatment && !allDoctors.some((d) => d.treatments.includes(f.treatment))))

  const filters = (
    <div className="space-y-5 md:grid md:grid-cols-2 md:gap-x-5 md:space-y-0 md:gap-y-5 lg:grid-cols-3">
      <Select id="fd-dept" label="Speciality" value={f.dept} onChange={set('dept')} options={opts.dept} />
      <Select id="fd-sub" label="Subspeciality" value={f.sub} onChange={set('sub')} options={opts.sub} />
      <Select id="fd-hosp" label="Hospital / location" value={f.hospital} onChange={set('hospital')} options={hospOpts} />
      <Select id="fd-tr" label="Treatment or procedure" value={f.treatment} onChange={set('treatment')} options={opts.treatment} />
      <Select id="fd-lang" label="Language spoken" value={f.lang} onChange={set('lang')} options={opts.lang} />
      <Select id="fd-av" label="Consultation availability" value="" onChange={() => {}} options={[]} disabled hint="Live slots appear once connected to the hospital booking system." />
    </div>
  )

  return (
    <LuxuryFrame>
      <section aria-labelledby="fd-h" className="bg-white">
        <div className={cn(wrap, 'pb-14 pt-14 lg:pb-20 lg:pt-20')}>
          <Reveal><Label>Our doctors</Label></Reveal>
          <Reveal delay={0.08}>
            <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
              <h1 id="fd-h" className="max-w-[16ch] text-[clamp(2.4rem,5vw,4.4rem)] font-bold leading-[1.06] tracking-[-0.035em] text-peacock">Find the right doctor.</h1>
              <P>Search {allDoctors.length} Sunrise specialists by name, speciality, treatment, language and hospital. Not sure who to see? <TextLink to="/symptom-checker">Start with your symptoms</TextLink></P>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-label="Doctor search" className="border-t border-line bg-mist pb-24 pt-10 md:pb-36 md:pt-14">
        <div className={cn(wrap, 'grid items-start gap-10')}>
          {/* Filters */}
          <form role="search" aria-label="Find a doctor" onSubmit={(e) => e.preventDefault()} className="border border-line bg-white p-5 md:p-6">
            <label htmlFor="fd-q" className="mb-2 block text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">Doctor’s name</label>
            <div className="flex items-center border border-line focus-within:border-peacock-600">
              <MagnifyingGlass size={20} aria-hidden className="ml-4 shrink-0 text-muted" />
              <input id="fd-q" value={f.q} onChange={(e) => set('q')(e.target.value)} placeholder="For example “Hafeez”" className="h-12 min-w-0 flex-1 bg-transparent px-3 text-[1rem] font-semibold text-ink outline-none placeholder:font-normal placeholder:text-muted/70" />
            </div>

            <button type="button" aria-expanded={open} aria-controls="fd-filters" onClick={() => setOpen((o) => !o)} className="mt-5 flex min-h-12 w-full items-center justify-between border-t border-line pt-4 text-[0.9375rem] font-bold text-ink md:hidden">
              <span className="inline-flex items-center gap-2"><SlidersHorizontal size={18} weight="bold" aria-hidden /> Filters{activeCount ? ` (${activeCount})` : ''}</span>
              <CaretDown size={16} weight="bold" aria-hidden className={cn('transition', open && 'rotate-180')} />
            </button>
            <div id="fd-filters" className={cn('mt-5 border-t border-line pt-5', open ? 'block' : 'hidden md:block')}>{filters}</div>

            {activeCount > 0 && <button type="button" onClick={clear} className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-bold text-peacock-600 hover:underline"><X size={16} weight="bold" aria-hidden /> Clear all filters</button>}
          </form>

          {/* Results */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <p aria-live="polite" className="text-[1.0625rem] font-bold text-ink">{results.length} {results.length === 1 ? 'doctor' : 'doctors'}{activeCount ? ' match your search' : ' across the network'}</p>
              <div className="flex items-center gap-3">
                <label htmlFor="fd-sort" className="text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">Sort by</label>
                <select id="fd-sort" value={sort} onChange={(e) => setSort(e.target.value as 'name' | 'exp')} className="h-11 rounded-none border border-line bg-white px-3 text-[0.9375rem] font-semibold text-ink focus:border-peacock-600">
                  <option value="name">Name (A to Z)</option>
                  <option value="exp">Most experience</option>
                </select>
              </div>
            </div>

            {results.length === 0 ? (
              <div className="mt-8 border border-line bg-white p-8 md:p-10">
                <p className="max-w-[48ch] text-[1.0625rem] leading-relaxed text-muted">
                  {otherHospital
                    ? `Doctor profiles for Sunrise ${f.hospital} are being added. For now, call us and we will help you find the right doctor there.`
                    : pendingGroup
                      ? 'Doctor profiles for this speciality or treatment are being added to the website. Call us and we will help you find the right doctor.'
                      : 'No doctor matches these filters. Try removing one, or call us and we will help.'}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <button type="button" onClick={clear} className="inline-flex h-12 items-center rounded-full bg-ink px-7 font-bold text-white hover:bg-ink-2">Clear all filters</button>
                  <a href={`tel:${GROUP_TEL}`} className="inline-flex min-h-12 items-center gap-2 font-bold text-ink hover:text-peacock-600"><Phone size={18} weight="bold" aria-hidden /> {GROUP_PHONE}</a>
                </div>
              </div>
            ) : (
              <>
                <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {shown.map((d) => <li key={d.slug}><DoctorCard d={d} /></li>)}
                </ul>
                <div className="mt-10 flex flex-col items-center gap-3">
                  <p className="text-[0.875rem] text-muted">Showing {shown.length} of {results.length}</p>
                  {shown.length < results.length && <button type="button" onClick={() => setLimit((n) => n + PAGE)} className="inline-flex h-14 items-center rounded-full border border-ink/25 px-9 font-bold text-ink transition hover:border-ink hover:bg-white">Show more doctors</button>}
                </div>
              </>
            )}
            <p className="mt-8 border-l-2 border-chrome pl-4 text-[0.8125rem] leading-relaxed text-muted">Profiles are copied from the current Sunrise website and all belong to Sunrise Kochi for now. Registration numbers are to be supplied, and gender-based filtering is left out until Sunrise confirms the data.</p>
          </div>
        </div>
      </section>
    </LuxuryFrame>
  )
}

/* ------------------------------ Profile ------------------------------ */

const awardGroups: [keyof BranchDoctor['awards'], string][] = [['core', 'Core achievements'], ['admin', 'Administrative roles'], ['acad', 'Academic contributions'], ['honours', 'Honours']]

export function LuxuryDoctorProfile({ slug }: { slug: string }) {
  const d = doctorBySlug(slug)
  useDocTitle(d ? d.name : 'Doctor not found')
  if (!d) {
    return (
      <LuxuryFrame>
        <section className={cn(wrap, 'py-32')} aria-labelledby="dp-nf">
          <Label>Our doctors</Label>
          <h1 id="dp-nf" className="mt-8 max-w-[18ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">We could not find that doctor.</h1>
          <div className="mt-8"><TextLink to="/doctors">Back to all doctors</TextLink></div>
        </section>
      </LuxuryFrame>
    )
  }
  const related = allDoctors.filter((x) => x.dept === d.dept && x.slug !== d.slug).slice(0, 3)
  const trNames = d.treatments.map((s) => treatments.find((t) => t.slug === s)).filter((t): t is NonNullable<typeof t> => !!t)
  const hasAwards = awardGroups.some(([k]) => d.awards[k]?.length)

  return (
    <LuxuryFrame>
      <nav aria-label="Breadcrumb" className={cn(wrap, 'pt-8 text-[0.875rem] text-muted')}>
        <Link to="/doctors" className="inline-flex min-h-11 items-center font-bold text-peacock-600 hover:underline">All doctors</Link>
        <span aria-hidden className="mx-2">/</span><span aria-current="page">{d.name}</span>
      </nav>

      <section aria-labelledby="dp-h" className="bg-white">
        <div className={cn(wrap, 'grid items-start gap-12 pb-20 pt-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:pb-28')}>
          <Reveal>
            <figure className="relative max-w-[26rem]">
              <div aria-hidden className="absolute -bottom-4 -right-4 hidden h-full w-full border border-chrome/50 md:block" />
              <img src={img(d.photo!)} alt={`Portrait of ${d.name}`} className="relative aspect-[4/5] w-full bg-mist object-cover object-top" />
            </figure>
          </Reveal>
          <Reveal delay={0.08}>
            <Label>{deptName(d) || 'Sunrise doctor'}</Label>
            <h1 id="dp-h" className="mt-8 text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-[1.08] tracking-[-0.035em] text-peacock">{d.name}</h1>
            <p className="mt-4 max-w-[40ch] text-[1.1875rem] font-bold leading-snug text-ink">{d.area}</p>
            <p className="mt-2 text-[1rem] text-muted">{d.quals}</p>
            <dl className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
              {[['Experience', `${d.exp} years`], ['Hospital', `Sunrise ${d.hospital}`], ['Languages', d.langs], ['Registration no.', 'To be supplied']].map(([k, v]) => (
                <div key={k} className="bg-white p-5"><dt className="text-[0.6875rem] font-bold uppercase tracking-[.14em] text-muted">{k}</dt><dd className="mt-1 text-[1rem] font-bold text-ink">{v}</dd></div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link to={`/book?doctor=${d.slug}`} className="inline-flex h-14 items-center gap-2 rounded-full bg-peacock px-8 font-bold text-white transition hover:bg-peacock-600"><CalendarPlus size={18} weight="bold" aria-hidden /> Book appointment</Link>
              <a href={`tel:${GROUP_TEL}`} className="inline-flex min-h-12 items-center gap-2 font-bold text-ink hover:text-peacock-600"><Phone size={18} weight="bold" aria-hidden /> {GROUP_PHONE}</a>
            </div>
          </Reveal>
        </div>
      </section>

      {(d.overview.length > 0 || d.bio) && (
        <section aria-labelledby="dp-about" className={cn(section, 'bg-mist')}>
          <div className={cn(wrap, 'grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24')}>
            <Reveal><Label n="01">About</Label><h2 id="dp-about" className="mt-8 max-w-[14ch] text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">About {d.name.replace(/^Dr\.?\s+/, 'Dr. ').split(' ').slice(0, 2).join(' ')}</h2></Reveal>
            <Reveal delay={0.08}>
              {(d.overview.length ? d.overview : [d.bio]).map((p, i) => <P key={i} className={i ? 'mt-5' : ''}>{p}</P>)}
              <p className="mt-8 border-l-2 border-chrome pl-4 text-[0.8125rem] leading-relaxed text-muted">Profile text is copied from the current Sunrise website. Figures and claims in it need NMC compliance review before publication.</p>
            </Reveal>
          </div>
        </section>
      )}

      {d.highlights.length > 0 && (
        <section aria-labelledby="dp-hi" className={cn(section, 'bg-white')}>
          <div className={cn(wrap, 'grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24')}>
            <Reveal><Label n="02">Highlights</Label><h2 id="dp-hi" className="mt-8 max-w-[14ch] text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">Surgical innovations and highlights</h2></Reveal>
            <Reveal delay={0.08}><ul>{d.highlights.map((h) => <li key={h} className="flex gap-4 border-t border-ink/15 py-4 text-[1rem] leading-[1.7] text-muted last:border-b"><span aria-hidden className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-chrome" />{h}</li>)}</ul></Reveal>
          </div>
        </section>
      )}

      {hasAwards && (
        <section aria-labelledby="dp-aw" className={cn(section, 'bg-mist')}>
          <div className={cn(wrap, 'grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24')}>
            <Reveal><Label n="03">Recognition</Label><h2 id="dp-aw" className="mt-8 max-w-[14ch] text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">Awards and recognitions</h2></Reveal>
            <Reveal delay={0.08} className="space-y-10">
              {awardGroups.map(([k, label]) => d.awards[k]?.length ? (
                <div key={k}><h3 className="text-[0.75rem] font-bold uppercase tracking-[.18em] text-peacock-600">{label}</h3>
                  <ul className="mt-3">{d.awards[k]!.map((a) => <li key={a} className="border-t border-ink/15 py-3 text-[1rem] leading-[1.65] text-ink last:border-b">{a}</li>)}</ul></div>
              ) : null)}
            </Reveal>
          </div>
        </section>
      )}

      {trNames.length > 0 && (
        <section aria-labelledby="dp-tr" className={cn(section, 'bg-white')}>
          <div className={wrap}>
            <Reveal><Label n={hasAwards ? '04' : '03'}>Treatments</Label><h2 id="dp-tr" className="mt-8 max-w-[20ch] text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">Conditions and procedures in {deptName(d)}</h2></Reveal>
            <ul className="mt-10 flex flex-wrap gap-3">{trNames.map((t) => <li key={t.slug}><Link to={`/treatments/${t.slug}`} className="inline-flex min-h-11 items-center border border-line px-5 text-[0.9375rem] font-bold text-ink transition hover:border-ink">{t.name}</Link></li>)}</ul>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="dp-rel" className={cn(section, 'bg-mist')}>
          <div className={wrap}>
            <Reveal><Label>Same speciality</Label><h2 id="dp-rel" className="mt-8 max-w-[20ch] text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-[1.12] tracking-[-0.03em] text-peacock">Other {deptName(d)} doctors</h2></Reveal>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{related.map((r) => <li key={r.slug}><DoctorCard d={r} /></li>)}</ul>
            <div className="mt-10"><TextLink to="/doctors">All Sunrise doctors</TextLink></div>
          </div>
        </section>
      )}
    </LuxuryFrame>
  )
}
