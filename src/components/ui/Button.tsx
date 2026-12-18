import { cn } from '@/lib/cn'
import { ArrowRight } from 'lucide-react'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'ghost'
  className?: string
  href?: string
  target?: string
  rel?: string
  onClick?: () => void
  showArrow?: boolean
  'data-cursor'?: string
}

export function Button({
  children,
  variant = 'primary',
  className,
  href,
  target,
  rel,
  onClick,
  showArrow = false,
  'data-cursor': dataCursor,
}: ButtonProps) {
  const base =
    'inline-flex items-center gap-2 text-sm font-medium tracking-wide uppercase px-6 py-3 transition-all duration-300 cursor-pointer select-none'

  const variants = {
    primary:
      'bg-[#c8a97e] text-[#050505] hover:bg-[#e0c9a6] rounded-sm',
    ghost:
      'bg-transparent border border-[rgba(255,255,255,0.06)] text-[#f5f5f5] hover:bg-[rgba(255,255,255,0.08)] rounded-sm',
  }

  const classes = cn(base, variants[variant], className)

  const inner = (
    <>
      {children}
      {showArrow && (
        <ArrowRight
          size={14}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={cn(classes, 'group')}
        data-cursor={dataCursor}
      >
        {inner}
      </a>
    )
  }

  return (
    <button
      onClick={onClick}
      className={cn(classes, 'group')}
      data-cursor={dataCursor}
    >
      {inner}
    </button>
  )
}
