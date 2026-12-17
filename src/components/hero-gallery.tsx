import { t } from '../i18n'
import { Pause, Play } from '@phosphor-icons/react'
import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type PointerEvent, type ReactNode } from 'react'
import { cn } from '../lib/cn'

/**
 * Hero with small photographs and silent video clips drifting on a white canvas, after mstage-group.jp.
 * Each tile has a depth: nearer ones (higher number) move further with the pointer and the scroll.
 * x, y and w are percentages of the tile area; the words get their own clear space so nothing sits behind them.
 * `clip` names a pair in public/videos (name.mp4 and its still name.jpg), generated with Magnific.
 */
type Shot = { src?: string; clip?: string; x: number; y: number; w: number; ratio: string; depth: number; soft?: boolean; blur?: boolean }

/* Scattered like the reference, weighted to the right and the edges so the large headline stays clear. */
const wide: Shot[] = [
  { clip: 'baby-hand', x: 58.5, y: 8, w: 26, ratio: '16/9', depth: 0.7 },
  { clip: 'doctor', x: 41, y: -6, w: 12.5, ratio: '5/4', depth: 0.45 },
  { clip: 'corridor', x: 82, y: 42, w: 15, ratio: '16/9', depth: 0.85 },
  { src: 'centres/womens', x: 60, y: 52, w: 17.5, ratio: '11/7', depth: 0.7 },
  { clip: 'leaves', x: 18, y: 84, w: 9.5, ratio: '4/3', depth: 0.6 },
  { src: 'consult', x: 80, y: 66, w: 11, ratio: '3/2', depth: 0.75, blur: true },
  { clip: 'terrace', x: 87, y: -7, w: 17, ratio: '16/10', depth: 0.55 },
  { src: 'centres/ivf', x: -2, y: -7, w: 6, ratio: '4/5', depth: 0.3 },
  { src: 'surgery', x: 42, y: 91, w: 10.5, ratio: '16/10', depth: 0.4 },
]

/* Phones and upright tablets: a shorter band of tiles above the words. */
const narrow: Shot[] = [
  { clip: 'baby-hand', x: 23, y: 12, w: 48, ratio: '4/3', depth: 1 },
  { clip: 'doctor', x: 76, y: 6, w: 28, ratio: '3/2', depth: 0.6 },
  { clip: 'terrace', x: 75, y: 55, w: 21, ratio: '4/3', depth: 0.8 },
  { clip: 'garden', x: -6, y: 28, w: 24, ratio: '4/3', depth: 0.5 },
  { src: 'imaging', x: 3, y: 76, w: 16, ratio: '3/2', depth: 0.35, soft: true },
]

const file = (path: string) => `${import.meta.env.BASE_URL}${path}`

/** Silent looping clip. Its still shows until it plays, and stays when motion is paused or reduced. */
function Clip({ name, moving, ratio }: { name: string; moving: boolean; ratio: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const visible = useInView(ref)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (moving && visible) v.play().catch(() => {}) // autoplay can be refused (low power mode); the still remains
    else v.pause()
  }, [moving, visible])
  return <video ref={ref} src={file(`videos/${name}.mp4`)} poster={file(`videos/${name}.jpg`)} muted loop playsInline preload="none" tabIndex={-1} className="w-full rounded-xl object-cover" style={{ aspectRatio: ratio }} />
}

