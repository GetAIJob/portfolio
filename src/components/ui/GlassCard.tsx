import { useState } from 'react'
import { cn } from '@/lib/cn'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: string
}

export function GlassCard({ children, className, glowColor }: GlassCardProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={cn(
        'relative rounded-2xl overflow-hidden',
        'backdrop-blur-md border transition-all duration-500',
        'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.06)]',
        hovered ? 'bg-[rgba(255,255,255,0.08)] scale-[1.01]' : '',
        className
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {glowColor && hovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${glowColor}20 0%, transparent 70%)`,
          }}
        />
      )}
      {children}
    </div>
  )
}
