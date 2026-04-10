export interface PortfolioItem {
  id: string
  title: string
  subtitle: string
  description: string
  category: string
  image: string
  color: string
  year: string
  tags: string[]
  object3D?: 'sphere' | 'torus' | 'icosahedron' | 'octahedron' | 'cube' | 'cylinder'
}
