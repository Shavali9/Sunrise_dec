import type { RefObject } from 'react'
import {
  Color, DirectionalLight, ExtrudeGeometry, Group, HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2,
} from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import rayArt from '../../assets/logo-ray.svg?raw'
import { useThree } from './use-three'

/**
 * The hero's signature: the sunburst from the Sunrise logo, built in 3D, rising behind the portrait like a dawn, over
 * slowly moving contour lines. The camera is set so one world unit is one CSS pixel, which lets the sunburst be placed
 * against the portrait (`anchor`) exactly.
 */
const vertex = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }'

// Value noise is enough here: the lines only need to wander gently.
const fragment = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime; uniform vec2 uSize; uniform vec2 uPointer; uniform vec3 uColor;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
  }
  void main(){
    vec2 p = vUv * uSize / 330.0;
    vec2 m = (uPointer * vec2(0.5, -0.5) + 0.5) * uSize / 330.0;
    float pull = exp(-dot(p - m, p - m) * 2.0) * 0.35;
    float h = noise(p + uTime * 0.035) + 0.5 * noise(p * 1.9 - uTime * 0.025) + pull;
    float v = h * 7.0;
    float line = 1.0 - smoothstep(0.0, 1.4, abs(fract(v - 0.5) - 0.5) / fwidth(v));
    gl_FragColor = vec4(uColor, line * 0.2);
  }
`

/**
 * One ray of the logo, extruded from the client's artwork (`assets/logo-ray.svg`: a 12 x 40.61 box, tip at the top).
 * Each half keeps its own colour. The result has its foot at the origin, points up and is one unit long.
 */
function ray() {
  return new SVGLoader().parse(rayArt).paths.map((path) => {
    const geometry = new ExtrudeGeometry(SVGLoader.createShapes(path), { depth: 1.6, bevelEnabled: true, bevelThickness: 0.9, bevelSize: 0.15, bevelSegments: 3, curveSegments: 24 })
    geometry.translate(-6.03, -40.61, -0.8)
    geometry.scale(1 / 40.61, 1 / 40.61, 1 / 40.61)
    geometry.rotateX(Math.PI) // SVG measures downwards
    return { geometry, colour: `#${path.color.getHexString()}` }
  })
}

const COUNT = 12
const ease = (x: number) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3

export function DawnScene({ anchor, className }: { anchor: RefObject<HTMLElement | null>; className?: string }) {
  const ref = useThree(() => {
    const scene = new Scene()
    const camera = new PerspectiveCamera(30, 1, 1, 8000)

    const lines = new ShaderMaterial({
      vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false, depthTest: false,
      uniforms: { uTime: { value: 0 }, uSize: { value: new Vector2(1, 1) }, uPointer: { value: new Vector2() }, uColor: { value: new Color('#ffffff') } },
    })
    const sheet = new Mesh(new PlaneGeometry(2, 2), lines)
    sheet.frustumCulled = false
    sheet.renderOrder = -1
    scene.add(sheet)

    // Flat artwork colour on the faces, shaded edges so the depth shows as it turns.
    const halves = ray().map(({ geometry, colour }) => ({
      geometry,
      mats: [new MeshBasicMaterial({ color: colour }), new MeshStandardMaterial({ color: colour, roughness: 0.4 })],
    }))
    const burst = new Group()
    const rays = Array.from({ length: COUNT }, (_, i) => {
      const holder = new Group()
      const mesh = new Group()
      mesh.add(...halves.map((h) => new Mesh(h.geometry, h.mats)))
      mesh.position.y = 0.42
      mesh.scale.setScalar(i % 2 ? 0.78 : 1)
      holder.rotation.z = (i / COUNT) * Math.PI * 2
      holder.add(mesh)
      burst.add(holder)
      return { holder, mesh }
    })
    scene.add(burst, new HemisphereLight('#ffffff', '#c2b59b', 2.2))
    const sun = new DirectionalLight('#fff3d0', 1.6)
    sun.position.set(-1, 1, 1.4)
    scene.add(sun)

    let cx = 0, cy = 0, radius = 300, W = 1, H = 1

    return {
      scene, camera,
      resize(w, h, canvas) {
        W = w; H = h
        camera.aspect = w / h
        camera.position.z = h / 2 / Math.tan((camera.fov * Math.PI) / 360)
        camera.updateProjectionMatrix()
        lines.uniforms.uSize.value.set(w, h)
        const box = canvas.getBoundingClientRect()
        const a = anchor.current?.getBoundingClientRect()
        // Centre the burst behind the face: the head sits near the top of the cut-out.
        cx = a ? a.left - box.left + a.width / 2 - w / 2 : 0
        cy = a ? h / 2 - (a.top - box.top + a.height * 0.2) : 0
        radius = a ? a.height * 0.33 : h * 0.35
      },
      frame(time, pointer) {
        lines.uniforms.uTime.value = time
        lines.uniforms.uPointer.value.set(pointer.x * (W > H ? 1 : 0.6), pointer.y)
        const rise = ease(time / 2.2)
        burst.position.set(cx + pointer.x * 14, cy - (1 - rise) * radius * 0.9 - pointer.y * 10, -40)
        burst.scale.setScalar(radius)
        burst.rotation.set(pointer.y * 0.22, pointer.x * 0.32, -time * 0.045)
        rays.forEach(({ holder, mesh }, i) => {
          const open = ease((time - 0.25 - i * 0.06) / 1.3)
          holder.scale.setScalar(0.25 + open * 0.75)
          mesh.rotation.y = Math.sin(time * 0.7 + i) * 0.35 + (1 - open) * 1.4
        })
      },
      dispose() {
        halves.forEach((h) => { h.geometry.dispose(); h.mats.forEach((m) => m.dispose()) })
        lines.dispose()
        sheet.geometry.dispose()
      },
    }
  })
  return <canvas ref={ref} aria-hidden className={className} />
}
