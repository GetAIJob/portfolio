import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { FloatingObjects } from './FloatingObjects'
import { ParticleField } from './ParticleField'

interface SceneProps {
  mousePosition: { normalizedX: number; normalizedY: number }
}

export function Scene({ mousePosition }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.2} color="#ffffff" />
        <pointLight position={[5, 5, 3]} intensity={1.5} color="#c8a97e" />
        <pointLight position={[-5, -3, 2]} intensity={0.8} color="#ffffff" />
        <pointLight position={[0, 6, -2]} intensity={0.6} color="#e0c9a6" />
        <Environment files="/hdri/dikhololo_night_1k.hdr" />
        <FloatingObjects mousePosition={mousePosition} />
        <ParticleField />
      </Suspense>
    </Canvas>
  )
}
