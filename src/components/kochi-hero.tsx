import { t } from '../i18n'

const base = import.meta.env.BASE_URL

/**
 * Home hero: one full-screen photo of the Kochi hospital at sunrise, split into two layers so it can be staged.
 * Order of appearance: the sky lifts out of the dark, the building rises into it, then the name KOCHI comes up
 * slowly behind the building (it sits between the two layers). All timings live in index.css (.hero-*).
 * Both pictures share one box and one object-fit, so they always line up; the name is positioned in % of that box.
 */
export function KochiHero() {
  return (
    <section aria-labelledby="hero-h" className="kochi-hero relative isolate aspect-[1672/941] min-h-[100svh] w-full overflow-hidden bg-[#073a44]">
      <h1 id="hero-h" className="sr-only">{t('Sunrise Group of Hospitals')}, {t('Kochi')}</h1>

      <div className="hero-stage absolute inset-0">
        <img src={`${base}images/hero/kochi-sky.webp`} alt="" width={1672} height={941} fetchPriority="high" decoding="async" className="hero-layer" />
        <p aria-hidden className="hero-name">{t('Kochi')}</p>
        <img src={`${base}images/hero/kochi-building.webp`} alt={t('Sunrise Hospital in Kochi at sunrise')} width={1672} height={941} fetchPriority="high" decoding="async" className="hero-layer hero-building" />
      </div>

      {/* Darkness the sky lifts out of; also keeps the white menu readable while the first frames play. */}
      <div aria-hidden className="hero-dawn pointer-events-none absolute inset-0 bg-[#073a44]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#052e36]/55 to-transparent" />
    </section>
  )
}
