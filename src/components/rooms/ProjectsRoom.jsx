import { useState, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
  motion, AnimatePresence, useScroll, useVelocity,
  useTransform, useSpring, useAnimationFrame, useMotionValue
} from 'framer-motion'
import { ExternalLink, ChevronLeft, ChevronRight, Layers, Sparkles, X, Paperclip } from 'lucide-react'
import { projectsData } from '../../data/portfolioData'
import ProjectVisual from '../visuals/ProjectVisual'
import TiltCard4D from '../effects/TiltCard4D'

const categories = ['All', 'Full Stack & E-Commerce', 'Frontend & UI', 'Web Apps', 'CMS & SEO']

function SketchGear({ size = 64, color = '#b0824d', className = '', reverse = false, impulse = 0 }) {
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 120, damping: 24 })
  const scrollBoost = useTransform(smoothVelocity, [-1200, 1200], [-180, 180])
  const rotation = useMotionValue(0)

  useAnimationFrame((_, delta) => {
    const dir = reverse ? -1 : 1
    const baseSpeed = 0.014 * dir
    const velBoost = scrollBoost.get() * 0.0008 * dir
    rotation.set(rotation.get() + (baseSpeed + velBoost) * delta)
  })

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={`blueprint-gear ${className}`}
      style={{ rotate: rotation }}
      animate={{ scale: impulse % 2 === 0 ? 1 : [1, 1.06, 1] }}
      transition={{ duration: 0.35 }}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="20" fill={color} stroke="#2b2118" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="9" fill="#f7f2e7" stroke="#2b2118" strokeWidth="2.5" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <rect
          key={deg}
          x="28"
          y="4"
          width="8"
          height="10"
          rx="1.5"
          fill={color}
          stroke="#2b2118"
          strokeWidth="2"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
    </motion.svg>
  )
}

