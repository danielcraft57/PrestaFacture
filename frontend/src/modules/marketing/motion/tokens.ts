import type { Transition, Variants } from 'motion/react'

/**
 * Tokens Motion partagés pour le marketing (landing et pages vitrine).
 * Durées / easings pensés pour opacity + transform uniquement.
 */

/** Courbe type ease-out expressive (cubic-bezier 0.22, 1, 0.36, 1). */
export const EASE_OUT_EXPRESSIVE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** Transition standard pour reveals au scroll (~350–450 ms). */
export const revealTransition: Transition = {
  duration: 0.4,
  ease: EASE_OUT_EXPRESSIVE,
}

/** Transition un peu plus longue pour le hero. */
export const heroTransition: Transition = {
  duration: 0.55,
  ease: EASE_OUT_EXPRESSIVE,
}

/** Hover / micro-interactions. */
export const hoverTransition: Transition = {
  duration: 0.22,
  ease: EASE_OUT_EXPRESSIVE,
}

/**
 * Conteneur avec stagger des enfants (grille features, stats, cards).
 * @param staggerSecondes - délai entre chaque enfant (défaut 0.06)
 */
export function staggerContainer(staggerSecondes = 0.06): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerSecondes,
        delayChildren: 0.04,
      },
    },
  }
}

/** Item reveal vers le haut (opacity + y). */
export const revealUpItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: revealTransition,
  },
}

/** Item reveal avec scale léger. */
export const revealScaleItem: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: revealTransition,
  },
}

/** Variants hero (stagger badge → titre → sous-titre → CTAs). */
export const heroContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
}

export const heroItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: heroTransition,
  },
}

/** Viewport options pour whileInView (une seule fois). */
export const inViewOnce = {
  once: true,
  amount: 0.18,
  margin: '0px 0px -40px 0px',
} as const
