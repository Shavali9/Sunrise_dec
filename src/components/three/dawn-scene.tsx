import { Color, Mesh, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2 } from 'three'
import { useThree } from './use-three'

/** The hero's background: slowly moving contour lines that lean towards the pointer. */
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

export function DawnScene({ className }: { className?: string }) {
  const ref = useThree(() => {
    const scene = new Scene()
    const camera = new PerspectiveCamera()
    const lines = new ShaderMaterial({
      vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false, depthTest: false,
      uniforms: { uTime: { value: 0 }, uSize: { value: new Vector2(1, 1) }, uPointer: { value: new Vector2() }, uColor: { value: new Color('#ffffff') } },
    })
    const sheet = new Mesh(new PlaneGeometry(2, 2), lines)
    sheet.frustumCulled = false
    scene.add(sheet)
    let W = 1, H = 1

    return {
      scene, camera,
      resize(w, h) {
        W = w; H = h
        lines.uniforms.uSize.value.set(w, h)
      },
      frame(time, pointer) {
        lines.uniforms.uTime.value = time
        lines.uniforms.uPointer.value.set(pointer.x * (W > H ? 1 : 0.6), pointer.y)
      },
      dispose() {
        lines.dispose()
        sheet.geometry.dispose()
      },
    }
  })
  return <canvas ref={ref} aria-hidden className={className} />
}