export default function ProjectsRoom() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedId, setSelectedId] = useState(projectsData[0].id)
  const [expanded, setExpanded] = useState(false)
  const [gearImpulse, setGearImpulse] = useState(0)
  const blueprintRef = useRef(null)

  const filtered = activeCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory)

  const selectedProject = projectsData.find((p) => p.id === selectedId) || projectsData[0]
  const currentIdx = projectsData.findIndex((p) => p.id === selectedProject.id)

  const selectAndFocus = (id) => {
    setSelectedId(id)
    setGearImpulse((n) => n + 1)
    blueprintRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  const stepProject = (dir) => {
    const nextIdx = (currentIdx + dir + projectsData.length) % projectsData.length
    setSelectedId(projectsData[nextIdx].id)
    setGearImpulse((n) => n + 1)
  }

  return (
    <div className="room-projects sketch-projects-page animate-room-enter">
      <div className="projects-header-row">
        <div className="room-header-block">
          <div className="room-eyebrow">CHAPTER 03 · DIGITAL PRODUCT EXHIBITION</div>
          <h1 className="room-heading sketch-projects-heading">
            Interactive <span>Project Studio</span>
          </h1>
          <p className="room-lead sketch-projects-lead">
            Explore {projectsData.length} curated digital products. Select any exhibition piece to inspect its live architecture, stack, and interactive preview.
          </p>
        </div>

        {/* Detailed Hand-Sketched Hot Coffee Mug with Slow Rising Steam */}
        <div className="studio-coffee-corner" aria-hidden="true">
          <svg width="128" height="122" viewBox="0 0 128 122">
            <circle cx="58" cy="96" r="36" fill="none" stroke="rgba(140, 90, 53, 0.18)" strokeWidth="4" />
            <ellipse cx="58" cy="99" rx="30" ry="8" fill="rgba(43, 33, 24, 0.1)" />
            <path d="M84 106 L118 86" stroke="#2b2118" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="118" cy="85" rx="6" ry="3.5" transform="rotate(-28 118 85)" fill="#e2d5be" stroke="#2b2118" strokeWidth="1.8" />
            <path d="M82 54 Q102 54 102 70 Q102 86 80 86" fill="none" stroke="#2b2118" strokeWidth="3" />
            <path d="M82 59 Q95 59 95 70 Q95 81 80 81" fill="none" stroke="#fbf3e2" strokeWidth="2.5" />
            <path d="M30 46 L84 46 L79 94 Q57 104 35 94 Z" fill="#fbf3e2" stroke="#2b2118" strokeWidth="2.5" />
            <path d="M36 56 L39 88" stroke="rgba(43, 33, 24, 0.18)" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="57" cy="46" rx="27" ry="8" fill="#5c3a21" stroke="#2b2118" strokeWidth="2.4" />
            <ellipse cx="53" cy="45" rx="14" ry="3.5" fill="rgba(222, 184, 135, 0.28)" />
            <motion.path
              d="M44 36 Q38 26 45 18 Q51 11 45 3"
              fill="none"
              stroke="#7c4a2d"
              strokeWidth="2"
              strokeLinecap="round"
              animate={{ opacity: [0.15, 0.55, 0.15], y: [4, -5, -10] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M58 34 Q64 24 57 15 Q51 8 58 1"
              fill="none"
              stroke="#7c4a2d"
              strokeWidth="2"
              strokeLinecap="round"
              animate={{ opacity: [0.1, 0.5, 0.1], y: [5, -6, -12] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
            />
            <motion.path
              d="M70 37 Q75 27 69 19 Q64 12 70 5"
              fill="none"
              stroke="#7c4a2d"
              strokeWidth="1.8"
              strokeLinecap="round"
              animate={{ opacity: [0.12, 0.45, 0.12], y: [4, -4, -9] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 2.3 }}
            />
          </svg>
        </div>
      </div>

      {/* Featured Blueprint Board with Interlocking Scroll-Reactive Cogwheels */}
      <section ref={blueprintRef} className="blueprint-board">
        <span className="tape-corner tc-tl" aria-hidden="true" />
        <span className="tape-corner tc-tr" aria-hidden="true" />
        <span className="tape-corner tc-bl" aria-hidden="true" />
        <span className="tape-corner tc-br" aria-hidden="true" />

        <SketchGear size={68} color="#c5975c" className="gear-left-top" impulse={gearImpulse} />
        <SketchGear size={46} color="#8c5a35" className="gear-left-bot" reverse impulse={gearImpulse} />
        <SketchGear size={62} color="#b0824d" className="gear-right-bot" reverse impulse={gearImpulse} />

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedProject.id}
            className="blueprint-inner-grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: 'spring', stiffness: 160, damping: 18 }}
          >
            <div className="blueprint-visual-col">
              <ProjectVisual project={selectedProject} variant="showcase" />
            </div>

            <div className="blueprint-info-col">
              <div className="blueprint-meta-row">
                <span className="blueprint-exhibit-tag">
                  EXHIBIT 0{currentIdx + 1} / 0{projectsData.length} — {selectedProject.name}
                </span>
                <span className="blueprint-cat-label">{selectedProject.category}</span>
              </div>

              <h2 className="blueprint-title">{selectedProject.name}</h2>
              <div className="blueprint-tagline">{selectedProject.tagline}</div>
              <p className="blueprint-desc">{selectedProject.desc}</p>

              <ul className="blueprint-highlights">
                {selectedProject.highlights.map((item, idx) => (
                  <li key={idx}>
                    <Sparkles size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="blueprint-stack">
                {selectedProject.stack.map((tech, ti) => (
                  <span key={ti} className="blueprint-tech-stamp">{tech}</span>
                ))}
              </div>

              <div className="blueprint-actions">
                <motion.button
                  type="button"
                  className="sketch-inspect-btn"
                  onClick={() => setExpanded(true)}
                  whileTap={{ scale: 0.97, y: 2 }}
                >
                  <Layers size={15} />
                  <span>Inspect Blueprint / Live Preview →</span>
                </motion.button>

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hud-pill-btn"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={14} />
                  </a>
                )}

                <div className="blueprint-stepper">
                  <motion.button
                    type="button"
                    className="step-square-btn"
                    onClick={() => stepProject(-1)}
                    whileTap={{ scale: 0.94 }}
                    aria-label="Previous project"
                  >
                    <ChevronLeft size={16} />
                  </motion.button>
                  <motion.button
                    type="button"
                    className="step-square-btn"
                    onClick={() => stepProject(1)}
                    whileTap={{ scale: 0.94 }}
                    aria-label="Next project"
                  >
                    <ChevronRight size={16} />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Tactile Typewriter Filter Keys with layoutId */}
      <div className="sketch-filter-tabs">
        {categories.map((cat) => {
          const isActive = activeCategory === cat
          return (
            <button
              key={cat}
              type="button"
              className={`sketch-filter-tab ${isActive ? 'active' : ''}`}
              style={{ position: 'relative' }}
              onClick={() => setActiveCategory(cat)}
            >
              {isActive && (
                <motion.span
                  layoutId="projectFilterKey"
                  className="filter-tab-active-bg"
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                />
              )}
              <span style={{ position: 'relative', zIndex: 1 }}>{cat}</span>
            </button>
          )
        })}
      </div>

      {/* Pinned 4D Tilt Project Cards */}
      <div className="sketch-projects-grid">
        {filtered.map((project, idx) => {
          const isSelected = project.id === selectedProject.id
          return (
            <TiltCard4D
              key={project.id}
              as="button"
              type="button"
              className={`sketch-project-card ${isSelected ? 'is-selected' : ''}`}
              style={{ '--card-rot': `${idx % 2 === 0 ? -0.9 : 0.8}deg` }}
              maxTilt={5}
              liftZ={18}
              onClick={() => selectAndFocus(project.id)}
            >
              <span className="pushpin pin-red" aria-hidden="true" />
              <Paperclip size={15} className="cert-paperclip" aria-hidden="true" />

              <div className="sketch-card-media">
                <ProjectVisual project={project} variant="card" />
              </div>

              <div className="sketch-card-body">
                <div className="sketch-card-top">
                  <strong>{project.name}</strong>
                  <span className="sketch-stamp-tag">{project.status}</span>
                </div>
                <p>{project.tagline}</p>
              </div>
            </TiltCard4D>
          )
        })}
      </div>

      {/* Fullscreen Blueprint Modal in Document Body Portal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {expanded && (
            <motion.div
              className="unpin-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExpanded(false)}
            >
              <motion.div
                className="blueprint-modal-panel"
                initial={{ y: -24, scale: 0.92, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                exit={{ y: -20, scale: 0.94, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="unpin-close-x"
                  onClick={() => setExpanded(false)}
                  aria-label="Close blueprint modal"
                >
                  <X size={16} />
                </button>

                <ProjectVisual project={selectedProject} variant="showcase" />

                <div className="modal-details-row">
                  <div>
                    <h3>{selectedProject.name}</h3>
                    <p>{selectedProject.desc}</p>
                  </div>
                  {selectedProject.liveUrl && (
                    <a href={selectedProject.liveUrl} target="_blank" rel="noreferrer" className="sketch-inspect-btn">
                      <span>Launch Live Demo</span>
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  )
}
