import { useSyncExternalStore } from 'react'
import { ml } from './ml'

/** English is the source text and the lookup key. A string with no Malayalam entry stays in English. */
export type Lang = 'en' | 'ml'

const KEY = 'sunrise-lang'
let lang: Lang = 'en'
try { if (localStorage.getItem(KEY) === 'ml') lang = 'ml' } catch { /* storage can be blocked */ }
document.documentElement.lang = lang

const listeners = new Set<() => void>()
export function setLang(next: Lang) {
  lang = next
  document.documentElement.lang = next
  try { localStorage.setItem(KEY, next) } catch { /* the choice just is not remembered */ }
  listeners.forEach((f) => f())
}

/** Subscribe at the top of the tree (App) so a change re-renders the page. */
export const useLang = () => useSyncExternalStore((f) => { listeners.add(f); return () => { listeners.delete(f) } }, () => lang)

export const t = (s: string): string => (lang === 'ml' ? ml[s] ?? s : s)
