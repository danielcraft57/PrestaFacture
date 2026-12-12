import { Box } from '@mui/material'
import { motion, useReducedMotion } from 'motion/react'

type Orb = {
  size: number
  top?: string
  left?: string
  right?: string
  bottom?: string
  opacity: number
  duration: number
}

const ORBS: Orb[] = [
  { size: 280, top: '10%', left: '-5%', opacity: 0.35, duration: 8 },
  { size: 200, top: '55%', right: '-3%', opacity: 0.25, duration: 10 },
  { size: 120, bottom: '15%', left: '40%', opacity: 0.2, duration: 9 },
]

/**
 * Orbes décoratifs en arrière-plan du hero (Motion).
 * Figés si prefers-reduced-motion.
 */
export function FloatingOrbs() {
  const reduce = useReducedMotion()

  return (
    <Box sx={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {ORBS.map((orb, i) => (
        <Box
          key={i}
          component={motion.div}
          initial={false}
          animate={
            reduce
              ? undefined
              : {
                  x: [0, 12, -8, 0],
                  y: [0, -18, 10, 0],
                  scale: [1, 1.05, 0.95, 1],
                }
          }
          transition={
            reduce
              ? undefined
              : {
                  duration: orb.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.4,
                }
          }
          sx={{
            position: 'absolute',
            width: orb.size,
            height: orb.size,
            borderRadius: '50%',
            top: orb.top,
            left: orb.left,
            right: orb.right,
            bottom: orb.bottom,
            bgcolor: 'rgba(255,255,255,0.12)',
            filter: 'blur(2px)',
            opacity: orb.opacity,
          }}
        />
      ))}
    </Box>
  )
}
