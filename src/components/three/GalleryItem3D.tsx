import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'

interface GalleryItem3DProps {
  type: 'sphere' | 'torus' | 'icosahedron' | 'octahedron' | 'cube' | 'cylinder'
  color: string
}

export function GalleryItem3D({ type, color }: GalleryItem3DProps) {
  const meshRef = useRef<Mesh>(null!)

  useFrame((_state, delta) => {
    meshRef.current.rotation.x += delta * 0.3
    meshRef.current.rotation.y += delta * 0.5
  })

  const geometry = useMemo(() => {
    switch (type) {
      case 'torus': return <torusGeometry args={[0.7, 0.25, 32, 64]} />
      case 'icosahedron': return <icosahedronGeometry args={[0.8, 0]} />
      case 'octahedron': return <octahedronGeometry args={[0.8, 0]} />
      case 'cube': return <boxGeometry args={[1.2, 1.2, 1.2]} />
      case 'cylinder': return <cylinderGeometry args={[0.5, 0.5, 1.4, 32]} />
      default: return <sphereGeometry args={[0.8, 32, 32]} />
    }
  }, [type])

  return (
    <mesh ref={meshRef}>
      {geometry}
      <meshPhysicalMaterial
        color={color}
        transmission={0.6}
        thickness={0.5}
        roughness={0.05}
        metalness={0.1}
        ior={1.5}
        transparent
        opacity={0.85}
      />
    </mesh>
  )
}
