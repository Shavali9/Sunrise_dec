import { useEffect, useState, type AnchorHTMLAttributes } from 'react'

/**
 * Tiny hash router so the production build can be one self-contained HTML file.
 * `#/mis` maps to the path `/mis`. A hash that does not start with `#/` is an in-page anchor.
 * The LinQMD build can swap this for history routing without touching the page components.
 */
export const getPath = () => {
  const h = window.location.hash
  if (!h.startsWith('#/')) return '/'
  return h.slice(1).split('?')[0].replace(/\/+$/, '') || '/'
}

/** Query string of the current hash route, e.g. `#/doctors?dept=Cardiology` gives `{ dept: 'Cardiology' }`. */
export const getQuery = (): Record<string, string> => Object.fromEntries(new URLSearchParams(window.location.hash.split('?')[1] ?? ''))

export function usePath() {
  const [, tick] = useState(0)
  useEffect(() => {
    let prev = getPath()
    const on = () => {
      const next = getPath()
      if (next !== prev) window.scrollTo(0, 0)
      prev = next
      tick((n) => n + 1)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return getPath()
}

export function Link({ to, ...p }: { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  return <a href={`#${to}`} {...p} />
}
