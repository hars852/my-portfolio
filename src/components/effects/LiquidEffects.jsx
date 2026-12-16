import { useEffect, useRef, useState } from 'react'

/**
 * Provides global SVG liquid turbulence filter, smooth liquid cursor follower,
 * and organic blob-morphing room transition curtain.
 */
export function LiquidSvgFilters() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
      <defs>
        <filter id="liquid-distortion">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.014 0.022"
            numOctaves="2"
            result="noise"
            seed="3"
          >
            <animate
              attributeName="baseFrequency"
              dur="9s"
              values="0.012 0.02;0.022 0.014;0.012 0.02"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  )
}

export function LiquidCursor() {
  const outerRef = useRef(null)
  const innerRef = useRef(null)
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return !isTouch && !reduced
  })
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const target = { ...pos }
    let rafId = 0

    const onMove = (e) => {
      target.x = e.clientX
      target.y = e.clientY
      setVisible(true)
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`
      }
      const el = e.target?.closest?.('a, button, input, textarea, select, label, [role="button"], [data-cursor="interactive"]')
      setHovering(Boolean(el))
    }

    const onLeave = () => setVisible(false)

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.16
      pos.y += (target.y - pos.y) * 0.16
      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      }
      rafId = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('blur', onLeave)
    rafId = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('blur', onLeave)
      cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={outerRef}
        className={`liquid-cursor-outer ${hovering ? 'is-hovering' : ''} ${visible ? 'is-visible' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={innerRef}
        className={`liquid-cursor-inner ${hovering ? 'is-hovering' : ''} ${visible ? 'is-visible' : ''}`}
        aria-hidden="true"
      />
    </>
  )
}

export function LiquidTransition({ active, accent = '#8b5e3c', label = '' }) {
  if (!active) return null

  return (
    <div className="liquid-transition-overlay" style={{ '--lt-accent': accent }} aria-hidden="true">
      <div className="liquid-blob-wave wave-1" />
      <div className="liquid-blob-wave wave-2" />
      {label && <div className="liquid-transition-label">{label}</div>}
    </div>
  )
}
