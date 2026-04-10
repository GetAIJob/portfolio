import { cn } from '@/lib/cn'

interface BadgeProps {
  children: React.ReactNode
  className?: string
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block px-3 py-1 rounded-full',
        'bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]',
        'text-[#a3a3a3] text-xs tracking-wider uppercase',
        className
      )}
    >
      {children}
    </span>
  )
}
