import { Link } from 'react-router-dom'
import {
  ArrowLeft, Compass, FileText, Sparkles, Paperclip,
  ChevronUp, ChevronDown
} from 'lucide-react'
import { doorsData, profileData } from '../../data/portfolioData'
import TiltCard4D from '../effects/TiltCard4D'

function DoorPolaroidIllustration({ doorId }) {
  if (doorId === 'about') {
    return (
      <svg viewBox="0 0 220 130" className="polaroid-door-svg" aria-hidden="true">
        <rect width="220" height="130" fill="#dfc49c" />
        {[25, 50, 75, 145, 170, 195].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="130" stroke="rgba(43,33,24,0.22)" strokeWidth="1.5" />
        ))}
        <rect x="74" y="14" width="72" height="116" fill="#9c6a3e" stroke="#2b2118" strokeWidth="2.5" />
        <rect x="82" y="22" width="56" height="108" fill="#b6814e" stroke="#2b2118" strokeWidth="2" />
        <rect x="96" y="34" width="28" height="26" fill="#e8f1f5" stroke="#2b2118" strokeWidth="2" />
        <circle cx="130" cy="78" r="3.5" fill="#d4af37" stroke="#2b2118" strokeWidth="1.5" />
      </svg>
    )
  }

  if (doorId === 'education') {
    return (
      <svg viewBox="0 0 220 130" className="polaroid-door-svg" aria-hidden="true">
        <rect width="220" height="130" fill="#e6edf0" />
        <path d="M 70 130 L 70 54 A 40 40 0 0 1 150 54 L 150 130 Z" fill="#d9cbb8" stroke="#2b2118" strokeWidth="2.5" />
        <path d="M 80 130 L 80 58 A 30 30 0 0 1 140 58 L 140 130 Z" fill="#b6814e" stroke="#2b2118" strokeWidth="2" />
        <rect x="98" y="48" width="24" height="16" rx="2" fill="#fbf3e2" stroke="#2b2118" strokeWidth="1.8" />
        <text x="110" y="60" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#2b2118">02</text>
      </svg>
    )
  }

  if (doorId === 'projects') {
    return (
      <svg viewBox="0 0 220 130" className="polaroid-door-svg" aria-hidden="true">
        <rect width="220" height="130" fill="#ede0c4" />
        <rect x="64" y="16" width="92" height="114" fill="#8c5a35" stroke="#2b2118" strokeWidth="2.5" />
        <rect x="70" y="22" width="39" height="108" fill="#b6814e" stroke="#2b2118" strokeWidth="2" />
        <rect x="111" y="22" width="39" height="108" fill="#b6814e" stroke="#2b2118" strokeWidth="2" />
        <circle cx="90" cy="68" r="10" fill="#d4af37" stroke="#2b2118" strokeWidth="1.8" />
        <circle cx="130" cy="68" r="10" fill="#d4af37" stroke="#2b2118" strokeWidth="1.8" />
      </svg>
    )
  }

  if (doorId === 'experience') {
    return (
      <svg viewBox="0 0 220 130" className="polaroid-door-svg" aria-hidden="true">
        <rect width="220" height="130" fill="#3b5a73" />
        <rect x="76" y="16" width="68" height="114" fill="#cbb79b" stroke="#2b2118" strokeWidth="2.5" />
        <rect x="98" y="42" width="24" height="16" rx="2" fill="#fbf3e2" stroke="#2b2118" strokeWidth="1.8" />
        <text x="110" y="54" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#2b2118">04</text>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 220 130" className="polaroid-door-svg" aria-hidden="true">
      <rect width="220" height="130" fill="#ebdfd0" />
      <rect x="76" y="16" width="68" height="114" fill="#9c6a44" stroke="#2b2118" strokeWidth="2.5" />
      <rect x="98" y="42" width="24" height="16" rx="2" fill="#fbf3e2" stroke="#2b2118" strokeWidth="1.8" />
      <text x="110" y="54" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#2b2118">05</text>
    </svg>
  )
}

