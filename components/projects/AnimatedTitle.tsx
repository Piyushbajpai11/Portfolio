'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface AnimatedTitleProps {
  children: ReactNode
  delay?: number
  className?: string
}

export default function AnimatedTitle({ children, delay = 0, className = '' }: AnimatedTitleProps) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.h1>
  )
}

