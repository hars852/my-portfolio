import { useState, useEffect, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { doorsData } from '../../data/portfolioData'
import ThreeWorld from '../three/ThreeWorld'
import { LiquidSvgFilters, LiquidCursor, LiquidTransition } from '../effects/LiquidEffects'
import EntranceOverlay from './EntranceOverlay'
import CorridorHUD from './CorridorHUD'
import RoomShell from '../rooms/RoomShell'
import AboutRoom from '../rooms/AboutRoom'
import EducationRoom from '../rooms/EducationRoom'
import ProjectsRoom from '../rooms/ProjectsRoom'
import ExperienceRoom from '../rooms/ExperienceRoom'
import ContactRoom from '../rooms/ContactRoom'

const roomComponents = {
  about: AboutRoom,
  education: EducationRoom,
  projects: ProjectsRoom,
  experience: ExperienceRoom,
  contact: ContactRoom,
}

const routeToRoom = {
  '/about': 'about',
  '/education': 'education',
  '/certifications': 'education',
  '/projects': 'projects',
  '/experience': 'experience',
  '/skills': 'experience',
  '/contact': 'contact',
}

export default function WorldExperience() {
  const navigate = useNavigate()
  const location = useLocation()
  const urlRoomId = routeToRoom[location.pathname] || null

  const [enteredCorridor, setEnteredCorridor] = useState(false)
  const [corridorProgress, setCorridorProgress] = useState(0)
  const [hoveredDoorId, setHoveredDoorId] = useState(null)
  const [openingDoorId, setOpeningDoorId] = useState(null)
  const [enteringWorld, setEnteringWorld] = useState(false)
  const [transitionState, setTransitionState] = useState({ active: false, accent: '#8b5cf6', label: '' })
  const [webglSupported, setWebglSupported] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.innerWidth >= 768
  })

  const phase = urlRoomId ? 'room' : enteredCorridor ? 'corridor' : 'entrance'
  const activeRoomId = urlRoomId

  // Handle responsive WebGL toggle on resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 768) {
        setWebglSupported(false)
      }
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Wheel & keyboard navigation inside 3D corridor
  useEffect(() => {
    if (phase !== 'corridor' || !webglSupported || openingDoorId) return

    const onWheel = (e) => {
      e.preventDefault()
      setCorridorProgress((prev) => Math.min(1, Math.max(0, prev + e.deltaY * 0.00055)))
    }

    const onKeyDown = (e) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        setCorridorProgress((prev) => Math.min(1, prev + 0.12))
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        setCorridorProgress((prev) => Math.max(0, prev - 0.12))
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [phase, webglSupported, openingDoorId])

  const handleEnterWorld = useCallback(() => {
    if (enteringWorld) return
    setEnteringWorld(true)

    if (webglSupported) {
      // Let the closed front doors visibly swing open and camera glide through before showing the corridor HUD
      setTimeout(() => {
        setTransitionState({ active: true, accent: '#8b5e3c', label: 'Entering Hallway...' })
      }, 850)
      setTimeout(() => {
        setEnteredCorridor(true)
        setEnteringWorld(false)
      }, 1150)
      setTimeout(() => {
        setTransitionState({ active: false, accent: '#8b5e3c', label: '' })
      }, 1550)
    } else {
      setTimeout(() => {
        setEnteredCorridor(true)
        setEnteringWorld(false)
      }, 850)
    }
  }, [enteringWorld, webglSupported])

  const handleSelectDoor = useCallback((doorId) => {
    const door = doorsData.find((d) => d.id === doorId)
    if (!door || openingDoorId) return

    const idx = doorsData.findIndex((d) => d.id === doorId)
    setCorridorProgress(idx / (doorsData.length - 1))
    setEnteredCorridor(true)
    setOpeningDoorId(doorId)
    setTransitionState({ active: true, accent: door.accent, label: `Opening ${door.subtitle}...` })

    setTimeout(() => {
      setOpeningDoorId(null)
      navigate(`/${doorId}`)
    }, webglSupported ? 780 : 380)

    setTimeout(() => {
      setTransitionState({ active: false, accent: door.accent, label: '' })
    }, webglSupported ? 1200 : 650)
  }, [openingDoorId, webglSupported, navigate])

  const handleBackToCorridor = useCallback(() => {
    const door = doorsData.find((d) => d.id === activeRoomId)
    setEnteredCorridor(true)
    setTransitionState({ active: true, accent: door?.accent || '#8b5cf6', label: 'Returning to Corridor...' })

    setTimeout(() => {
      navigate('/')
    }, 340)

    setTimeout(() => {
      setTransitionState({ active: false, accent: '#8b5cf6', label: '' })
    }, 740)
  }, [activeRoomId, navigate])

  const handleNavigateRoom = useCallback((nextRoomId) => {
    const door = doorsData.find((d) => d.id === nextRoomId)
    if (!door) return
    setTransitionState({ active: true, accent: door.accent, label: `Entering ${door.subtitle}...` })
    setTimeout(() => {
      navigate(`/${nextRoomId}`)
    }, 320)
    setTimeout(() => {
      setTransitionState({ active: false, accent: door.accent, label: '' })
    }, 720)
  }, [navigate])

  const activeDoor = doorsData.find((d) => d.id === activeRoomId)
  const ActiveRoomComponent = activeRoomId ? roomComponents[activeRoomId] : null

  return (
    <div className={`world-viewport phase-${phase}`}>
      <LiquidSvgFilters />
      <LiquidCursor />
      <LiquidTransition
        active={transitionState.active}
        accent={transitionState.accent}
        label={transitionState.label}
      />

      {/* Ambient CSS Liquid Gradient Backdrop */}
      <div
        className="world-liquid-backdrop"
        style={{ '--world-accent': activeDoor?.accent || '#8b5cf6' }}
        aria-hidden="true"
      >
        <div className="liquid-orb orb-1" />
        <div className="liquid-orb orb-2" />
        <div className="liquid-orb orb-3" />
      </div>

      {/* 3D WebGL Stage */}
      {webglSupported && (
        <ThreeWorld
          phase={phase}
          corridorProgress={corridorProgress}
          activeRoomColor={activeDoor?.accent || '#8b5cf6'}
          hoveredDoorId={hoveredDoorId}
          openingDoorId={openingDoorId}
          enteringWorld={enteringWorld}
          onHoverDoor={setHoveredDoorId}
          onSelectDoor={handleSelectDoor}
          onEnterWorld={handleEnterWorld}
          onWebGLUnsupported={() => setWebglSupported(false)}
        />
      )}

      {/* Phase 1: Entrance Portal Overlay */}
      {phase === 'entrance' && (
        <EntranceOverlay onEnter={handleEnterWorld} isEntering={enteringWorld} />
      )}

      {/* Phase 2: Corridor HUD / Fallback Door Grid */}
      {phase === 'corridor' && (
        <CorridorHUD
          corridorProgress={corridorProgress}
          hoveredDoorId={hoveredDoorId}
          openingDoorId={openingDoorId}
          webglSupported={webglSupported}
          onSelectDoor={handleSelectDoor}
          onHoverDoor={setHoveredDoorId}
          onJumpProgress={setCorridorProgress}
          onBackToEntrance={() => setEnteredCorridor(false)}
        />
      )}

      {/* Phase 3: Active Story Room wrapped in 4D Page-Turn AnimatePresence */}
      {phase === 'room' && ActiveRoomComponent && (
        <RoomShell
          roomId={activeRoomId}
          onBackToCorridor={handleBackToCorridor}
          onNavigateRoom={handleNavigateRoom}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoomId}
              style={{ transformStyle: 'preserve-3d' }}
              initial={{ opacity: 0, rotateY: -6, scale: 0.97 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: 6, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 140, damping: 18, mass: 0.9 }}
            >
              <ActiveRoomComponent />
            </motion.div>
          </AnimatePresence>
        </RoomShell>
      )}
    </div>
  )
}
