import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react'

import { cx } from '../lib/cx'

let poweredOn = false

/** The CRT glass: glow, scanlines, vignette, a slow band and a pointer glare. */
export function Tube({ children, className, contentClassName }: { children: ReactNode; className?: string; contentClassName?: string }) {
  // The power-on sweep plays once per page load, not on every route change.
  const first = !poweredOn
  useEffect(() => {
    poweredOn = true
  }, [])

  // The highlight follows a mouse across the glass; touch devices skip it.
  const glass = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const track = (e: PointerEvent<HTMLDivElement>) => {
    const el = glass.current
    if (!el || e.pointerType !== 'mouse') return
    const box = el.getBoundingClientRect()
    const x = ((e.clientX - box.left) / box.width) * 100
    const y = ((e.clientY - box.top) / box.height) * 100
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty('--mx', `${x.toFixed(2)}%`)
      el.style.setProperty('--my', `${y.toFixed(2)}%`)
    })
  }

  return (
    <div ref={glass} onPointerMove={track} className={cx('tube phosphor text-ph', className)}>
      <div className={cx('tube-content flicker', first && 'power-on', contentClassName)}>{children}</div>
      <div className="tube-layer tube-glare" aria-hidden="true" data-motion="decor" />
      <div className="tube-layer tube-scanlines" aria-hidden="true" />
      <div className="tube-layer tube-band" aria-hidden="true" data-motion="decor" />
      <div className="tube-layer tube-vignette" aria-hidden="true" />
    </div>
  )
}
