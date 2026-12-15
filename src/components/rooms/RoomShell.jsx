import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronLeft, ChevronRight, FileText, Sparkles } from 'lucide-react'
import { doorsData } from '../../data/portfolioData'

export default function RoomShell({ roomId, onBackToCorridor, onNavigateRoom, children }) {
  const index = doorsData.findIndex((d) => d.id === roomId)
  const currentDoor = doorsData[index] || doorsData[0]
  const prevDoor = doorsData[(index - 1 + doorsData.length) % doorsData.length]
  const nextDoor = doorsData[(index + 1) % doorsData.length]

  return (
    <div className="room-shell" style={{ '--room-accent': currentDoor.accent, '--room-glow': currentDoor.glow }}>
      <header className="room-topbar">
        <button type="button" className="hud-pill-btn" onClick={onBackToCorridor}>
          <ArrowLeft size={15} />
          <span>Back to Corridor</span>
        </button>

        <div className="room-chapter-pill">
          <span className="room-num">DOOR {currentDoor.number}</span>
          <span className="sep">·</span>
          <span className="room-title-label">{currentDoor.subtitle}</span>
        </div>

        <div className="room-top-actions">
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

      <main className="room-content-scroll">
        <div className="room-inner-container">{children}</div>

        <footer className="room-footer-nav">
          <button
            type="button"
            className="room-nav-card"
            onClick={() => onNavigateRoom(prevDoor.id)}
            style={{ '--nav-accent': prevDoor.accent }}
          >
            <ChevronLeft size={18} />
            <div>
              <small>Previous Door · {prevDoor.number}</small>
              <strong>{prevDoor.subtitle}</strong>
            </div>
          </button>

          <button type="button" className="hud-pill-btn" onClick={onBackToCorridor}>
            Return to 3D Corridor
          </button>

          <button
            type="button"
            className="room-nav-card align-right"
            onClick={() => onNavigateRoom(nextDoor.id)}
            style={{ '--nav-accent': nextDoor.accent }}
          >
            <div>
              <small>Next Door · {nextDoor.number}</small>
              <strong>{nextDoor.subtitle}</strong>
            </div>
            <ChevronRight size={18} />
          </button>
        </footer>
      </main>
    </div>
  )
}
