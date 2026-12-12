import type { PropsWithChildren, CSSProperties } from 'react'
import { Box } from '@mui/material'
import { motion, useReducedMotion } from 'motion/react'
import { inViewOnce, revealTransition } from '../motion/tokens'

type ScrollRevealProps = PropsWithChildren<{
  delayMs?: number
  variant?: 'up' | 'scale'
  sx?: CSSProperties
}>

/**
 * Révèle le contenu au scroll via Motion (opacity + transform).
 * Respecte prefers-reduced-motion : état final immédiat.
 */
export function ScrollReveal({ children, delayMs = 0, variant = 'up', sx }: ScrollRevealProps) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <Box sx={sx}>{children}</Box>
  }

  const initial =
    variant === 'scale' ? { opacity: 0, scale: 0.96 } : { opacity: 0, y: 20 }

  return (
    <Box
      component={motion.div}
      initial={initial}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={inViewOnce}
      transition={{ ...revealTransition, delay: delayMs / 1000 }}
      sx={sx}
    >
      {children}
    </Box>
  )
}
