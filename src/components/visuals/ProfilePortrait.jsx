import { useState } from 'react'
import { profileData } from '../../data/portfolioData'

/**
 * Renders Harsh's personal photograph if placed in /public/assets/profile.jpg,
 * or a bespoke liquid-glass architectural portrait emblem with orbital telemetry.
 */
export default function ProfilePortrait({ size = 'md', className = '' }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className={`hp-portrait hp-portrait-${size} ${className}`}>
      <div className="hp-portrait-glow" aria-hidden="true" />
      <div className="hp-portrait-orbit hp-orbit-outer" aria-hidden="true" />
      <div className="hp-portrait-orbit hp-orbit-inner" aria-hidden="true" />

      <div className="hp-portrait-frame">
        {!imgError ? (
          <img
            src="/assets/profile.jpg"
            alt={profileData.name}
            className="hp-portrait-img"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="hp-portrait-synthetic" aria-label={profileData.name}>
            <div className="hp-portrait-grid" aria-hidden="true" />
            <div className="hp-portrait-monogram">
              <span>HP</span>
            </div>
            <div className="hp-portrait-scanline" aria-hidden="true" />
            <div className="hp-portrait-meta">
              <span className="hp-portrait-chip">MERN · AI</span>
            </div>
          </div>
        )}
      </div>

      <div className="hp-portrait-status" title="Available for Hire">
        <span className="hp-status-dot" />
        <span>ONLINE</span>
      </div>
    </div>
  )
}