export default function CorridorHUD({
  corridorProgress,
  hoveredDoorId,
  openingDoorId,
  webglSupported,
  onSelectDoor,
  onHoverDoor,
  onJumpProgress,
  onBackToEntrance,
}) {
  const activeIndex = Math.min(
    doorsData.length - 1,
    Math.max(0, Math.round(corridorProgress * (doorsData.length - 1)))
  )

  return (
    <div className={`corridor-hud ${!webglSupported ? 'sketch-chapters-overlay' : ''}`}>
      {/* Top Taped Navigation */}
      <header className="corridor-topbar">
        <button type="button" className="hud-pill-btn" onClick={onBackToEntrance}>
          <ArrowLeft size={14} />
          <span>Entrance</span>
        </button>

        <div className="corridor-status">
          <Compass size={15} className="spin-slow" />
          <span>
            {webglSupported
              ? 'Scroll or click any 3D door to enter'
              : 'Select any chapter door to enter'}
          </span>
        </div>

        <div className="corridor-top-actions">
          <Link to="/resume" className="hud-pill-btn">
            <FileText size={14} />
            <span>Resume</span>
          </Link>
          <Link to="/hire-me" className="hud-pill-btn hud-pill-accent">
            <Sparkles size={14} />
            <span>Hire Me</span>
          </Link>
        </div>
      </header>

      {/* Mobile / Fallback Polaroid Doors Grid */}
      {!webglSupported && (
        <section className="chapters-board-wrap">
          <div className="chapters-heading">
            <h1>{profileData.name} — Chapters</h1>
            <p>Choose a door below to explore each interactive room.</p>
          </div>
          <div className="polaroid-doors-grid">
            {doorsData.map((door, idx) => (
              <TiltCard4D
                key={door.id}
                as="button"
                type="button"
                className={`polaroid-door-card ${openingDoorId === door.id ? 'is-opening' : ''}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                onClick={() => onSelectDoor(door.id)}
              >
                <div className="polaroid-door-art">
                  <DoorPolaroidIllustration doorId={door.id} />
                </div>
                <div className="polaroid-door-caption">
                  <span className="caption-meta">{door.number} · {door.subtitle.toUpperCase()} —</span>
                  <h3>{door.title}</h3>
                  <p>{door.tagline}.</p>
                </div>
              </TiltCard4D>
            ))}
          </div>
        </section>
      )}

      {/* Desktop 3D Corridor Bottom Paperclip Tab Dock */}
      {webglSupported && (
        <div className="corridor-dock-wrap">
          <div className="corridor-step-arrows">
            <button
              type="button"
              className="step-arrow-btn"
              onClick={() => onJumpProgress(Math.max(0, corridorProgress - 0.25))}
              aria-label="Move backward in corridor"
              title="Previous door"
            >
              <ChevronUp size={16} />
            </button>
            <button
              type="button"
              className="step-arrow-btn"
              onClick={() => onJumpProgress(Math.min(1, corridorProgress + 0.25))}
              aria-label="Move forward in corridor"
              title="Next door"
            >
              <ChevronDown size={16} />
            </button>
          </div>

          <nav className="corridor-dock sketch-paperclip-dock" aria-label="Portfolio Rooms">
            <Paperclip size={16} className="dock-clip-left" aria-hidden="true" />
            <Paperclip size={16} className="dock-clip-right" aria-hidden="true" />
            {doorsData.map((door, idx) => {
              const isActive = idx === activeIndex
              const isHovered = hoveredDoorId === door.id
              const isOpening = openingDoorId === door.id
              return (
                <button
                  key={door.id}
                  type="button"
                  className={`dock-door-btn ${isActive ? 'is-near' : ''} ${isHovered ? 'is-hovered' : ''} ${isOpening ? 'is-opening' : ''}`}
                  onMouseEnter={() => onHoverDoor(door.id)}
                  onMouseLeave={() => onHoverDoor(null)}
                  onClick={() => onSelectDoor(door.id)}
                >
                  <span className="dock-door-num">{door.number}</span>
                  <span className="dock-door-meta">
                    <strong>{door.number} • {door.subtitle}</strong>
                    <small>{door.tagline}</small>
                  </span>
                </button>
              )
            })}
          </nav>
        </div>
      )}
    </div>
  )
}
