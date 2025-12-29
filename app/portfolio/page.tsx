import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/common/SectionHeading'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolio | DevOps Projects & Case Studies',
  description: 'Explore DevOps projects including cloud infrastructure automation, CI/CD pipelines, Kubernetes deployments, and monitoring implementations.',
  openGraph: {
    title: 'Portfolio | DevOps Projects',
    description: 'DevOps projects and case studies showcasing cloud infrastructure, CI/CD, and Kubernetes expertise.',
  },
}

const projects = [
  {
    title: 'Cloud Infrastructure Automation for Scalable Web Platform',
    problem: 'Manual infrastructure deployment causing inconsistencies and scaling limitations',
    solution: 'Implemented Infrastructure as Code with Terraform, automated provisioning, and scalable architecture design',
    tech: ['AWS', 'Terraform', 'Kubernetes', 'Prometheus', 'Grafana', 'GitHub Actions'],
    href: '/projects/cloud-infrastructure',
  },
  {
    title: 'CI/CD + Kubernetes Deployment Pipeline',
    problem: 'Manual deployment processes leading to failures and inconsistent release cycles',
    solution: 'Built complete CI/CD pipeline with automated testing, containerization, and Kubernetes deployment automation',
    tech: ['GitHub Actions', 'Docker', 'Kubernetes', 'Helm', 'ArgoCD', 'Prometheus'],
    href: '/projects/cicd-kubernetes',
  },
  {
    title: 'Monitoring Stack & Observability Implementation',
    problem: 'Limited visibility into system behavior and reactive incident response',
    solution: 'Deployed full observability stack with metrics, logs, tracing, and proactive alerting systems',
    tech: ['Prometheus', 'Grafana', 'ELK Stack', 'Loki', 'Alertmanager', 'Kubernetes'],
    href: '/projects/monitoring-stack',
  },
]

export default function Portfolio() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-background py-20">
          <Container>
            <SectionHeading
              title="Portfolio"
              subtitle="DevOps projects and case studies demonstrating real-world solutions"
            />
            <div className="max-w-3xl mx-auto mb-12">
              <p className="text-text-secondary text-lg text-center">
                Each project represents a real-world challenge solved with DevOps best practices, modern tools, and a focus on reliability and automation.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <Card key={index} hover className="h-full flex flex-col">
                  <h3 className="text-xl font-bold text-text-primary mb-3">
                    {project.title}
                  </h3>
                  <div className="mb-4 flex-1">
                    <p className="text-sm font-semibold text-text-primary mb-2">
                      Problem:
                    </p>
                    <p className="text-text-secondary text-sm mb-4">
                      {project.problem}
                    </p>
                    <p className="text-sm font-semibold text-text-primary mb-2">
                      Solution:
                    </p>
                    <p className="text-text-secondary text-sm mb-4">
                      {project.solution}
                    </p>
                  </div>
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-text-primary mb-2">
                      Tech Stack:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="info">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button href={project.href} variant="outline" className="w-full">
                    Read Case Study
                  </Button>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
