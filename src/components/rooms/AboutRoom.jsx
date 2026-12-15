import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import {
  MapPin, Briefcase, GraduationCap, Code2, ExternalLink,
  Paperclip, BookOpen, FolderOpen
} from 'lucide-react'
import { profileData } from '../../data/portfolioData'

export default function AboutRoom() {
  const [bookPage, setBookPage] = useState(0) // 0 = Illustrated Timeline, 1 = Full Story
  const [imgError, setImgError] = useState(false)

  const pinnedFacts = [
    { icon: <MapPin size={16} />, label: 'Location', value: profileData.location, pin: '#2563eb', rot: '-1.2deg' },
    { icon: <Briefcase size={16} />, label: 'Current Role', value: profileData.currentCompany, pin: '#16a34a', rot: '0.9deg' },
    { icon: <GraduationCap size={16} />, label: 'Education', value: 'B.E. (IT) · 7.67 CGPA', pin: '#eab308', rot: '-0.8deg' },
    { icon: <Code2 size={16} />, label: 'Specialty', value: 'Frontend & MERN + AI', pin: '#dc2626', rot: '1.1deg' },
  ]

  const journeyMilestones = [
    {
      period: '2021 – 2025',
      title: 'Bachelor of Engineering (IT)',
      place: 'Vadodara Institute of Technology · 7.67 CGPA',
      badge: '🎓',
    },
    {
      period: 'Feb 2025 – May 2025',
      title: 'Web Development Intern',
      place: 'Enlighten Infosystems · MERN & Razorpay',
      badge: '🤝',
    },
    {
      period: '01 Sep 2025 – Present',
      title: 'Frontend & MERN Developer',
      place: 'Limbani Software · CRM & AI Workflows',
      badge: '☕',
    },
  ]

  const folderColors = ['#f5e6c4', '#f2dfc0', '#efe3c8', '#f6e8cb']
  const clipColors = ['#2563eb', '#dc2626', '#16a34a', '#9333ea']

  return (
    <div className="room-about sketch-about-page animate-room-enter">
      {/* Top Identity Section: Pinned Polaroid + Handwritten Intro */}
      <section className="sketch-identity-hero">
        <motion.div
          className="sketch-polaroid-wrap"
          initial={{ rotate: -4, y: -12, opacity: 0 }}
          animate={{ rotate: -2.2, y: 0, opacity: 1 }}
          whileHover={{ rotate: 0.5, scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 180, damping: 16 }}
        >
          <span className="pushpin pin-red" aria-hidden="true" />
          <Paperclip size={18} className="polaroid-clip" aria-hidden="true" />
          <div className="sketch-polaroid-photo">
            {!imgError ? (
              <img
                src="/assets/profile.jpg"
                alt={profileData.name}
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="sketch-polaroid-hp">
                <span>HP</span>
              </div>
            )}
          </div>
          <div className="sketch-polaroid-stamp">
            <strong>HP</strong>
            <small>MERN · AI</small>
            <span>● ONLINE</span>
          </div>
        </motion.div>

        <div className="sketch-intro-col">
          <div className="room-eyebrow">CHAPTER 01 · PERSONAL IDENTITY</div>
          <h1 className="sketch-about-title">
            Hi, I&apos;m <span>{profileData.name}</span>
          </h1>
          <div className="sketch-typing-line">
            <TypeAnimation
              sequence={profileData.typingRoles.flatMap((role) => [role, 1800])}
              wrapper="span"
              speed={52}
              repeat={Infinity}
            />
            <span className="cursor-blink">|</span>
          </div>
          <p className="sketch-bio-lead">{profileData.summary}</p>

          <div className="sketch-taped-tags">
            {['React.js', 'Node.js', 'MongoDB', 'AI Agents'].map((tag) => (
              <span key={tag} className="sketch-tape-chip">{tag}</span>
            ))}
          </div>

          <div className="room-social-row">
            <a href={profileData.githubUrl} target="_blank" rel="noreferrer" className="hud-pill-btn">
              <span>GitHub</span>
              <ExternalLink size={13} />
            </a>
            <a href={profileData.linkedinUrl} target="_blank" rel="noreferrer" className="hud-pill-btn">
              <span>LinkedIn</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* 4 Pinned Metadata Index Cards */}
      <section className="sketch-pinned-facts-grid">
        {pinnedFacts.map((fact, idx) => (
          <motion.div
            key={idx}
            className="sketch-index-card"
            style={{ '--card-rot': fact.rot }}
            whileHover={{ y: -4, rotate: 0, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 220, damping: 15 }}
          >
            <span className="pushpin" style={{ background: fact.pin }} aria-hidden="true" />
            <div className="index-card-icon">{fact.icon}</div>
            <div>
              <small>{fact.label}</small>
              <strong>{fact.value}</strong>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Interactive Open Book (Left) + Manila File Folders (Right) */}
      <section className="sketch-dossier-split">
        {/* Left: Open Hardcover Journal with 3D Page Flip */}
        <div className="sketch-book-shell">
          <div className="sketch-book-cover">
            <div className="sketch-book-spine" aria-hidden="true" />
            <div className="sketch-book-topbar">
              <div className="book-title-wrap">
                <BookOpen size={17} />
                <h2>Developer Journey</h2>
              </div>
              <button
                type="button"
                className="book-flip-btn"
                onClick={() => setBookPage((p) => (p === 0 ? 1 : 0))}
              >
                {bookPage === 0 ? 'Flip Page →' : '← Back to Timeline'}
              </button>
            </div>

            <div className="sketch-book-viewport">
              <AnimatePresence mode="wait">
                {bookPage === 0 ? (
                  <motion.div
                    key="page-timeline"
                    className="book-page-spread"
                    style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
                    initial={{ rotateY: -28, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: 28, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 130, damping: 18 }}
                  >
                    <div className="journal-timeline-path">
                      {journeyMilestones.map((m, mi) => (
                        <div key={mi} className="journal-milestone">
                          <div className="milestone-doodle">{m.badge}</div>
                          <div className="milestone-body">
                            <span className="milestone-date">{m.period}</span>
                            <h3>{m.title}</h3>
                            <p>{m.place}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="page-narrative"
                    className="book-page-spread book-narrative-page"
                    style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
                    initial={{ rotateY: 28, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: -28, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 130, damping: 18 }}
                  >
                    {profileData.bioParagraphs.map((para, pi) => (
                      <p key={pi}>{para}</p>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="book-dog-ear"
              onClick={() => setBookPage((p) => (p === 0 ? 1 : 0))}
              title="Click to flip page"
            >
              <span>{bookPage === 0 ? 'Page 1/2 · Flip ↷' : 'Page 2/2 · Return ↶'}</span>
            </button>
          </div>
        </div>

        {/* Right: 4 Overlapping Manila File Folders */}
        <div className="sketch-folders-col">
          <div className="folders-heading">
            <FolderOpen size={18} />
            <h2>Technical Skill Stack</h2>
          </div>

          <div className="sketch-folders-stack">
            {profileData.highlights.map((item, idx) => (
              <motion.div
                key={idx}
                className="manila-folder-card"
                style={{ '--folder-bg': folderColors[idx % folderColors.length], transformStyle: 'preserve-3d' }}
                whileHover={{ y: -8, z: 22, rotate: idx % 2 === 0 ? -0.8 : 0.8 }}
                transition={{ type: 'spring', stiffness: 180, damping: 16 }}
              >
                <div className="manila-folder-tab">
                  <span>0{idx + 1} · {item.title}</span>
                </div>
                <Paperclip
                  size={16}
                  className="folder-paperclip"
                  style={{ color: clipColors[idx % clipColors.length] }}
                  aria-hidden="true"
                />
                <div className="manila-folder-body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
