import { useEffect, useRef } from 'react'

export function Cursor() {
  const outerRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: -100, y: -100 })
  const outerPos = useRef({ x: -100, y: -100 })

  useEffect(() => {
    // Hide on mobile
    if (window.innerWidth < 768) return

    const handleMouseMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const cursorEl = target.closest('[data-cursor="pointer"]')
      if (outerRef.current) {
        if (cursorEl) {
          outerRef.current.style.transform = `translate(-50%, -50%) scale(1.5)`
          outerRef.current.style.borderColor = 'rgba(200, 169, 126, 0.8)'
        } else {
          outerRef.current.style.transform = 'translate(-50%, -50%) scale(1)'
          outerRef.current.style.borderColor = 'rgba(255, 255, 255, 0.4)'
        }
      }
    }

    let rafId: number
    const animate = () => {
      outerPos.current.x += (pos.current.x - outerPos.current.x) * 0.12
      outerPos.current.y += (pos.current.y - outerPos.current.y) * 0.12

      if (innerRef.current) {
        innerRef.current.style.left = `${pos.current.x}px`
        innerRef.current.style.top = `${pos.current.y}px`
      }
      if (outerRef.current) {
        outerRef.current.style.left = `${outerPos.current.x}px`
        outerRef.current.style.top = `${outerPos.current.y}px`
      }

      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseover', handleMouseOver, { passive: true })
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      {/* Outer ring */}
      <div
        ref={outerRef}
        className="fixed pointer-events-none z-[9999] hidden md:block"
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.4)',
          transform: 'translate(-50%, -50%)',
          transition: 'transform 300ms ease, border-color 300ms ease',
          left: -100,
          top: -100,
        }}
      />
      {/* Inner dot */}
      <div
        ref={innerRef}
        className="fixed pointer-events-none z-[9999] hidden md:block"
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: '#c8a97e',
          transform: 'translate(-50%, -50%)',
          left: -100,
          top: -100,
        }}
      />
    </>
  )
}
