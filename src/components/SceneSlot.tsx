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

/**
 * Server and first client render output the empty box (same size as the canvas), so hydration matches and CLS is 0.
 * The scene is requested when the browser is idle after the first paint.
 */
export function SceneSlot() {
  const [load, setLoad] = useState(false)

  useEffect(() => {
    if (!canRender3d()) return
    let idle = 0
    let timer = 0
    let frame = 0
    const start = () => setLoad(true)
    frame = requestAnimationFrame(() => {
      if (window.requestIdleCallback) idle = window.requestIdleCallback(start, { timeout: 2500 })
      else timer = window.setTimeout(start, 1200)
    })
    return () => {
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
