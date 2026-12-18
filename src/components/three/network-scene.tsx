import { useEffect, useRef } from 'react'
import {
  CylinderGeometry, DirectionalLight, Group, HemisphereLight, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial,
  PerspectiveCamera, RingGeometry, Scene, SphereGeometry, MeshBasicMaterial, DoubleSide,
} from 'three'
import { useThree } from './use-three'

/** An illustrative dot map of Kerala with a pin for each hospital. The outline is approximate: not for navigation. */
const outline: [number, number][] = [
  [12.78, 74.86], [12.5, 74.98], [12.0, 75.22], [11.75, 75.48], [11.25, 75.77], [10.8, 75.92], [10.2, 76.15], [9.97, 76.22],
  [9.5, 76.31], [9.0, 76.52], [8.7, 76.72], [8.3, 77.09], [8.35, 77.22], [8.9, 77.18], [9.5, 77.3], [10.1, 77.25],
  [10.35, 76.9], [10.75, 76.85], [11.1, 76.7], [11.6, 76.45], [11.95, 76.1], [12.2, 75.6], [12.6, 75.35], [12.78, 75.1],
]
export const places: Record<string, [number, number]> = {
  kanhangad: [12.31, 75.12], calicut: [11.26, 75.8], changaramkulam: [10.73, 76.03], kochi: [10.01, 76.36], erattupetta: [9.69, 76.78], kulanada: [9.24, 76.69],
}

const x = (lon: number) => (lon - 76.1) * 0.98
const z = (lat: number) => -(lat - 10.55)

function inside(lat: number, lon: number) {
  let hit = false
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [a, b] = outline[i], [c, d] = outline[j]
    if (a > lat !== c > lat && lon < ((d - b) * (lat - a)) / (c - a) + b) hit = !hit
  }
  return hit
}

export function NetworkScene({ active, className }: { active: string; className?: string }) {
  const current = useRef(active)
  const ref = useThree(() => {
    const scene = new Scene()
    const camera = new PerspectiveCamera(34, 1, 0.1, 60)
    const map = new Group()

    const dots: [number, number][] = []
    for (let lat = 8.3; lat <= 12.8; lat += 0.085) for (let lon = 74.85; lon <= 77.35; lon += 0.085) if (inside(lat, lon)) dots.push([lat, lon])
    const dotGeo = new CylinderGeometry(0.028, 0.028, 0.06, 8)
    const dotMat = new MeshStandardMaterial({ color: '#4fb6c6', roughness: 0.5 })
    const field = new InstancedMesh(dotGeo, dotMat, dots.length)
    const m = new Matrix4()
    dots.forEach(([lat, lon], i) => field.setMatrixAt(i, m.makeTranslation(x(lon), 0, z(lat))))
    map.add(field)

    const stemGeo = new CylinderGeometry(0.018, 0.018, 0.5, 10)
    const headGeo = new SphereGeometry(0.085, 20, 16)
    const ringGeo = new RingGeometry(0.13, 0.155, 40)
    const pins = Object.entries(places).map(([id, [lat, lon]]) => {
      const mat = new MeshStandardMaterial({ color: '#ffcb05', emissive: '#ffcb05', emissiveIntensity: 0.25 })
      const ringMat = new MeshBasicMaterial({ color: '#ffcb05', transparent: true, side: DoubleSide })
      const stem = new Mesh(stemGeo, mat), head = new Mesh(headGeo, mat), ring = new Mesh(ringGeo, ringMat)
      stem.position.y = 0.25
      head.position.y = 0.52
      ring.rotation.x = -Math.PI / 2
      ring.position.y = 0.06
      const pin = new Group()
      pin.add(stem, head, ring)
      pin.position.set(x(lon), 0, z(lat))
      map.add(pin)
      return { id, pin, mat, ring, ringMat, lift: 0 }
    })

    const sun = new DirectionalLight('#ffffff', 1.8)
    sun.position.set(2, 4, 3)
    scene.add(map, new HemisphereLight('#ffffff', '#06333d', 1.6), sun)

    return {
      scene, camera,
      resize(w, h) {
        camera.aspect = w / h
        const far = Math.max(1, 0.85 / camera.aspect)
        camera.position.set(0, 5 * far, 4.8 * far)
        camera.lookAt(0, 0, 0.15)
        camera.updateProjectionMatrix()
      },
      frame(time, pointer) {
        // Turned a little so the long coast runs up the frame.
        map.rotation.y = -0.34 + Math.sin(time * 0.25) * 0.12 + pointer.x * 0.25
        pins.forEach((p, i) => {
          const on = p.id === current.current
          p.lift += ((on ? 1 : 0) - p.lift) * (time === 60 ? 1 : 0.12)
          p.pin.scale.setScalar(1 + p.lift * 0.75)
          p.mat.color.set(on ? '#f5a41f' : '#ffcb05')
          p.mat.emissive.copy(p.mat.color)
          const pulse = (time * 0.7 + i * 0.17) % 1
          p.ring.scale.setScalar(1 + pulse * (on ? 2.4 : 1))
          p.ringMat.opacity = (1 - pulse) * (on ? 1 : 0.55)
        })
      },
      dispose() {
        ;[dotGeo, stemGeo, headGeo, ringGeo].forEach((g) => g.dispose())
        dotMat.dispose()
        pins.forEach((p) => { p.mat.dispose(); p.ringMat.dispose() })
        field.dispose()
      },
    }
  })
  // With reduced motion only one frame is drawn, so redraw when the chosen hospital changes.
  useEffect(() => {
    current.current = active
    ref.current?.dispatchEvent(new Event('redraw'))
  }, [active, ref])
  return <canvas ref={ref} aria-hidden className={className} />
}
