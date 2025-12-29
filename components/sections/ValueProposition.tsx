'use client'

import { motion } from 'framer-motion'
import Container from '../layout/Container'
import SectionHeading from '../common/SectionHeading'
import Card from '../ui/Card'

const capabilities = [
  {
    title: 'Cloud Infrastructure',
    description: 'Design and deploy scalable, reliable cloud architectures on AWS, GCP, and Azure. Production-ready infrastructure that handles real-world traffic patterns.',
    tools: 'AWS · Terraform · Kubernetes',
    icon: '☁️',
  },
  {
    title: 'CI/CD Automation',
    description: 'Build automated deployment pipelines that reduce deployment time from hours to minutes while maintaining quality gates and rollback capabilities.',
    tools: 'GitHub Actions · Jenkins · GitLab CI',
    icon: '⚙️',
  },
  {
    title: 'Reliability & Monitoring',
    description: 'Implement comprehensive observability systems with metrics, logs, and tracing. Prevent problems before they impact users with proactive monitoring.',
    tools: 'Prometheus · Grafana · ELK Stack',
    icon: '📊',
  },
]

export default function ValueProposition() {
  return (
    <section className="relative bg-surface py-32 overflow-hidden">
      <div className="absolute inset-0 grid-background opacity-20" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            title="What I Do"
            subtitle="Building reliable infrastructure that powers modern applications"
          />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15, ease: [0.4, 0, 0.2, 1] }}
            >
              <Card hover delay={index * 0.1} className="h-full group">
                <div className="text-3xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {capability.icon}
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">
                  {capability.title}
                </h3>
                <p className="text-text-secondary mb-4 leading-relaxed">
                  {capability.description}
                </p>
                <p className="text-sm text-accent-primary font-medium">
                  {capability.tools}
                </p>
                <div className="mt-4 h-0.5 bg-gradient-to-r from-accent-secondary to-accent-primary rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
