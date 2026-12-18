import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef, useState } from 'react'
import { hospitals, specialities } from '../data'
import { t } from '../i18n'
import { cn } from '../lib/cn'
import { Link } from '../router'
import { wrap } from './luxury'
import { NetworkScene } from './three/network-scene'

/** The portfolio part of Version 3: specialities ticker, statement, photo archive and hospital network. */

const about = (n: string) => `${import.meta.env.BASE_URL}images/about/${n}.jpg`
const display = 'font-bold uppercase leading-[1.02] tracking-[-0.03em]'

export function Specialities() {
  const [paused, setPaused] = useState(false)
  return (
    <section aria-label={t('Specialities')} className="relative overflow-hidden bg-sun py-4 text-ink">
      <ul className={cn('v3-ticker flex w-max', paused && '[animation-play-state:paused]')}>
        {[0, 1].map((copy) => specialities.map((s) => (
          <li key={`${copy}${s}`} aria-hidden={copy === 1} className="flex items-center whitespace-nowrap text-[1.25rem] font-bold uppercase">
            {t(s)}<span aria-hidden className="mx-7 h-2 w-2 rounded-full bg-ink" />
          </li>
        )))}
      </ul>
      <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused} className="absolute inset-y-0 right-0 bg-sun px-4 text-[0.75rem] font-bold uppercase tracking-[.14em] motion-reduce:hidden">
        {paused ? t('Play') : t('Pause')}
      </button>
    </section>
  )
}

const statement = 'Care beyond cure. From a 20-bed hospital in Kochi to a network of surgeons, teachers and hospitals across Kerala.'
const accent = new Set(['cure.', 'surgeons,', 'teachers', 'Kerala.'])

function Word({ children, progress, from, to, gold }: { children: string; progress: MotionValue<number>; from: number; to: number; gold: boolean }) {
  const opacity = useTransform(progress, [from, to], [0.16, 1])
  const reduce = useReducedMotion()
  return <motion.span style={{ opacity: reduce ? 1 : opacity }} className={cn('mr-[0.26em] inline-block', gold && 'font-normal italic text-sun')}>{children}</motion.span>
}

export function Statement() {
  const ref = useRef<HTMLHeadingElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] })
  const text = t(statement)
  const words = text.split(' ')
  return (
    <section className="bg-[#06333d] py-28 text-white md:py-44">
      <h2 ref={ref} aria-label={text} className={cn(wrap, 'text-center text-[clamp(2rem,5.6vw,5.2rem)] [html[lang=ml]_&]:!leading-[1.35]', display)}>
        {words.map((w, i) => <span key={i} aria-hidden><Word progress={scrollYProgress} from={i / words.length} to={(i + 1) / words.length} gold={accent.has(w)}>{w}</Word></span>)}
      </h2>
    </section>
  )
}

const photos = [
  { file: 'tl-legends', caption: 'LEGENDS international conference', col: 'md:col-span-5 md:col-start-1', shift: 40 },
  { file: 'tl-cathlab', caption: 'Inauguration of the new cath lab', col: 'md:col-span-4 md:col-start-8 md:mt-40', shift: 120 },
  { file: 'tl-pioneering', caption: 'Live surgery, shared with a conference hall', col: 'md:col-span-6 md:col-start-4', shift: 60 },
  { file: 'tl-amnipatch', caption: 'In theatre', col: 'md:col-span-4 md:col-start-1 md:mt-24', shift: 130 },
  { file: 'tl-award', caption: 'Recognition from peers', col: 'md:col-span-5 md:col-start-7', shift: 50 },
  { file: 'tl-hernia', caption: 'Honouring surgical work', col: 'md:col-span-5 md:col-start-2', shift: 90 },
]

function Shot({ file, caption, col, shift }: (typeof photos)[number]) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [shift, -shift])
  const reduce = useReducedMotion()
  return (
    <motion.figure ref={ref} style={{ y: reduce ? 0 : y }} className={col}>
      <div className="overflow-hidden">
        <img src={about(file)} alt={t(caption)} loading="lazy" className="h-auto w-full transition-transform duration-700 hover:scale-105 motion-reduce:transition-none" />
      </div>
      <figcaption className="mt-3 text-[0.75rem] font-bold uppercase tracking-[.16em] text-muted">{t(caption)}</figcaption>
    </motion.figure>
  )
}

