import { createRoot, extend, useFrame, useThree, type ReconcilerRoot } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import {
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PointLight,
  Points,
  PointsMaterial,
} from 'three'

/*
 * The "digital core" of signalflow.risesitelab.com in gold: two counter-turning wireframes, a lit core and orbiting
 * particles. No postprocessing (the glow is a CSS gradient). createRoot + an explicit extend() keeps the rest of
 * three.js out of the chunk; <Canvas> would register the whole library.
 */
extend({ AmbientLight, BufferAttribute, BufferGeometry, Group, IcosahedronGeometry, Mesh, MeshBasicMaterial, MeshLambertMaterial, PointLight, Points, PointsMaterial })

const PARTICLES = 300
const MOTION_MS = 2500

/** Evenly spread points in a shell around the core; deterministic, so every visit looks the same. */
function shell() {
  const out = new Float32Array(PARTICLES * 3)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < PARTICLES; i++) {
    const y = 1 - (2 * (i + 0.5)) / PARTICLES
    const ring = Math.sqrt(1 - y * y)
    const r = 1.6 + ((i * 37) % 100) * 0.006
    out.set([Math.cos(golden * i) * ring * r, y * r, Math.sin(golden * i) * ring * r], i * 3)
  }
  return out
}

/** Renders on demand: one frame when it appears, then only for a moment after the pointer or scroll position changes. */
function Core({ host, onFrame }: { host: HTMLElement; onFrame: () => void }) {
  const group = useRef<Group>(null)
  const outer = useRef<Mesh>(null)
  const inner = useRef<Mesh>(null)
  const dust = useRef<Points>(null)
  const invalidate = useThree((s) => s.invalidate)
  const state = useRef({ x: 0, y: 0, visible: true, until: 0 })
  const positions = useMemo(() => shell(), [])

  useEffect(() => {
    const s = state.current
    const move = () => {
      if (!s.visible || document.hidden) return
      s.until = performance.now() + MOTION_MS
      invalidate()
    }
    const onPointer = (e: PointerEvent) => {
      s.x = e.clientX / window.innerWidth - 0.5
      s.y = e.clientY / window.innerHeight - 0.5
      move()
    }
    const observer = new IntersectionObserver(([entry]) => {
      s.visible = entry.isIntersecting
      if (s.visible) invalidate()
    })
    observer.observe(host)
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('scroll', move, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', move)
    }
  }, [host, invalidate])

  useFrame((_, delta) => {
    const s = state.current
    const g = group.current
    if (!g || !s.visible || document.hidden) return
    onFrame()
    if (performance.now() >= s.until) return
    const step = Math.min(delta, 1 / 30)
    g.rotation.y += (s.x * 0.55 - g.rotation.y) * 0.05
    g.rotation.x += (s.y * 0.35 - g.rotation.x) * 0.05
    outer.current!.rotation.x += step * 0.12
    outer.current!.rotation.y += step * 0.18
    inner.current!.rotation.x -= step * 0.2
    inner.current!.rotation.y -= step * 0.1
    dust.current!.rotation.y += step * 0.08
    invalidate()
  })

  return (
    <group ref={group}>
      <mesh ref={outer} rotation={[0.35, 0.2, 0]}>
        <icosahedronGeometry args={[1.35, 2]} />
        <meshBasicMaterial color="#D4AF37" wireframe transparent opacity={0.6} />
      </mesh>
      <mesh ref={inner} rotation={[0.1, 0.6, 0]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#7C8DA6" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[0.5, 0.4, 0]}>
        <icosahedronGeometry args={[0.66, 1]} />
        <meshLambertMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={0.25} flatShading />
      </mesh>
      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.028} color="#E5C158" transparent opacity={0.8} depthWrite={false} blending={AdditiveBlending} />
      </points>
    </group>
  )
}

export default function GoldScene() {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current!
    // A fresh canvas per mount: a WebGL context cannot be reused after unmount (StrictMode mounts twice).
    const canvas = el.appendChild(document.createElement('canvas'))
    const root: ReconcilerRoot<HTMLCanvasElement> = createRoot(canvas)
    let alive = true
    let frames = 0
    const onFrame = () => {
      el.dataset.frames = String(++frames)
      el.classList.add('is-ready')
    }
    const draw = async () => {
      await root.configure({
        frameloop: 'demand',
        dpr: [1, 1.5],
        gl: { antialias: true, alpha: true, powerPreference: 'high-performance' },
        camera: { position: [0, 0, 5], fov: 45 },
        size: { width: el.clientWidth, height: el.clientHeight, top: 0, left: 0 },
      })
      if (!alive) return
      root.render(
        <>
          <ambientLight intensity={0.9} />
          <pointLight position={[4, 4, 4]} intensity={2.2} decay={0} color="#FFF4D0" />
          <pointLight position={[-3, -2, 2]} intensity={0.8} decay={0} color="#7C8DA6" />
          <Core host={el} onFrame={onFrame} />
        </>,
      )
    }
    const resize = new ResizeObserver(() => void draw())
    resize.observe(el)
    return () => {
      alive = false
      resize.disconnect()
      root.unmount()
      canvas.remove()
    }
  }, [])

  return <div ref={host} className="scene-canvas" />
}
