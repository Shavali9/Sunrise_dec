import { useEffect, useRef } from 'react'
import { WebGLRenderer, type Camera, type Scene } from 'three'

export type Stage = {
  scene: Scene
  camera: Camera
  resize: (w: number, h: number, canvas: HTMLCanvasElement) => void
  /** `time` in seconds since the scene started; pointer is -1..1 from the centre of the canvas. */
  frame: (time: number, pointer: { x: number; y: number }) => void
  dispose: () => void
}

/**
 * Runs a three.js stage on a canvas: sizes it to its box, follows the pointer, stops drawing while off screen, and
 * draws a single finished frame when the visitor prefers reduced motion. Without WebGL the canvas stays empty and the
 * page underneath is unchanged.
 */
export function useThree(setup: () => Stage) {
  const ref = useRef<HTMLCanvasElement>(null)
  const make = useRef(setup)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    const stage = make.current()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const target = { x: 0, y: 0 }
    const pointer = { x: 0, y: 0 }
    let raf = 0, seen = true, start = 0

    const draw = (now: number) => {
      start ||= now
      pointer.x += (target.x - pointer.x) * 0.05
      pointer.y += (target.y - pointer.y) * 0.05
      stage.frame(still ? 60 : (now - start) / 1000, pointer)
      renderer.render(stage.scene, stage.camera)
    }
    const loop = (now: number) => { draw(now); raf = requestAnimationFrame(loop) }
    const play = () => { cancelAnimationFrame(raf); if (still) draw(performance.now()); else if (seen) raf = requestAnimationFrame(loop) }

    const size = () => {
      const { clientWidth: w, clientHeight: h } = canvas
      if (!w || !h) return
      renderer.setSize(w, h, false)
      stage.resize(w, h, canvas)
      play()
    }
    const redraw = () => { if (still) play() }
    canvas.addEventListener('redraw', redraw)
    const ro = new ResizeObserver(size)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; play() })
    io.observe(canvas)
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
      target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))
    }
    if (!still) window.addEventListener('pointermove', move, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      canvas.removeEventListener('redraw', redraw)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', move)
      stage.dispose()
      renderer.dispose()
    }
  }, [])
  return ref
}
