import { t } from '../i18n'
import { cn } from '../lib/cn'
import { Link } from '../router'

/** Review control: switches between the home page versions. Sits clear of the quick-actions dock. */
export function VersionSwitch({ version }: { version: 1 | 2 | 3 | 4 }) {
  return (
    <nav aria-label={t('Hero version')} className="fixed bottom-20 left-4 z-[60] flex rounded-full border border-line bg-white p-1 text-[0.8125rem] font-bold shadow-[0_0.75rem_2rem_-0.625rem_rgba(35,31,32,.35)] md:bottom-6 md:left-6">
      {([1, 2, 3, 4] as const).map((v) => (
        <Link key={v} to={`/v${v}`} aria-label={`${t('Version')} ${v}`} onClick={() => window.scrollTo(0, 0)} aria-current={v === version ? 'page' : undefined} className={cn('flex min-h-10 min-w-10 items-center justify-center rounded-full px-3 sm:px-4', v === version ? 'bg-peacock text-white' : 'text-ink hover:bg-mist')}>
          <span className="sm:hidden">V{v}</span><span className="max-sm:hidden">{t('Version')} {v}</span>
        </Link>
      ))}
    </nav>
  )
}
