import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Container from '@/components/layout/Container'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Case Study | DevOps Project',
  description: 'Detailed case study of a DevOps project implementation.',
}

const caseStudies: Record<string, any> = {
  'cloud-infrastructure': {
    title: 'Cloud Infrastructure Automation for Scalable Web Platform',
    problem: 'A growing web platform was facing challenges with manual infrastructure deployment, inconsistent environments, scaling limitations, and high operational overhead. Deployments were error-prone and time-consuming.',
    solution: 'Implemented a complete Infrastructure as Code solution using Terraform to automate provisioning across multiple AWS regions. Designed a scalable architecture with auto-scaling groups, load balancers, and managed databases. Integrated monitoring with Prometheus and Grafana for real-time visibility.',
    architecture: 'The architecture consists of multiple tiers: Application Load Balancers distributing traffic to auto-scaling EC2 instances, RDS databases with read replicas, S3 for static assets, CloudFront for CDN, and a comprehensive monitoring stack. All infrastructure is defined as code and version-controlled.',
    tools: ['AWS (EC2, RDS, S3, CloudFront)', 'Terraform', 'Kubernetes', 'Prometheus', 'Grafana', 'GitHub Actions'],
    outcome: 'Reduced deployment time by 80%, achieved 99.9% uptime, and enabled horizontal scaling to handle 10x traffic. Infrastructure changes are now version-controlled and reproducible.',
    learnings: [
      'Infrastructure as Code is essential for reliability and reproducibility',
      'Automated scaling prevents both over-provisioning and under-provisioning',
      'Comprehensive monitoring is critical for production systems',
      'Version-controlled infrastructure enables safe experimentation',
    ],
  },
  'cicd-kubernetes': {
    title: 'CI/CD + Kubernetes Deployment Pipeline',
    problem: 'Manual deployment processes were causing deployment failures, inconsistent release cycles, lack of automated testing, and difficulty rolling back when issues occurred.',
    solution: 'Built a complete CI/CD pipeline using GitHub Actions that automates testing, building Docker images, and deploying to Kubernetes clusters. Implemented automated testing at multiple stages, containerization with Docker, and Helm charts for Kubernetes deployments. Added ArgoCD for GitOps-based continuous deployment.',
    architecture: 'The pipeline follows a multi-stage approach: source code triggers → automated testing → Docker image build → security scanning → push to container registry → Helm chart deployment to Kubernetes → automated smoke tests → rollback capability on failure.',
    tools: ['GitHub Actions', 'Docker', 'Kubernetes', 'Helm', 'ArgoCD', 'Prometheus'],
    outcome: 'Deployment frequency increased from weekly to multiple times per day. Failure rate reduced by 90%, and recovery time improved from hours to minutes. Developer productivity increased significantly.',
    learnings: [
      'Automated testing at every stage prevents bad code from reaching production',
      'Containerization ensures consistency across environments',
      'GitOps approach provides better visibility and control',
      'Rollback strategies are essential for production confidence',
    ],
  },
  'monitoring-stack': {
    title: 'Monitoring Stack & Observability Implementation',
    problem: 'Limited visibility into system behavior, reactive incident response, lack of comprehensive logging, and no centralized monitoring made it difficult to understand system health and troubleshoot issues.',
    solution: 'Deployed a full observability stack with Prometheus for metrics collection, Grafana for visualization, ELK Stack for log aggregation, and Alertmanager for proactive alerting. Implemented distributed tracing and created comprehensive dashboards for different stakeholders.',
    architecture: 'Metrics are collected by Prometheus from various exporters, logs are aggregated in ELK Stack, and traces are collected via OpenTelemetry. Grafana provides unified visualization, and Alertmanager sends alerts based on defined rules. All components run in Kubernetes.',
    tools: ['Prometheus', 'Grafana', 'ELK Stack', 'Loki', 'Alertmanager', 'Jaeger', 'Kubernetes'],
    outcome: 'Incident detection time reduced from hours to minutes. Mean time to resolution improved by 70%. Proactive problem identification prevents 50+ potential incidents monthly. Better system understanding enables data-driven decisions.',
    learnings: [
      'Observability (metrics, logs, traces) provides complete system understanding',
      'Proactive alerting prevents incidents from impacting users',
      'Dashboards should be tailored to different stakeholder needs',
      'Alert fatigue is a real problem—focus on actionable alerts',
    ],
  },
}

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string }
}) {
  const caseStudy = caseStudies[params.slug]

  if (!caseStudy) {
    notFound()
  }

  return (
    <>
      <Header />
      <main>
        <section className="bg-background py-20">
          <Container>
            <div className="max-w-4xl mx-auto">
              <Button href="/portfolio" variant="outline" className="mb-8">
                ← Back to Portfolio
              </Button>

              <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
                {caseStudy.title}
              </h1>

              <div className="prose prose-lg max-w-none">
                <section className="mb-12">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Problem
                  </h2>
                  <p className="text-text-secondary text-lg leading-relaxed">
                    {caseStudy.problem}
                  </p>
                </section>

                <section className="mb-12">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Solution
                  </h2>
                  <p className="text-text-secondary text-lg leading-relaxed">
                    {caseStudy.solution}
                  </p>
                </section>

                <section className="mb-12">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Architecture
                  </h2>
                  <p className="text-text-secondary text-lg leading-relaxed">
                    {caseStudy.architecture}
                  </p>
                </section>

                <section className="mb-12">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Tools Used
                  </h2>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {caseStudy.tools.map((tool: string) => (
                      <Badge key={tool} variant="info">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </section>

                <section className="mb-12">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Outcome
                  </h2>
                  <p className="text-text-secondary text-lg leading-relaxed">
                    {caseStudy.outcome}
                  </p>
                </section>

                <section className="mb-12">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Key Learnings
                  </h2>
                  <ul className="list-disc list-inside text-text-secondary text-lg space-y-2">
                    {caseStudy.learnings.map((learning: string, index: number) => (
                      <li key={index}>{learning}</li>
                    ))}
                  </ul>
                </section>
              </div>

              <div className="mt-12 pt-8 border-t border-border">
                <Button href="/contact" variant="primary">
                  Interested in Similar Solutions? Contact Me
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}

