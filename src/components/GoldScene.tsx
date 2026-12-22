import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import type { Group } from 'three'

const INTRO_SECONDS = 1.6

/** Renders on demand: a short intro turn, then only when the pointer or the scroll position changes. */
function Knot({ host, onFrame }: { host: React.RefObject<HTMLDivElement | null>; onFrame: (count: number) => void }) {
  const group = useRef<Group>(null)
  const invalidate = useThree((s) => s.invalidate)
  const state = useRef({ x: 0, y: 0, visible: true, elapsed: 0, frames: 0 })

  useEffect(() => {
    const s = state.current
    const wake = () => {
      if (s.visible && !document.hidden) invalidate()
    }
    const onPointer = (e: PointerEvent) => {
      s.x = e.clientX / window.innerWidth - 0.5
      s.y = e.clientY / window.innerHeight - 0.5
      wake()
    }
    const observer = new IntersectionObserver(([entry]) => {
      s.visible = entry.isIntersecting
      wake()
    })
    if (host.current) observer.observe(host.current)
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('scroll', wake, { passive: true })
    document.addEventListener('visibilitychange', wake)
    wake()
    return () => {
      observer.disconnect()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', wake)
      document.removeEventListener('visibilitychange', wake)
    }
  }, [host, invalidate])

  useFrame((_, delta) => {
    const s = state.current
    const g = group.current
    if (!g || !s.visible || document.hidden) return
    const step = Math.min(delta, 1 / 30)
    s.elapsed += step
    s.frames += 1
    onFrame(s.frames)
    const intro = Math.min(s.elapsed / INTRO_SECONDS, 1)
    const targetY = s.x * 0.9 + window.scrollY * 0.004 - (1 - intro) ** 3 * 1.6
    const targetX = s.y * 0.6 + window.scrollY * 0.0015 + 0.25
    const ease = 1 - Math.exp(-step * 7)
    g.rotation.y += (targetY - g.rotation.y) * ease
    g.rotation.x += (targetX - g.rotation.x) * ease
    if (intro < 1 || Math.abs(targetY - g.rotation.y) + Math.abs(targetX - g.rotation.x) > 0.002) invalidate()
  })

  return (
    <group ref={group}>
      <mesh>
        <torusKnotGeometry args={[1.05, 0.3, 160, 24]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.65} roughness={0.28} />
      </mesh>
      <mesh rotation={[0.6, 0.3, 0]}>
        <icosahedronGeometry args={[2.05, 1]} />
        <meshBasicMaterial color="#7C8DA6" wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  )
}

export default function GoldScene() {
  const host = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  return (
    <div ref={host} className={ready ? 'scene-canvas is-ready' : 'scene-canvas'}>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
        camera={{ position: [0, 0, 5.6], fov: 45 }}
        onCreated={() => setReady(true)}
        style={{ pointerEvents: 'none' }}
      >
        <hemisphereLight args={['#F1F5F9', '#142030', 1.4]} />
        <directionalLight position={[3, 4, 5]} intensity={2.4} color="#FFF4D0" />
        <directionalLight position={[-4, -1, 2]} intensity={1.1} color="#7C8DA6" />
        <Knot
          host={host}
          onFrame={(count) => {
            if (host.current) host.current.dataset.frames = String(count)
          }}
        />
      </Canvas>
    </div>
  )
}
