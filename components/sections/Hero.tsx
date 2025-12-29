'use client'

import { motion } from 'framer-motion'
import Button from '../ui/Button'
import Container from '../layout/Container'
import ParticleBackground from '../common/ParticleBackground'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  return (
    <section className="relative bg-background min-h-screen flex items-center overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 grid-background opacity-30" />
      
      {/* Particle network */}
      <ParticleBackground />
      
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-panel/50 via-transparent to-panel/30" />
      
      {/* Subtle accent glows */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent-secondary/5 rounded-full blur-3xl" />

      <Container className="relative z-10 py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div
            variants={itemVariants}
            className="inline-block mb-6"
          >
            <span className="px-4 py-2 bg-surface border border-border-light rounded-full text-sm font-medium text-accent-primary backdrop-blur-sm">
              DevOps Engineer
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="text-text-primary">Cloud & DevOps</span>
            <br />
            <span className="accent-gradient">Engineer</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-text-secondary mb-10 leading-relaxed max-w-3xl"
          >
            I build scalable, automated, production-ready cloud infrastructure using{' '}
            <span className="text-accent-primary font-medium">AWS</span>,{' '}
            <span className="text-accent-primary font-medium">Kubernetes</span>,{' '}
            <span className="text-accent-primary font-medium">CI/CD</span>, and DevOps engineering best practices.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-10"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <Button href="/contact" variant="primary">
                Contact / Hire Me
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <Button href="/portfolio" variant="outline">
                View Projects
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 items-center"
          >
            {['Cloud', 'CI/CD', 'Kubernetes', 'Monitoring', 'Reliability'].map(
              (tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
                  className="px-4 py-2 bg-surface border border-border rounded-lg text-sm text-text-secondary hover:border-accent-primary/50 hover:text-accent-primary transition-all duration-300 cursor-default"
                >
                  {tech}
                </motion.span>
              )
            )}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
