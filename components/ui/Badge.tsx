import { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'success' | 'info'
  className?: string
}

export default function Badge({
  children,
  variant = 'default',
  className = '',
}: BadgeProps) {
  const variants = {
    default: 'bg-surface border border-border text-text-secondary',
    success: 'bg-accent-secondary/10 border border-accent-secondary/30 text-accent-secondary',
    info: 'bg-accent-primary/10 border border-accent-primary/30 text-accent-primary',
  }

  return (
    <span
      className={`inline-block px-3 py-1 rounded-md text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
