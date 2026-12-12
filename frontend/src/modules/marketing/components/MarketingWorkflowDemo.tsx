import { useEffect, useMemo, useState } from 'react'
import { Box, Chip, LinearProgress, Stack, Typography, alpha } from '@mui/material'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { revealTransition } from '../motion/tokens'

export type WorkflowStep = {
  src: string
  alt: string
  label: string
  caption?: string
}

type MarketingWorkflowDemoProps = {
  title: string
  subtitle?: string
  steps: WorkflowStep[]
  /** Durée d'affichage par étape (ms) */
  stepDurationMs?: number
  frameHeight?: number | { xs?: number; md?: number }
}

/**
 * Démo animée pas-à-pas (images Playwright) — création / envoi devis ou facture.
 * Transitions d'étape via AnimatePresence + Motion.
 */
export function MarketingWorkflowDemo({
  title,
  subtitle,
  steps,
  stepDurationMs = 2800,
  frameHeight = { xs: 220, md: 320 },
}: MarketingWorkflowDemoProps) {
  const [index, setIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const reduce = useReducedMotion()

  const safeSteps = useMemo(() => steps.filter((s) => s.src), [steps])
  const current = safeSteps[index] ?? safeSteps[0]

  useEffect(() => {
    if (safeSteps.length <= 1) return
    setProgress(0)
    const tick = 50
    let elapsed = 0
    const id = window.setInterval(() => {
      elapsed += tick
      setProgress(Math.min(100, (elapsed / stepDurationMs) * 100))
      if (elapsed >= stepDurationMs) {
        elapsed = 0
        setProgress(0)
        setIndex((i) => (i + 1) % safeSteps.length)
      }
    }, tick)
    return () => window.clearInterval(id)
  }, [index, safeSteps.length, stepDurationMs])

  if (!current) return null

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, maxWidth: 560 }}>
          {subtitle}
        </Typography>
      )}

      <Box
        sx={{
          borderRadius: 3,
          overflow: 'hidden',
          border: 1,
          borderColor: 'divider',
          boxShadow: '0 20px 48px rgba(13, 27, 42, 0.12)',
          bgcolor: 'background.paper',
        }}
      >
        <Box
          sx={{
            px: 2,
            py: 1.25,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1,
            borderBottom: 1,
            borderColor: 'divider',
            bgcolor: (t) => alpha(t.palette.primary.main, 0.04),
          }}
        >
          <Chip label={current.label} size="small" color="primary" variant="outlined" />
          <Typography variant="caption" color="text.secondary">
            {index + 1} / {safeSteps.length}
          </Typography>
        </Box>

        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{ height: 3, borderRadius: 0 }}
        />

        <Box
          sx={{
            position: 'relative',
            height: frameHeight,
            overflow: 'hidden',
            bgcolor: (t) => alpha(t.palette.grey[500], 0.06),
          }}
        >
          <AnimatePresence mode="wait">
            <Box
              key={current.src}
              component={motion.div}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={reduce ? { duration: 0 } : { ...revealTransition, duration: 0.35 }}
              sx={{ position: 'absolute', inset: 0 }}
            >
              <Box
                component="img"
                src={current.src}
                alt={current.alt}
                loading="lazy"
                sx={{
                  display: 'block',
                  width: '100%',
                  height: 'auto',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                }}
              />
            </Box>
          </AnimatePresence>
        </Box>

        {current.caption && (
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="body2" color="text.secondary">
              {current.caption}
            </Typography>
          </Box>
        )}
      </Box>

      <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mt: 1.5 }}>
        {safeSteps.map((step, i) => (
          <Box
            key={step.src}
            component={motion.button}
            type="button"
            onClick={() => {
              setIndex(i)
              setProgress(0)
            }}
            whileHover={reduce ? undefined : { scale: 1.25 }}
            whileTap={reduce ? undefined : { scale: 0.95 }}
            animate={{ scale: i === index ? 1.2 : 1 }}
            transition={{ duration: 0.15 }}
            sx={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              cursor: 'pointer',
              border: 'none',
              p: 0,
              bgcolor: i === index ? 'primary.main' : 'action.disabled',
            }}
            aria-label={step.label}
          />
        ))}
      </Stack>
    </Box>
  )
}
