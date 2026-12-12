import { Box, Container, Typography, alpha } from '@mui/material'
import { motion, useReducedMotion } from 'motion/react'
import { AnimatedCounter } from './AnimatedCounter'
import { inViewOnce, revealUpItem, staggerContainer } from '../motion/tokens'

const STATS = [
  { value: 10, suffix: ' min', label: 'pour envoyer un premier devis' },
  { value: 2026, suffix: '', label: 'facture électronique obligatoire' },
  { value: 0, suffix: ' €', label: 'pour commencer (offre gratuite)' },
  { value: 100, suffix: '%', label: 'pensé pour les pros du digital' },
] as const

/**
 * Bandeau de stats avec compteurs et stagger Motion.
 */
export function StatsBar() {
  const reduce = useReducedMotion()

  return (
    <Box sx={{ py: { xs: 5, md: 6 }, bgcolor: (t) => alpha(t.palette.primary.main, 0.06) }}>
      <Container maxWidth="lg">
        <Box
          component={motion.div}
          variants={reduce ? undefined : staggerContainer(0.08)}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={inViewOnce}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 3,
            textAlign: 'center',
          }}
        >
          {STATS.map((stat) => (
            <Box key={stat.label} component={motion.div} variants={reduce ? undefined : revealUpItem}>
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                variant="h4"
                component="p"
                sx={{ fontWeight: 800, color: 'primary.main', lineHeight: 1.2 }}
              />
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  )
}
