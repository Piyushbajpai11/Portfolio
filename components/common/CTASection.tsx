'use client'

import { motion } from 'framer-motion'
import Button from '../ui/Button'
import Container from '../layout/Container'

interface CTASectionProps {
  title: string
  description?: string
  primaryCTA?: {
    label: string
    href: string
  }
  secondaryCTA?: {
    label: string
    href: string
  }
}

export default function CTASection({
  title,
  description,
  primaryCTA,
  secondaryCTA,
}: CTASectionProps) {
  return (
    <section className="relative bg-panel py-24 overflow-hidden border-t border-b border-border">
      <div className="absolute inset-0 grid-background opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-accent-primary/5 via-transparent to-accent-secondary/5" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4 text-text-primary"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            {title}
          </motion.h2>
          {description && (
            <motion.p
              className="text-lg mb-10 text-text-secondary max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {description}
            </motion.p>
          )}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            {primaryCTA && (
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  href={primaryCTA.href}
                  variant="primary"
                >
                  {primaryCTA.label}
                </Button>
              </motion.div>
            )}
            {secondaryCTA && (
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  href={secondaryCTA.href}
                  variant="outline"
                >
                  {secondaryCTA.label}
                </Button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
