import type { PropsWithChildren, ReactNode } from 'react'
import { Box } from '@mui/material'
import { motion, useReducedMotion } from 'motion/react'
import {
  inViewOnce,
  revealScaleItem,
  revealUpItem,
  staggerContainer,
} from '../motion/tokens'

type StaggerRevealProps = PropsWithChildren<{
  /** Délai entre chaque enfant (secondes). */
  stagger?: number
  variant?: 'up' | 'scale'
  /** Classe / sx du conteneur. */
  sx?: object
}>

/**
 * Conteneur Motion qui stagger les enfants directs wrappés via StaggerItem.
 * Utiliser avec map() : chaque enfant doit être un StaggerItem.
 */
export function StaggerReveal({
  children,
  stagger = 0.06,
  sx,
}: StaggerRevealProps) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <Box sx={sx}>{children}</Box>
  }

  return (
    <Box
      component={motion.div}
      variants={staggerContainer(stagger)}
      initial="hidden"
      whileInView="visible"
      viewport={inViewOnce}
      sx={sx}
    >
      {children}
    </Box>
  )
}

type StaggerItemProps = {
  children: ReactNode
  variant?: 'up' | 'scale'
  sx?: object
}

/**
 * Enfant d'un StaggerReveal — porte les variants reveal.
 */
export function StaggerItem({ children, variant = 'up', sx }: StaggerItemProps) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <Box sx={sx}>{children}</Box>
  }

  return (
    <Box
      component={motion.div}
      variants={variant === 'scale' ? revealScaleItem : revealUpItem}
      sx={sx}
    >
      {children}
    </Box>
  )
}
