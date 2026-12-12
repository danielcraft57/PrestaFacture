import { Box, Container, Paper, Typography } from '@mui/material'
import { motion, useReducedMotion } from 'motion/react'
import { REFORM_STEPS } from '../constants/siteContent'
import { inViewOnce, revealUpItem, staggerContainer } from '../motion/tokens'

/**
 * Timeline réforme 2026–2027 avec entrée staggered.
 */
export function ReformTimeline() {
  const reduce = useReducedMotion()

  return (
    <Box sx={{ py: { xs: 6, md: 8 } }}>
      <Container maxWidth="lg">
        <Box
          component={motion.div}
          variants={reduce ? undefined : staggerContainer(0.08)}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={inViewOnce}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 3,
          }}
        >
          {REFORM_STEPS.map((step) => (
            <Box key={step.title} component={motion.div} variants={reduce ? undefined : revealUpItem}>
              <Paper variant="outlined" sx={{ p: 3, height: '100%', borderRadius: 3 }}>
                <Typography variant="overline" color="primary.main" fontWeight={700}>
                  {step.date}
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 600, my: 1 }}>
                  {step.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {step.body}
                </Typography>
              </Paper>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  )
}
