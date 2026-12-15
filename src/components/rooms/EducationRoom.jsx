import { useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, Award, CheckCircle2, BookOpen, Paperclip, X } from 'lucide-react'
import { educationData, certificationsData } from '../../data/portfolioData'

function ClotheslineRope({ jiggleCount = 0 }) {
  return (
    <motion.div
      key={jiggleCount}
      className="clothesline-rope-wrap"
      initial={{ y: 0 }}
      animate={jiggleCount > 0 ? { y: [0, 5, -3, 1.5, 0] } : { y: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1000 46" preserveAspectRatio="none" className="clothesline-rope-svg">
        {/* Left Iron Wall Plate & Hook */}
        <rect x="6" y="6" width="12" height="20" rx="2" fill="#9ca3af" stroke="#2b2118" strokeWidth="2" />
        <circle cx="12" cy="11" r="2" fill="#2b2118" />
        <circle cx="12" cy="21" r="2" fill="#2b2118" />
        <path d="M 18 16 Q 10 30 14 38" fill="none" stroke="#2b2118" strokeWidth="2.5" strokeLinecap="round" />

        {/* Right Iron Wall Plate & Hook */}
        <rect x="982" y="6" width="12" height="20" rx="2" fill="#9ca3af" stroke="#2b2118" strokeWidth="2" />
        <circle cx="988" cy="11" r="2" fill="#2b2118" />
        <circle cx="988" cy="21" r="2" fill="#2b2118" />
        <path d="M 982 16 Q 990 30 986 38" fill="none" stroke="#2b2118" strokeWidth="2.5" strokeLinecap="round" />

        {/* Braided Twine Rope with Catenary Sag & Entrance Draw */}
        <motion.path
          d="M 18 15 Q 500 36 982 15"
          fill="none"
          stroke="#2b2118"
          strokeWidth="5.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        <motion.path
          d="M 18 15 Q 500 36 982 15"
          fill="none"
          stroke="#c29561"
          strokeWidth="3"
          strokeDasharray="8 4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      </svg>
    </motion.div>
  );
}

function WoodenClothespin({ className = '', isOpen = false }) {
  return (
    <motion.div
      className={`wooden-clothespin ${className}`}
      animate={isOpen ? { rotate: -18, y: -6, scale: 1.08 } : { rotate: 0, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 16 }}
      aria-hidden="true"
    >
      <svg width="26" height="46" viewBox="0 0 26 46">
        <rect x="5" y="2" width="16" height="40" rx="3" fill="#c9935b" stroke="#2b2118" strokeWidth="2" />
        <line x1="13" y1="2" x2="13" y2="42" stroke="#2b2118" strokeWidth="1.5" />
        {/* Visible Metal Spring Coil */}
        <circle cx="13" cy="19" r="4.2" fill="#cbd5e1" stroke="#2b2118" strokeWidth="1.6" />
        <rect x="3.5" y="17" width="19" height="4" rx="1" fill="#94a3b8" stroke="#2b2118" strokeWidth="1.4" />
      </svg>
    </motion.div>
  );
}

export default function EducationRoom() {
  const [inspectedCert, setInspectedCert] = useState(null)
  const [jiggleCount, setJiggleCount] = useState(0)

  const certRows = [
    certificationsData.slice(0, 3),
    certificationsData.slice(3, 6),
  ]

  const baseTilts = [-1.2, 0.8, -0.7]
  const swayDurations = [7.6, 8.6, 9.4]

  const handleClipBack = () => {
    setInspectedCert(null)
    setJiggleCount((c) => c + 1)
  }

  return (
    <div className="room-education sketch-edu-page animate-room-enter">
      <div className="room-header-block">
        <div className="room-eyebrow">
          CHAPTER 02 · ACADEMIA &amp; CREDENTIALS
        </div>
        <h1 className="room-heading sketch-edu-heading">
          Academic <span>Foundation</span>
        </h1>
        <p className="room-lead sketch-edu-lead">
          Engineering degree, computer science fundamentals, and verified
          technical specializations.
        </p>
      </div>

      {/* Taped Luggage Tags above First Clothesline */}
      <div className="edu-luggage-tags">
        <div className="luggage-tag" style={{ "--tag-rot": "-1.5deg" }}>
          <span className="luggage-hole" aria-hidden="true" />
          <GraduationCap size={15} />
          <span>B.E. Information Technology</span>
        </div>
        <div className="luggage-tag" style={{ "--tag-rot": "1.2deg" }}>
          <span className="luggage-hole" aria-hidden="true" />
          <BookOpen size={15} />
          <span>7.67 / 10 CGPA</span>
        </div>
        <div className="luggage-tag" style={{ "--tag-rot": "-0.8deg" }}>
          <span className="luggage-hole" aria-hidden="true" />
          <Award size={15} />
          <span>6 Verified Credentials</span>
        </div>
      </div>

      {/* Section 1: Main Degree Hanging from Top Clothesline */}
      <section className="clothesline-section">
        <ClotheslineRope jiggleCount={jiggleCount} />
        <div className="clothesline-degree-wrap">
          {educationData.map((edu, idx) => (
            <motion.article
              key={idx}
              className="hanging-card hanging-degree-card"
              style={{ transformOrigin: 'top center' }}
              initial={{ y: -28, opacity: 0, rotate: -1.5 }}
              animate={{
                y: [0, 1.2, -0.8, 0],
                opacity: 1,
                rotate: [-0.5, 0.5, -0.5],
              }}
              transition={{
                y: { duration: 7.5, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 8.5, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: 0.6 },
              }}
              whileHover={{
                rotate: 0.9,
                scale: 1.01,
                transition: { type: 'spring', stiffness: 65, damping: 16 },
              }}
              drag="x"
              dragConstraints={{ left: -24, right: 24 }}
              dragElastic={0.35}
              dragSnapToOrigin
            >
              <WoodenClothespin className="pin-left" />
              <WoodenClothespin className="pin-right" />

              <div className="edu-degree-inner">
                <div className="edu-card-badge sketch-edu-badge">
                  <GraduationCap size={26} />
                </div>
                <div className="edu-card-body">
                  <div className="edu-meta-top">
                    <span className="sketch-stamp-tag">{edu.period}</span>
                    <span className="sketch-stamp-tag stamp-green">
                      {edu.cgpa}
                    </span>
                  </div>
                  <h2>{edu.degree}</h2>
                  <h3>{edu.school}</h3>
                  <p>{edu.desc}</p>
                  <div className="edu-highlights-list">
                    {edu.highlights.map((h, hi) => (
                      <div key={hi} className="edu-highlight-row">
                        <CheckCircle2 size={16} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Section 2: Single Scrollable/Swipeable Clothesline Carousel */}
      <section className="edu-certs-section">
        <div className="edu-certs-header-row">
          <div className="section-sub-heading sketch-certs-heading">
            <h2>Verified Credentials &amp; Coursework</h2>
            <p>Core competencies validated across frontend, full-stack, databases, and AI workflows.</p>
          </div>
          <div className="sketch-wind-hint">
            ✎ Hover or drag cards to swing · Click any card to unpin &amp; inspect!
          </div>
        </div>

        {certRows.map((row, rowIdx) => (
          <div key={rowIdx} className="clothesline-section clothesline-row-block">
            <ClotheslineRope jiggleCount={jiggleCount} />
            <div className="clothesline-cards-row">
              {row.map((cert, i) => {
                const tilt = baseTilts[(i + rowIdx) % baseTilts.length]
                const dur = swayDurations[(i + rowIdx) % swayDurations.length]
                const isUnpinned = inspectedCert?.id === cert.id

                return (
                  <motion.article
                    key={cert.id}
                    className="hanging-card hanging-cert-card"
                    style={{ transformOrigin: 'top center', cursor: 'grab' }}
                    initial={{ y: -30, opacity: 0, rotate: tilt - 2 }}
                    animate={{
                      y: [0, 1.2, -0.8, 0],
                      opacity: isUnpinned ? 0.25 : 1,
                      scale: isUnpinned ? 0.95 : 1,
                      rotate: [tilt - 0.8, tilt + 0.8, tilt - 0.8],
                    }}
                    transition={{
                      y: { duration: dur, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 },
                      rotate: { duration: dur * 1.1, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 },
                      opacity: { duration: 0.35 },
                    }}
                    whileHover={{
                      rotate: tilt + 1.8,
                      scale: 1.018,
                      transition: { type: 'spring', stiffness: 65, damping: 15 },
                    }}
                    whileDrag={{ scale: 1.04, cursor: 'grabbing' }}
                    drag="x"
                    dragConstraints={{ left: -30, right: 30 }}
                    dragElastic={0.4}
                    dragSnapToOrigin
                    onTap={() => setInspectedCert(cert)}
                  >
                    <WoodenClothespin className="pin-center" isOpen={isUnpinned} />
                    <Paperclip size={16} className="cert-paperclip" aria-hidden="true" />

                    <div className="cert-vault-top">
                      <span className="cert-id">{cert.id}</span>
                      <span className="cert-year">{cert.date}</span>
                    </div>
                    <h3>{cert.name}</h3>
                    <div className="cert-issuer-line">{cert.issuer}</div>
                    <p>{cert.description}</p>

                    <div className="cert-bottom-row">
                      <div className="cert-verified-chip">
                        <CheckCircle2 size={13} />
                        <span>Verified Competency</span>
                      </div>
                      <span className="cert-ink-stamp" aria-hidden="true">
                        Verified<br />Competency
                      </span>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        ))}
      </section>

      {/* Unpin & Inspect Sketchbook Modal rendered in body portal so fixed covers full viewport */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {inspectedCert && (
            <motion.div
              className="unpin-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClipBack}
            >
              <motion.div
                className="unpin-modal-sheet"
                initial={{ y: -28, scale: 0.9, rotate: -2, opacity: 0 }}
                animate={{ y: 0, scale: 1, rotate: 0, opacity: 1 }}
                exit={{ y: -24, scale: 0.92, rotate: 1.5, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 160, damping: 22 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="unpin-close-x"
                  onClick={handleClipBack}
                  aria-label="Close and clip back"
                >
                  <X size={16} />
                </button>

                <div className="unpin-sheet-header">
                  <span className="sketch-stamp-tag">{inspectedCert.id}</span>
                  <span className="sketch-stamp-tag stamp-green">Issued {inspectedCert.date}</span>
                </div>

                <h2>{inspectedCert.name}</h2>
                <div className="unpin-issuer">{inspectedCert.issuer}</div>
                <p className="unpin-desc">{inspectedCert.description}</p>

                <div className="unpin-modal-footer">
                  <span className="cert-ink-stamp">Verified<br />Competency</span>
                  <button type="button" className="sketch-clip-back-btn" onClick={handleClipBack}>
                    Clip Back to Rope
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