function Photo({ shot, i, px, py, scroll, moving }: { shot: Shot; i: number; px: MotionValue<number>; py: MotionValue<number>; scroll: MotionValue<number>; moving: boolean }) {
  // Tiles travel the same way as the mouse; nearer ones travel further.
  const x = useTransform(px, (v) => v * shot.depth * 140)
  const y = useTransform([py, scroll], ([p, s]: number[]) => p * shot.depth * 110 - Math.min(s, 700) * shot.depth * 0.14)
  const reduce = useReducedMotion()
  return (
    <motion.div className="absolute" style={{ left: `${shot.x}%`, top: `${shot.y}%`, width: `${shot.w}%`, x: reduce ? 0 : x, y: reduce ? 0 : y }}>
      <motion.div
        animate={moving ? { y: [0, i % 2 ? 14 : -14, 0] } : { y: 0 }}
        transition={moving ? { duration: 7 + (i % 5) * 1.3, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.6 }}
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: shot.soft ? 0.65 : 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
        >
          {shot.clip
            ? <Clip name={shot.clip} moving={moving} ratio={shot.ratio} />
            : (
              <div className="overflow-hidden rounded-xl" style={{ aspectRatio: shot.ratio }}>
                <img src={file(`images/${shot.src}.jpg`)} alt="" className={cn('h-full w-full object-cover', shot.blur && 'scale-125 blur-md brightness-125 saturate-[.8]')} />
              </div>
            )}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => { const m = window.matchMedia(query); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb) },
    () => window.matchMedia(query).matches,
  )
}

/** Height of the sticky header, which differs between phone, tablet and desktop. */
function useHeaderHeight() {
  const [h, setH] = useState(0)
  useLayoutEffect(() => {
    const header = document.querySelector('header')
    if (!header) return
    const read = () => setH(header.offsetHeight)
    read()
    const ro = new ResizeObserver(read)
    ro.observe(header)
    return () => ro.disconnect()
  }, [])
  return h
}

/** Fills exactly the screen left under the header (it grows only if the words cannot fit). */
export function HeroGallery({ children }: { children: ReactNode }) {
  const headerH = useHeaderHeight()
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const px = useSpring(rawX, { stiffness: 70, damping: 18 })
  const py = useSpring(rawY, { stiffness: 70, damping: 18 })
  const { scrollY } = useScroll()
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const dotX = useSpring(cursorX, { stiffness: 320, damping: 30 })
  const dotY = useSpring(cursorY, { stiffness: 320, damping: 30 })
  const [hovering, setHovering] = useState(false)
  const moving = !reduce && !paused
  // Words beside the tiles on large screens and on phones turned sideways; otherwise tiles above the words.
  const isWide = useMedia('(min-width: 64rem), (orientation: landscape) and (min-width: 40rem)')
  const isShort = useMedia('(max-height: 520px)') // a sideways phone has no room for tiles around the words

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!moving || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - r.left) / r.width - 0.5)
    rawY.set((e.clientY - r.top) / r.height - 0.5)
    cursorX.set(e.clientX - r.left + 14)
    cursorY.set(e.clientY - r.top + 14)
    setHovering(true)
  }

  const photos = (list: Shot[]) => list.map((s, i) => <Photo key={s.clip ?? s.src} shot={s} i={i} px={px} py={py} scroll={scrollY} moving={moving} />)

  return (
    <div onPointerMove={onMove} onPointerLeave={() => { rawX.set(0); rawY.set(0); setHovering(false) }} style={{ minHeight: `calc(100svh - ${headerH}px)` }} className={cn('relative isolate flex w-full flex-col overflow-hidden bg-white', isWide && 'justify-center')}>
      {/* Only one set is mounted, so a phone never downloads the desktop clips. */}
      {isWide
        ? <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">{photos(isShort ? wide.filter((s) => s.x >= 55) : wide)}</div>
        : <div aria-hidden className="relative min-h-[min(60vw,18rem)] flex-1 overflow-hidden">{photos(narrow)}</div>}
      {children}
      {hovering && moving && <motion.span aria-hidden style={{ x: dotX, y: dotY }} className="pointer-events-none absolute left-0 top-0 h-2 w-2 rounded-full bg-ink/70" />}
      {!reduce && (
        <button type="button" onClick={() => setPaused((p) => !p)} aria-label={t(paused ? 'Play animation' : 'Pause animation')} className={cn('absolute flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/90 text-ink hover:bg-mist', isWide && !isShort ? 'bottom-16 left-3 lg:bottom-4 lg:left-4' : 'right-3 top-3')}>
          {paused ? <Play size={16} weight="fill" aria-hidden /> : <Pause size={16} weight="fill" aria-hidden />}
        </button>
      )}
    </div>
  )
}
