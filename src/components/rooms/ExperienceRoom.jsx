import { useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, CheckCircle2, Settings } from 'lucide-react'
import { experienceData, skillCategoriesData } from '../../data/portfolioData'
import TiltCard4D from '../effects/TiltCard4D'

export default function ExperienceRoom() {
  const [activeCatIndex, setActiveCatIndex] = useState(0)
  const currentCategory = skillCategoriesData[activeCatIndex]

  return (
    <div className="room-experience sketch-exp-page animate-room-enter">
      <div className="projects-header-row">
        <div className="room-header-block">
          <div className="room-eyebrow">CHAPTER 04 · DEVELOPER STUDIO</div>
          <h1 className="room-heading sketch-exp-heading">
            Experience &amp; <span>Tech Stack</span>
          </h1>
          <p className="room-lead sketch-exp-lead">
            Production engineering at Limbani Software, MERN stack foundations, and AI-assisted workflows.
          </p>
        </div>

        {/* Non-overlapping Steaming Coffee Mug in Studio Corner */}
        <div className="studio-coffee-corner" aria-hidden="true">
          <svg width="112" height="106" viewBox="0 0 128 122">
            <circle cx="58" cy="96" r="36" fill="none" stroke="rgba(140, 90, 53, 0.18)" strokeWidth="4" />
            <ellipse cx="58" cy="99" rx="30" ry="8" fill="rgba(43, 33, 24, 0.1)" />
            <path d="M84 106 L118 86" stroke="#2b2118" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="118" cy="85" rx="6" ry="3.5" transform="rotate(-28 118 85)" fill="#e2d5be" stroke="#2b2118" strokeWidth="1.8" />
            <path d="M82 54 Q102 54 102 70 Q102 86 80 86" fill="none" stroke="#2b2118" strokeWidth="3" />
            <path d="M82 59 Q95 59 95 70 Q95 81 80 81" fill="none" stroke="#fbf3e2" strokeWidth="2.5" />
            <path d="M30 46 L84 46 L79 94 Q57 104 35 94 Z" fill="#fbf3e2" stroke="#2b2118" strokeWidth="2.5" />
            <ellipse cx="57" cy="46" rx="27" ry="8" fill="#5c3a21" stroke="#2b2118" strokeWidth="2.4" />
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
          </svg>
        </div>
      </div>

      {/* Side-by-Side 4D Pinned Experience Cards */}
      <section className="sketch-exp-grid">
        {experienceData.map((exp, idx) => (
          <TiltCard4D
            key={idx}
            as="article"
            className="sketch-exp-card"
            style={{ '--card-rot': `${idx === 0 ? -0.5 : 0.6}deg` }}
            maxTilt={3.5}
            liftZ={16}
          >
            <span className="pushpin pin-red" aria-hidden="true" />
            <span className="tape-corner tc-tl" aria-hidden="true" />
            <span className="tape-corner tc-br" aria-hidden="true" />

            <div className="sketch-exp-header">
              <div className="sketch-exp-title-wrap">
                <div className="sketch-exp-doodle">
                  <Briefcase size={20} />
                </div>
                <div>
                  <span className="sketch-exp-badge">{exp.badge}</span>
                  <h2>{exp.role}</h2>
                  <h3>{exp.company}</h3>
                </div>
              </div>
              <div className="sketch-exp-period">{exp.period}</div>
            </div>

            <p className="sketch-exp-desc">{exp.desc}</p>

            <div className="sketch-exp-achievements">
              {exp.achievements.map((item, ai) => (
                <div key={ai} className="sketch-ach-item">
                  <CheckCircle2 size={15} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="sketch-exp-tags">
              {exp.tags.map((tag, ti) => (
                <span key={ti} className="sketch-exp-tag">{tag}</span>
              ))}
            </div>
          </TiltCard4D>
        ))}
      </section>

      {/* Interactive Skill Matrix with File-Folder Tabs & Watercolor Progress Meters */}
      <section className="sketch-skills-matrix">
        <div className="sketch-matrix-header">
          <div className="matrix-title-group">
            <motion.div
              className="matrix-gear-badge"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            >
              <Settings size={20} />
            </motion.div>
            <div>
              <div className="matrix-eyebrow">INTERACTIVE SKILL MATRIX</div>
              <h2>Technical Capabilities</h2>
            </div>
          </div>
        </div>

        <div className="sketch-folder-tabs">
          {skillCategoriesData.map((cat, idx) => {
            const isActive = idx === activeCatIndex
            return (
              <button
                key={cat.title}
                type="button"
                className={`sketch-folder-tab ${isActive ? 'active' : ''}`}
                style={{ position: 'relative' }}
                onClick={() => setActiveCatIndex(idx)}
              >
                {isActive && (
                  <motion.span
                    layoutId="expFolderTab"
                    className="folder-tab-active-bg"
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 2 }}>{cat.title}</span>
              </button>
            )
          })}
        </div>

        <div className="sketch-matrix-panel">
          <div className="sketch-matrix-grid">
            {currentCategory.skills.map((skill) => (
              <div key={skill.name} className="sketch-skill-meter">
                <div className="meter-top">
                  <strong>{skill.name}</strong>
                  <span>{skill.level}</span>
                </div>
                <div className="meter-track">
                  <motion.div
                    className="meter-fill"
                    style={{ background: currentCategory.accent }}
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.pct}%` }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
