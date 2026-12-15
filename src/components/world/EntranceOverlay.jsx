import { Link } from 'react-router-dom'
import { ArrowRight, FileText, Sparkles, Paperclip } from 'lucide-react'
import { profileData, projectsData } from '../../data/portfolioData'

export default function EntranceOverlay({ onEnter, isEntering }) {
  const pinnedNotes = projectsData.slice(0, 3)

  return (
    <div className={`entrance-overlay sketch-entrance ${isEntering ? 'is-leaving' : ''}`}>
      {/* Top Taped Labels */}
      <div className="entrance-top-bar">
        <div className="sketch-top-left">
          <div className="sketch-taped-label">
            <span className="tape-strip" aria-hidden="true" />
            <span className="hp-status-dot" />
            <span>{profileData.location} · {profileData.currentCompany}</span>
          </div>

          <div className="sketch-hp-badge">
            <div className="sketch-hp-circle">
              <strong>HP</strong>
              <small>MERN · AI</small>
            </div>
            <span className="sketch-online-tag">● ONLINE</span>
          </div>
        </div>

        <div className="entrance-quick-links">
          <Link to="/resume" className="hud-pill-btn sketch-btn">
            <FileText size={14} />
            <span>1-Page Resume</span>
          </Link>
          <Link to="/hire-me" className="hud-pill-btn hud-pill-accent sketch-btn-accent">
            <Sparkles size={14} />
            <span>Hire Me</span>
          </Link>
        </div>
      </div>

      {/* Right-Side Pinned Paper Notes */}
      <div className="sketch-pinned-notes" aria-hidden="true">
        {pinnedNotes.map((project, idx) => (
          <div
            key={project.id}
            className="sketch-paper-note"
            style={{ '--note-rot': `${idx % 2 === 0 ? -1.8 : 1.5}deg` }}
          >
            <Paperclip size={15} className="note-paperclip" />
            <div className="note-title">{project.name}</div>
            <div className="note-sub">{project.status}</div>
          </div>
        ))}
      </div>

      {/* Center Aged Parchment Paper Banner */}
      <div className="entrance-center sketch-parchment-card">
        <div className="tape-strip tape-center" aria-hidden="true" />
        <div className="entrance-eyebrow">✎ INTERACTIVE 3D PORTFOLIO WORLD</div>
        <h1 className="entrance-title sketch-hand-title">{profileData.name}</h1>
        <p className="entrance-role">{profileData.designation}</p>
        <button
          type="button"
          className="enter-world-btn sketch-enter-btn"
          onClick={onEnter}
          disabled={isEntering}
        >
          <span>{isEntering ? 'Opening Sketchbook...' : 'Enter My World'}</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