export function Archive() {
  return (
    <section aria-labelledby="v3-archive-h" className="overflow-hidden bg-mist py-24 md:py-36">
      <div className={wrap}>
        <h2 id="v3-archive-h" className={cn('max-w-[11em] text-[clamp(2.4rem,6vw,5.4rem)] text-peacock-600 [html[lang=ml]_&]:!leading-[1.35]', display)}>{t('Work we are known for')}</h2>
        <div className="mt-16 grid items-start gap-12 md:grid-cols-12 md:gap-x-8 md:gap-y-20">
          {photos.map((p) => <Shot key={p.file} {...p} />)}
        </div>
      </div>
    </section>
  )
}

const pictures: Record<string, string> = { calicut: 'tl-calicut', erattupetta: 'tl-erattupetta', changaramkulam: 'tl-changaramkulam', kanhangad: 'tl-kanhangad' }

export function Network() {
  const [active, setActive] = useState('kochi')
  const h = hospitals.find((x) => x.id === active)!
  return (
    <section aria-labelledby="v3-net-h" className="bg-[#06333d] py-24 text-white md:py-32">
      <div className={wrap}>
        <h2 id="v3-net-h" className={cn('text-[clamp(2.4rem,6vw,5.4rem)] [html[lang=ml]_&]:!leading-[1.35]', display)}>{t('Six hospitals, one standard')}</h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-[18rem_1fr_20rem]">
          <ul>
            {hospitals.map((x) => (
              <li key={x.id} className="border-t border-white/20 last:border-b">
                <button type="button" onClick={() => setActive(x.id)} onPointerEnter={() => setActive(x.id)} aria-pressed={x.id === active} className={cn('flex min-h-14 w-full items-center justify-between text-left text-[1.25rem] font-bold uppercase', x.id === active ? 'text-sun' : 'text-white/70 hover:text-white')}>
                  {t(x.town)}<span aria-hidden className={cn('h-2.5 w-2.5 rounded-full', x.id === active ? 'bg-sun' : 'bg-white/25')} />
                </button>
                {/* Phone and tablet: the details sit below the map, so booking is offered right here too. */}
                {x.id === active && (
                  <div className="flex flex-wrap gap-3 pb-4 lg:hidden">
                    <Link to={`/book?hospital=${x.town}`} className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-sun px-6 font-bold text-ink">{t('Book an appointment')}</Link>
                    {x.tel && <a href={`tel:${x.tel}`} className="inline-flex h-12 items-center rounded-full border border-white/40 px-6 font-bold">{t('Call')}</a>}
                  </div>
                )}
              </li>
            ))}
          </ul>
          <figure className="relative min-h-[26rem] lg:min-h-[36rem]">
            <NetworkScene active={active} className="absolute inset-0 h-full w-full" />
            <figcaption className="absolute bottom-0 left-0 text-[0.75rem] text-white/60">{t('Illustrative map of Kerala')}</figcaption>
          </figure>
          <div aria-live="polite" className="self-center">
            {/* Kochi: the two layers of the Version 2 hero (sky, then building), stacked. */}
            {h.id === 'kochi' && (
              <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden">
                {['kochi-sky', 'kochi-building'].map((f) => <img key={f} src={`${import.meta.env.BASE_URL}images/hero/${f}.webp`} alt={f === 'kochi-building' ? t('Sunrise Hospital in Kochi at sunrise') : ''} className="absolute inset-0 h-full w-full object-cover object-[62%_100%]" />)}
              </div>
            )}
            {pictures[h.id] && <img src={about(pictures[h.id])} alt={`Sunrise ${t(h.town)}`} className="mb-5 aspect-[16/10] w-full object-cover" />}
            <p className="text-[1.6rem] font-bold">Sunrise {t(h.town)}</p>
            <p className="mt-1 text-white/70">{h.district}</p>
            <p className="mt-3 text-white/80">{t(h.note)}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to={`/book?hospital=${h.town}`} className="inline-flex h-12 items-center rounded-full bg-sun px-6 font-bold text-ink hover:brightness-105">{t('Book here')}</Link>
              {h.tel && <a href={`tel:${h.tel}`} className="inline-flex h-12 items-center rounded-full border border-white/40 px-6 font-bold hover:bg-white/10">{t('Call')}</a>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
