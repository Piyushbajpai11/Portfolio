'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-lg font-medium transition-all duration-300 inline-block text-center relative overflow-hidden group'
  
  const variants = {
    primary: 'bg-gradient-to-r from-accent-secondary to-accent-primary text-background hover:shadow-lg hover:shadow-accent-primary/20 border border-accent-primary/20',
    secondary: 'bg-surface border border-border-light text-text-primary hover:border-accent-primary/50 hover:text-accent-primary',
    outline: 'border border-border-light text-text-primary hover:border-accent-primary hover:text-accent-primary hover:bg-surface',
  }

  const styles = `${baseStyles} ${variants[variant]} ${className}`

  const buttonContent = (
    <motion.span
      className="relative z-10"
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.span>
  )

  if (href) {
    return (
      <Link href={href} className={styles}>
        {buttonContent}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={styles}>
      {buttonContent}
    </button>
  )
}
