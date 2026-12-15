import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Copy, Check, Send, ExternalLink, MessageSquare, Paperclip } from 'lucide-react'
import { profileData } from '../../data/portfolioData'
import TiltCard4D from '../effects/TiltCard4D'

export default function ContactRoom() {
  const [copied, setCopied] = useState('')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sentMode, setSentMode] = useState(null)

  const copyValue = (key, value) => {
    navigator.clipboard.writeText(value)
    setCopied(key)
    setTimeout(() => setCopied(''), 2000)
  }

  const handleDispatch = (channel) => {
    const bodyText = `Hi Harsh,\n\nFrom: ${form.name || 'Visitor'} (${form.email || 'Not provided'})\n\n${form.message || 'I would love to connect regarding an opportunity.'}`

    if (channel === 'whatsapp') {
      const url = `${profileData.whatsappUrl}?text=${encodeURIComponent(bodyText)}`
      window.open(url, '_blank', 'noreferrer')
      setSentMode('whatsapp')
    } else {
      const subject = form.subject || `Portfolio Inquiry from ${form.name || 'Visitor'}`
      const mailto = `mailto:${profileData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`
      window.location.href = mailto
      setSentMode('email')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleDispatch('email')
  }

  return (
    <div className="room-contact sketch-contact-page animate-room-enter">
      <div className="projects-header-row">
        <div className="room-header-block">
          <div className="room-eyebrow">CHAPTER 05 · TRANSMISSION &amp; DISPATCH</div>
          <h1 className="room-heading sketch-contact-heading">
            Open a <span>Transmission</span>
          </h1>
          <p className="room-lead sketch-contact-lead">
            Ready for full-time roles, CRM/MERN engineering, or creative web collaborations. Reach out directly below.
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

      <div className="sketch-contact-grid">
        {/* Left: Pinned 4D Calling Cards & Taped Social Labels */}
        <div className="sketch-calling-col">
          <TiltCard4D
            className="sketch-calling-card"
            style={{ '--card-rot': '-0.6deg' }}
            maxTilt={4}
            liftZ={14}
          >
            <span className="pushpin pin-red" aria-hidden="true" />
            <div className="calling-icon"><Mail size={19} /></div>
            <div className="calling-body">
              <small>Direct Email</small>
              <strong>{profileData.email}</strong>
            </div>
            <button
              type="button"
              className="calling-copy-btn"
              onClick={() => copyValue('email', profileData.email)}
              title="Copy email"
            >
              {copied === 'email' ? <Check size={15} /> : <Copy size={15} />}
            </button>
          </TiltCard4D>

          <TiltCard4D
            className="sketch-calling-card"
            style={{ '--card-rot': '0.5deg' }}
            maxTilt={4}
            liftZ={14}
          >
            <span className="pushpin pin-red" aria-hidden="true" />
            <Paperclip size={16} className="calling-clip" aria-hidden="true" />
            <div className="calling-icon"><Phone size={19} /></div>
            <div className="calling-body">
              <small>WhatsApp &amp; Phone</small>
              <strong>{profileData.phone}</strong>
            </div>
            <button
              type="button"
              className="calling-copy-btn"
              onClick={() => copyValue('phone', '+919313945479')}
              title="Copy phone"
            >
              {copied === 'phone' ? <Check size={15} /> : <Copy size={15} />}
            </button>
          </TiltCard4D>

          <TiltCard4D
            className="sketch-calling-card"
            style={{ '--card-rot': '-0.4deg' }}
            maxTilt={4}
            liftZ={14}
          >
            <span className="pushpin pin-red" aria-hidden="true" />
            <span className="tape-corner tc-tl" aria-hidden="true" />
            <div className="calling-icon"><MapPin size={19} /></div>
            <div className="calling-body">
              <small>Location</small>
              <strong>{profileData.location}</strong>
            </div>
          </TiltCard4D>

          <div className="sketch-social-stack">
            <a href={profileData.githubUrl} target="_blank" rel="noreferrer" className="sketch-social-tape">
              <span>GitHub · hars852</span>
              <ExternalLink size={14} />
            </a>
            <a href={profileData.linkedinUrl} target="_blank" rel="noreferrer" className="sketch-social-tape">
              <span>LinkedIn Profile</span>
              <ExternalLink size={14} />
            </a>
            <a href={profileData.whatsappUrl} target="_blank" rel="noreferrer" className="sketch-social-tape">
              <span>WhatsApp Chat</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Right: Pinned Air-Mail Stationery Message Form */}
        <form className="sketch-stationery-form" onSubmit={handleSubmit}>
          <span className="pushpin pin-red" aria-hidden="true" />
          <div className="airmail-stamp" aria-hidden="true">
            <span>AIR MAIL</span>
            <small>1995</small>
          </div>

          <h2>Send a Direct Message</h2>
          <p>Compose your inquiry and dispatch it directly via Email or WhatsApp.</p>

          <div className="stationery-row">
            <label>
              <span>Your Name</span>
              <input
                type="text"
                placeholder="Recruiter / Client Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </label>
            <label>
              <span>Your Email</span>
              <input
                type="email"
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </label>
          </div>

          <label>
            <span>Subject</span>
            <input
              type="text"
              placeholder="Frontend / MERN Developer Opportunity"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            />
          </label>

          <label>
            <span>Message</span>
            <textarea
              rows={4}
              placeholder="Share role details, project scope, or interview availability..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
          </label>

          <div className="stationery-actions">
            <motion.button
              type="submit"
              className="sketch-dispatch-btn primary"
              whileTap={{ scale: 0.96, y: 2 }}
            >
              <Send size={15} />
              <span>Send via Email</span>
            </motion.button>
            <motion.button
              type="button"
              className="sketch-dispatch-btn"
              onClick={() => handleDispatch('whatsapp')}
              whileTap={{ scale: 0.96, y: 2 }}
            >
              <MessageSquare size={15} />
              <span>Send via WhatsApp</span>
            </motion.button>
          </div>

          {sentMode && (
            <motion.div
              className="stationery-status postmark-dispatch-seal"
              initial={{ scale: 0.85, rotate: -4, opacity: 0 }}
              animate={{ scale: 1, rotate: -1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
            >
              ✓ DISPATCHED · Transmission prepared for {sentMode === 'whatsapp' ? 'WhatsApp' : 'your Email client'}!
            </motion.div>
          )}
        </form>
      </div>
    </div>
  )
}
