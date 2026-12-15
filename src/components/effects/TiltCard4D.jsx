import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/**
 * 4D Spatial Tilt Wrapper: tracks cursor coordinates over the card to project
 * smooth 3D perspective tilt (rotateX/rotateY) and dynamic contact shadow depth.
 */
export default function TiltCard4D({
  children,
  className = '',
  style = {},
  maxTilt = 4,
  liftZ = 16,
  as = 'div',
  onClick,
  ...rest
}) {
  const cardRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springCfg = { stiffness: 140, damping: 16, mass: 0.9 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]), springCfg)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]), springCfg)

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(nx)
    mouseY.set(ny)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const MotionTag = motion[as] || motion.div

  return (
    <MotionTag
      ref={cardRef}
      className={`tilt-4d-card ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        rotateX,
        rotateY,
        ...style,
      }}
      whileHover={{ z: liftZ, scale: 1.012 }}
      whileTap={onClick ? { scale: 0.985 } : undefined}
      transition={{ type: 'spring', stiffness: 140, damping: 16, mass: 0.9 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
