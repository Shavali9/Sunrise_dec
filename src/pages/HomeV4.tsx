import { useLayoutEffect, useRef, useState } from 'react'
import ray from '../assets/logo-ray.svg'
import { useDocTitle } from '../components/chrome'
import { LuxuryFrame, wrap } from '../components/luxury'
import { VersionSwitch } from '../components/version-switch'
import { t, useLang } from '../i18n'
import { cn } from '../lib/cn'
import { Link } from '../router'

/** Version 4: a hero only. Dr. Hafeez's name fills the background behind his portrait; everything else is small. */

const stats = [
  ['2,00,000+', 'Laparoscopic surgeries'],
  ['10,000+', 'Surgeons trained'],
  ['20+', 'Years of care'],
  ['6', 'Hospitals across Kerala'],
]

/**
 * One line of the name, set in Nexa Bold at its true proportions (never stretched: it is the brand typeface).
 * The line is measured and the viewBox takes its width, so it fills the column by growing as a whole.
 */
function NameLine({ text }: { text: string }) {
  const ref = useRef<SVGTextElement>(null)
  const [width, setWidth] = useState(600)
  const ml = useLang() === 'ml'
  useLayoutEffect(() => {
    const fit = () => setWidth(ref.current?.getComputedTextLength() || 600)
    fit()
    document.fonts.ready.then(fit)
    document.fonts.addEventListener('loadingdone', fit)
    return () => document.fonts.removeEventListener('loadingdone', fit)
  }, [text, ml])
  // Font size 100 with the baseline at 100: cut close around the capitals; Malayalam needs room above and below.
  return (
    <svg aria-hidden viewBox={ml ? `0 0 ${width} 135` : `0 25 ${width} 77`} className="block w-full select-none overflow-visible fill-white font-bold uppercase">
      <text ref={ref} x="0" y="100" fontSize="100">{text}</text>
    </svg>
  )
}

function GiantName({ lines, className }: { lines: string[]; className?: string }) {
  return <div className={cn('grid gap-3 lg:gap-4', className)}>{lines.map((l) => <NameLine key={l} text={t(l)} />)}</div>
}

/** A sun coming up behind him: horizon rings, a yellow disc and a half circle of the logo's own ray. */
function Sunrise({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1000 500" className={cn('v4-sun aspect-[2/1]', className)}>
      <g fill="none" stroke="#fff">
        <circle cx="500" cy="500" r="345" strokeOpacity=".3" strokeWidth="1.5" />
        <circle cx="500" cy="500" r="465" strokeOpacity=".18" strokeWidth="1.5" />
        <circle cx="500" cy="500" r="498" strokeOpacity=".1" strokeWidth="1.5" />
      </g>
      <circle cx="500" cy="500" r="300" fill="#ffcb05" />
      <circle cx="500" cy="500" r="318" fill="none" stroke="#f5a41f" strokeWidth="6" />
      {[-75, -50, -25, 0, 25, 50, 75].map((a) => <image key={a} href={ray} x="-22" y="-492" width="44" height="150" transform={`translate(500 500) rotate(${a})`} />)}
    </svg>
  )
}

export function LuxuryHomeV4() {
  useLang()
  useDocTitle('Dr. Hafeez Rahman Padiyath')
  return (
    <LuxuryFrame teal>
      <section aria-labelledby="v4-h" className="relative isolate flex flex-col overflow-hidden bg-peacock text-white lg:h-[calc(100svh-12rem)] lg:min-h-[36rem] xl:h-[calc(100svh-8rem)]">
        <h1 id="v4-h" className="sr-only">{t('Dr. Hafeez Rahman Padiyath')}</h1>
        <div className={cn(wrap, 'pt-6 lg:pt-5')}>
          <GiantName className="hidden lg:grid" lines={['Dr. Hafeez Rahman', 'Padiyath']} />
          <GiantName className="lg:hidden" lines={['Dr. Hafeez', 'Rahman', 'Padiyath']} />
        </div>

        {/* The sun sits behind the name; the portrait stands in front of both. */}
        <div className="pointer-events-none relative mx-auto -mt-16 h-[28rem] w-full lg:absolute lg:inset-0 lg:mt-0 lg:h-auto">
          <Sunrise className="absolute bottom-0 left-1/2 -z-10 h-[70%] max-w-none -translate-x-1/2 lg:h-[60%]" />
          <img src={`${import.meta.env.BASE_URL}images/v3/hafeez-hero.webp`} alt={t('Dr. Hafeez Rahman Padiyath, founder of Sunrise')} width={1102} height={1800} fetchPriority="high" className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 [filter:drop-shadow(0_1.5rem_2.5rem_rgba(35,31,32,.35))] lg:h-[68%]" />
        </div>

        <div className={cn(wrap, 'grid gap-10 bg-[#06333d] py-10 lg:mt-auto lg:grid-cols-[21rem_1fr_17rem] lg:items-end lg:bg-transparent lg:pb-20 lg:pt-0')}>
          <div>
            <p className="text-[0.75rem] font-bold uppercase tracking-[.18em] text-sun">{t('Founding Chairman')}</p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed">{t('Welcome to Asia’s apex center for minimally invasive surgery')}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-[0.8125rem] font-bold">
              <Link to="/doctors/dr-hafeez-rahman-padiyath" className="inline-flex min-h-11 items-center rounded-full border border-white/60 px-4 hover:bg-white/10">{t('View full profile')}</Link>
              <Link to="/book?doctor=dr-hafeez-rahman-padiyath" className="inline-flex min-h-11 items-center rounded-full bg-sun px-4 text-ink hover:bg-chrome">{t('Book an appointment')}</Link>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 lg:col-start-3 lg:text-right">
            {stats.map(([n, d]) => (
              <div key={d} className="flex flex-col border-t-2 border-sun pt-2">
                <dt className="order-2 text-[0.75rem] leading-snug">{t(d)}</dt>
                <dd className="text-[1.25rem] font-bold leading-tight">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <VersionSwitch version={4} />
    </LuxuryFrame>
  )
}
