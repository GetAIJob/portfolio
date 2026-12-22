import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react'

// The only import of the 3D stack: nothing in the entry chunk may import three or @react-three/*.
const GoldScene = lazy(() => import('./GoldScene'))

class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function canRender3d() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return false
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return !!gl
}

const SMALL = '(max-width: 767px)'
const INTERACTIONS = ['pointerdown', 'keydown', 'touchstart', 'scroll'] as const

/**
 * Server and first client render output the empty box (same size as the canvas), so hydration matches and CLS is 0.
 * Wide screens load the scene when the browser is idle after the first paint; small screens wait for the first
 * interaction, because starting WebGL during load costs too much main-thread time on phones.
 */
export function SceneSlot() {
  const [load, setLoad] = useState(false)

  useEffect(() => {
    if (!canRender3d()) return
    let idle = 0
    let timer = 0
    let frame = 0
    const start = () => setLoad(true)
    const remove = () => INTERACTIONS.forEach((e) => window.removeEventListener(e, onFirst))
    const onFirst = () => {
      remove()
      start()
    }
    if (window.matchMedia(SMALL).matches) {
      INTERACTIONS.forEach((e) => window.addEventListener(e, onFirst, { passive: true }))
    } else {
      frame = requestAnimationFrame(() => {
        if (window.requestIdleCallback) idle = window.requestIdleCallback(start, { timeout: 2500 })
        else timer = window.setTimeout(start, 1200)
      })
    }
    return () => {
      remove()
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      if (idle) window.cancelIdleCallback(idle)
    }
  }, [])

  return (
    <div className="scene" aria-hidden="true">
      {load && (
        <Quiet>
          <Suspense fallback={null}>
            <GoldScene />
          </Suspense>
        </Quiet>
      )}
    </div>
  )
}
