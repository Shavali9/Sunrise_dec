import { setLang, t, useLang, type Lang } from '../i18n'
import { cn } from '../lib/cn'

const options: { id: Lang; label: string }[] = [{ id: 'en', label: 'EN' }, { id: 'ml', label: 'മലയാളം' }]

/** EN / Malayalam / Arabic buttons. Arabic is not translated yet. `large` gives finger-sized targets for the phone menu. */
export function LanguageSwitch({ className, large }: { className?: string; large?: boolean }) {
  const lang = useLang()
  const size = large && 'min-h-12 px-3'
  return (
    <span className={cn('flex items-center gap-3', className)} role="group" aria-label={t('Language')}>
      {options.map((o) => (
        <button key={o.id} type="button" lang={o.id} onClick={() => setLang(o.id)} aria-pressed={lang === o.id} className={cn(size, lang === o.id ? 'text-ink underline decoration-chrome decoration-2 underline-offset-4' : 'text-muted hover:text-ink')}>{o.label}</button>
      ))}
      <button type="button" className={cn(size, 'text-muted hover:text-ink')} lang="ar">العربية</button>
    </span>
  )
}
