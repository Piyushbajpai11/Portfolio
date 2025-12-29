'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  delay?: number
}

export default function Card({ children, className = '', hover = false, delay = 0 }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay, ease: [0.4, 0, 0.2, 1] }}
      whileHover={hover ? {
        y: -4,
        transition: { duration: 0.3 }
      } : {}}
      className={`
        surface-panel p-6 rounded-lg
        border border-border
        transition-all duration-300
        ${hover ? 'hover:border-accent-primary/30 hover:tech-glow' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}
