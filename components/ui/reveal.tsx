'use client'

import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE_OUT } from '@/lib/motion'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  distance?: number
}

export function Reveal({ children, className, delay = 0, distance = 28 }: RevealProps) {
  const variants: Variants = {
    hidden: { opacity: 0, y: distance },
    show: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.75, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  )
}
