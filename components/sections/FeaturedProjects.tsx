'use client'

import { motion } from 'framer-motion'
import Container from '../layout/Container'
import SectionHeading from '../common/SectionHeading'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Badge from '../ui/Badge'

const projects = [
  {
    title: 'Cloud Infrastructure Automation',
    problem: 'Manual infrastructure deployment causing inconsistencies and delays',
    solution: 'Implemented Infrastructure as Code with Terraform, automated provisioning, and scalable architecture',
    tech: ['AWS', 'Terraform', 'Kubernetes', 'Prometheus'],
    href: '/projects/cloud-infrastructure',
  },
  {
    title: 'CI/CD + Kubernetes Pipeline',
    problem: 'Manual deployment processes leading to failures and long release cycles',
    solution: 'Built complete CI/CD pipeline with automated testing, containerization, and Kubernetes deployment',
    tech: ['GitHub Actions', 'Docker', 'Kubernetes', 'Helm'],
    href: '/projects/cicd-kubernetes',
  },
  {
    title: 'Monitoring Stack Implementation',
    problem: 'Limited visibility into system behavior and reactive incident response',
    solution: 'Deployed full observability stack with metrics, logs, tracing, and proactive alerting',
    tech: ['Prometheus', 'Grafana', 'ELK Stack', 'Alertmanager'],
    href: '/projects/monitoring-stack',
  },
]

export default function FeaturedProjects() {
  return (
    <section className="relative bg-background py-32 overflow-hidden">
      <div className="absolute inset-0 grid-background opacity-20" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            title="Featured Projects"
            subtitle="Real-world solutions to infrastructure challenges"
          />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
            >
              <Card hover delay={index * 0.1} className="h-full flex flex-col group">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-text-primary mb-3 group-hover:text-accent-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="mb-4 flex-1">
                    <p className="text-sm font-medium text-text-primary mb-2">
                      Problem:
                    </p>
                    <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                      {project.problem}
                    </p>
                    <p className="text-sm font-medium text-text-primary mb-2">
                      Solution:
                    </p>
                    <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="info">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.2 }}
                >
                  <Button href={project.href} variant="outline" className="w-full">
                    Read Case Study
                  </Button>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
