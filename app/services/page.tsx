import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/common/SectionHeading'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services | DevOps Consulting & Cloud Infrastructure',
  description: 'DevOps services including cloud infrastructure, CI/CD automation, Kubernetes deployments, monitoring, and cost optimization for startups and businesses.',
  openGraph: {
    title: 'Services | DevOps Consulting',
    description: 'Professional DevOps services for cloud infrastructure, CI/CD, Kubernetes, and monitoring.',
  },
}

const services = [
  {
    title: 'Cloud Infrastructure & Deployment',
    description: 'Design and deploy production-ready cloud infrastructure on AWS, GCP, or Azure. From initial setup to scaling, I ensure your infrastructure is reliable, secure, and cost-effective.',
    tools: ['AWS', 'Terraform', 'CloudFormation', 'Networking'],
    outcome: 'Production-ready infrastructure that scales with your business',
  },
  {
    title: 'CI/CD Automation',
    description: 'Build automated deployment pipelines that reduce risk and accelerate releases. Automated testing, quality gates, and rollback strategies ensure reliable deployments.',
    tools: ['GitHub Actions', 'Jenkins', 'GitLab CI', 'ArgoCD'],
    outcome: 'Faster, safer deployments with reduced manual effort',
  },
  {
    title: 'Kubernetes & Container Orchestration',
    description: 'Containerize applications and deploy to production Kubernetes clusters. From cluster design to day-to-day operations, ensuring applications run reliably at scale.',
    tools: ['Kubernetes', 'Docker', 'Helm', 'Container Registry'],
    outcome: 'Scalable containerized applications with production-grade orchestration',
  },
  {
    title: 'Monitoring & Reliability',
    description: 'Implement comprehensive observability systems with metrics, logs, and tracing. Proactive alerting and dashboards help prevent problems before they impact users.',
    tools: ['Prometheus', 'Grafana', 'ELK Stack', 'Alertmanager'],
    outcome: 'Full visibility into system behavior with proactive incident prevention',
  },
  {
    title: 'Cost Optimization',
    description: 'Analyze and optimize cloud spending without sacrificing performance. Right-sizing resources, eliminating waste, and implementing cost-effective architectures.',
    tools: ['Cloud Cost Analysis', 'Resource Optimization', 'Reserved Instances'],
    outcome: 'Reduced cloud costs while maintaining or improving performance',
  },
]

export default function Services() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-background py-20">
          <Container>
            <SectionHeading
              title="DevOps Services"
              subtitle="Building reliable infrastructure that delivers business value"
            />
            <div className="max-w-3xl mx-auto mb-12">
              <div className="prose prose-lg max-w-none text-center">
                <p className="text-text-secondary text-lg">
                  I help startups, SaaS companies, and growing businesses build and maintain production-grade DevOps infrastructure. Whether you're establishing DevOps practices, scaling infrastructure, or optimizing costs, I bring the expertise to make it happen.
                </p>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-section-bg py-20">
          <Container>
            <h2 className="text-3xl font-bold text-text-primary mb-4 text-center">
              Who This Is For
            </h2>
            <div className="max-w-3xl mx-auto mb-12">
              <ul className="list-disc list-inside text-text-secondary text-lg space-y-2">
                <li>Startups needing to establish DevOps practices</li>
                <li>SaaS companies scaling infrastructure</li>
                <li>Businesses migrating to the cloud</li>
                <li>Teams needing DevOps maturity and automation</li>
                <li>Organizations optimizing cloud costs</li>
              </ul>
            </div>
          </Container>
        </section>

        <section className="bg-background py-20">
          <Container>
            <h2 className="text-3xl font-bold text-text-primary mb-12 text-center">
              Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card key={index} hover className="h-full flex flex-col">
                  <h3 className="text-xl font-bold text-text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="text-text-secondary mb-4 flex-1">
                    {service.description}
                  </p>
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-text-primary mb-2">
                      Tools:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.tools.map((tool) => (
                        <Badge key={tool} variant="info">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm font-semibold text-text-primary mb-1">
                      Outcome:
                    </p>
                    <p className="text-text-secondary text-sm">
                      {service.outcome}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-section-bg py-20">
          <Container>
            <h2 className="text-3xl font-bold text-text-primary mb-8 text-center">
              Why Work With Me
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <h3 className="text-lg font-bold text-text-primary mb-2">
                    Reliability Focus
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Systems designed to fail gracefully and recover automatically. Uptime and reliability are priorities.
                  </p>
                </Card>
                <Card>
                  <h3 className="text-lg font-bold text-text-primary mb-2">
                    Engineering Discipline
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Infrastructure as Code, comprehensive documentation, and maintainable solutions. No shortcuts.
                  </p>
                </Card>
                <Card>
                  <h3 className="text-lg font-bold text-text-primary mb-2">
                    Business Alignment
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Understanding how infrastructure decisions impact business outcomes—uptime, cost, velocity, and customer experience.
                  </p>
                </Card>
                <Card>
                  <h3 className="text-lg font-bold text-text-primary mb-2">
                    DevOps Mindset
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Automation-first approach, continuous improvement, and collaboration. Building systems that enable teams.
                  </p>
                </Card>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-background py-20">
          <Container>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
                Let's discuss how I can help with your DevOps needs. Whether it's infrastructure setup, CI/CD automation, or ongoing support, I'm here to help.
              </p>
              <Button href="/contact" variant="primary">
                Contact Me
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
