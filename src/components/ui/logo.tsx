import raw from '../../assets/logo.svg?raw'
import whiteRaw from '../../assets/logo-white.svg?raw'
import markRaw from '../../assets/mark.svg?raw'
import rayRaw from '../../assets/ray.svg?raw'
import { cn } from '../../lib/cn'

// Inline fills per path: <style> class rules would leak between the two inline copies.
const base = raw.replace(/<defs>[\s\S]*?<\/defs>/, '').replace(/id="[^"]*"|data-name="[^"]*"/g, '')
const colored = base.replace(/class="cls-1"/g, 'fill="#ffcb05"').replace(/class="cls-2"/g, 'fill="#faa61a"').replace(/class="cls-3"/g, 'fill="#008da2"')
// The white logo is its own file: it carries the "CARE BEYOND CURE" line that the colour file does not.
const white = whiteRaw.replace(/<\?xml[^>]*\?>/, '').replace(/<defs>[\s\S]*?<\/defs>/, '').replace(/id="[^"]*"|data-name="[^"]*"/g, '').replace(/class="cls-\d"/g, 'fill="#ffffff"')

export function Logo({ variant = 'color', className }: { variant?: 'color' | 'white'; className?: string }) {
  return (
    <span
      role="img"
      aria-label="Sunrise Group of Hospitals"
      className={cn('inline-block [&>svg]:h-full [&>svg]:w-auto', className)}
      dangerouslySetInnerHTML={{ __html: variant === 'white' ? white : colored }}
    />
  )
}

const markBase = markRaw.replace(/<\?xml[^>]*\?>/, '').replace(/<defs>[\s\S]*?<\/defs>/, '').replace(/id="[^"]*"|data-name="[^"]*"/g, '').replace('<svg', '<svg aria-hidden="true" focusable="false"')
const markColor = markBase.replace(/class="cls-1"/g, 'fill="#ffcb05"').replace(/class="cls-2"/g, 'fill="#faa61a"')
const markWhite = markBase.replace(/class="cls-\d"/g, 'fill="#ffffff"')

/**
 * Sunrise's official icon (the half-sun burst), used as a decorative design element.
 * The artwork is a sun centred on its right edge, so put it flush against the right edge of a container
 * (mirror with `-scale-x-100` for the left edge). Size it by height.
 */
export function Mark({ variant = 'color', className }: { variant?: 'color' | 'white'; className?: string }) {
  return <span aria-hidden className={cn('inline-block [&>svg]:h-full [&>svg]:w-auto', className)} dangerouslySetInnerHTML={{ __html: variant === 'white' ? markWhite : markColor }} />
}

const rayInner = rayRaw.replace(/^[\s\S]*?<g[^>]*>/, '').replace(/<\/g>\s*<\/svg>\s*$/, '').replace(/class="cls-1"/g, 'fill="#ffcb05"').replace(/class="cls-2"/g, 'fill="#faa61a"')

/** The sun burst built from the logo's own ray shape (src/assets/ray.svg), repeated around a centre. */
export function Petals({ className }: { className?: string }) {
  return (
    <svg viewBox="-52 -52 104 104" className={className} aria-hidden="true" focusable="false">
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30}) translate(-6.03 -51.6)`} dangerouslySetInnerHTML={{ __html: rayInner }} />
      ))}
    </svg>
  )
}
