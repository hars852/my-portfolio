import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, FileText, Sparkles, Paperclip } from 'lucide-react'
import { profileData, projectsData } from '../../data/portfolioData'

export default function EntranceOverlay({ onEnter, isEntering }) {
  const pinnedNotes = projectsData.slice(0, 3)

  return (
    <div className={`entrance-overlay sketch-entrance ${isEntering ? 'is-leaving' : ''}`}>
      {/* Top Taped Labels */}
      <div className="entrance-top-bar">
        <div className="sketch-top-left">
          <motion.div
            className="sketch-taped-label"
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 160, damping: 18 }}
          >
            <span className="tape-strip" aria-hidden="true" />
            <span className="hp-status-dot" />
            <span>{profileData.location} · {profileData.currentCompany}</span>
          </motion.div>

          <motion.div
            className="sketch-hp-badge"
            whileHover={{ rotate: 2, scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 200, damping: 14 }}
          >
            <div className="sketch-hp-circle">
              <strong>HP</strong>
              <small>MERN · AI</small>
            </div>
            <span className="sketch-online-tag">● ONLINE</span>
          </motion.div>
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
          <motion.div
            key={project.id}
            className="sketch-paper-note"
            style={{ '--note-rot': `${idx % 2 === 0 ? -1.8 : 1.5}deg` }}
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 140, damping: 18, delay: 0.1 + idx * 0.08 }}
          >
            <Paperclip size={15} className="note-paperclip" />
            <div className="note-title">{project.name}</div>
            <div className="note-sub">{project.status}</div>
          </motion.div>
        ))}
      </div>

      {/* Mobile Centerpiece: Hand-Sketched Arched Wooden Double Doors */}
      <div
        className={`mobile-sketch-doorway ${isEntering ? 'is-opening' : ''}`}
        onClick={onEnter}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onEnter()
        }}
        aria-label="Tap door to open interactive portfolio"
      >
        <div className="mobile-door-arch">
          <span className="mobile-door-banner">PORTAL TO INTERACTIVE WORLD</span>
        </div>
        <div className="mobile-door-frame">
          <div className="mobile-door-panel mobile-door-left">
            <div className="mobile-door-grain" />
            <div className="mobile-door-handle" />
          </div>
          <div className="mobile-door-panel mobile-door-right">
            <div className="mobile-door-grain" />
            <div className="mobile-door-handle" />
          </div>
        </div>
        <span className="mobile-door-cue">Tap door to open!</span>
      </div>

      {/* Center Aged Parchment Paper Banner */}
      <motion.div
        className="entrance-center sketch-parchment-card"
        initial={{ y: 24, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 140, damping: 18 }}
      >
        <div className="tape-strip tape-center" aria-hidden="true" />
        <div className="entrance-eyebrow">✎ INTERACTIVE 3D PORTFOLIO WORLD</div>
        <h1 className="entrance-title sketch-hand-title">{profileData.name}</h1>
        <p className="entrance-role">{profileData.designation}</p>
        <motion.button
          type="button"
          className="enter-world-btn sketch-enter-btn"
          onClick={onEnter}
          disabled={isEntering}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.96, y: 2 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        >
          <span>{isEntering ? 'Opening Doors...' : 'Enter My World'}</span>
          <ArrowRight size={18} />
        </motion.button>
      </motion.div>
    </div>
  )
}
