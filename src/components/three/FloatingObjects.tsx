import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Mesh } from 'three'

interface FloatingObjectProps {
  position: [number, number, number]
  scale: number
  color: string
  speed: number
  offset: number
  shape: 'sphere' | 'torus' | 'icosahedron' | 'octahedron'
}

function FloatingObject({ position, scale, color, speed, offset, shape }: FloatingObjectProps) {
  const meshRef = useRef<Mesh>(null!)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    meshRef.current.position.y = position[1] + Math.sin(t * speed + offset) * 0.3
    meshRef.current.rotation.x += 0.003
    meshRef.current.rotation.y += 0.005
  })

  const geometry = useMemo(() => {
    switch (shape) {
      case 'torus': return <torusGeometry args={[0.4, 0.15, 16, 32]} />
      case 'icosahedron': return <icosahedronGeometry args={[0.5, 0]} />
      case 'octahedron': return <octahedronGeometry args={[0.5, 0]} />
      default: return <sphereGeometry args={[0.4, 16, 16]} />
    }
  }, [shape])

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {geometry}
      <meshStandardMaterial
        color={color}
        metalness={0.9}
        roughness={0.1}
        transparent
        opacity={0.6}
      />
    </mesh>
  )
}

interface FloatingObjectsProps {
  mousePosition: { normalizedX: number; normalizedY: number }
}

export function FloatingObjects({ mousePosition }: FloatingObjectsProps) {
  const groupRef = useRef<THREE.Group>(null!)

  const objects = useMemo(() => [
    { position: [-3.5, 1.5, -1] as [number, number, number], scale: 0.3, color: '#c8a97e', speed: 0.5, offset: 0, shape: 'sphere' as const },
    { position: [3.2, -1.8, -1.5] as [number, number, number], scale: 0.25, color: '#ffffff', speed: 0.7, offset: 1.2, shape: 'torus' as const },
    { position: [-2.0, -2.5, -0.5] as [number, number, number], scale: 0.2, color: '#e0c9a6', speed: 0.4, offset: 2.4, shape: 'icosahedron' as const },
    { position: [3.8, 2.2, -2] as [number, number, number], scale: 0.35, color: '#c8a97e', speed: 0.6, offset: 0.8, shape: 'octahedron' as const },
    { position: [1.2, 2.8, -1] as [number, number, number], scale: 0.22, color: '#d4b896', speed: 0.55, offset: 3.5, shape: 'sphere' as const },
    { position: [-3.8, -0.5, -1.5] as [number, number, number], scale: 0.28, color: '#a89878', speed: 0.45, offset: 1.8, shape: 'torus' as const },
    { position: [0, -2.8, -2] as [number, number, number], scale: 0.18, color: '#ffffff', speed: 0.65, offset: 2.9, shape: 'icosahedron' as const },
  ], [])

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += (mousePosition.normalizedX * 0.05 - groupRef.current.rotation.y) * 0.05
      groupRef.current.rotation.x += (-mousePosition.normalizedY * 0.05 - groupRef.current.rotation.x) * 0.05
    }
  })

  return (
    <group ref={groupRef}>
      {objects.map((obj, i) => (
        <FloatingObject key={i} {...obj} />
      ))}
    </group>
  )
}
