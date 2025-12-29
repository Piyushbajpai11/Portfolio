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
  description: 'DevOps services including cloud infrastructure setup, CI/CD automation, Docker containerization, Kubernetes deployment, monitoring setup, and cost optimization.',
  openGraph: {
    title: 'Services | DevOps Consulting',
    description: 'Professional DevOps services for cloud infrastructure, CI/CD, Docker, Kubernetes, and monitoring.',
  },
}

const services = [
  {
    title: 'Cloud Infrastructure Setup & Deployment',
    description: 'I help businesses design, deploy and manage scalable, secure cloud infrastructure. From initial setup to ongoing management, ensuring your infrastructure is reliable, secure, and cost-effective.',
    tools: ['AWS', 'VPC', 'Networking', 'Security Best Practices', 'Reliability Setup'],
    outcome: 'Production-ready cloud infrastructure that scales with your business and follows security best practices',
    icon: '☁️',
  },
  {
    title: 'CI/CD Pipeline Development & Automation',
    description: 'I implement CI/CD pipelines to automate testing, building and deployments, improving reliability and speed. Reduce deployment time from hours to minutes while maintaining quality gates.',
    tools: ['GitHub Actions', 'GitLab CI', 'Jenkins', 'Automated Testing', 'Quality Gates'],
    outcome: 'Faster, safer deployments with automated testing and reduced manual effort',
    icon: '⚙️',
  },
  {
    title: 'Docker & Containerization Services',
    description: 'I containerize applications using Docker and prepare them for scalable deployment. Modernize your apps, ease deployment, and improve portability across environments.',
    tools: ['Docker', 'Container Registry', 'Docker Compose', 'Multi-stage Builds'],
    outcome: 'Containerized applications ready for scalable deployment with improved portability',
    icon: '🐳',
  },
  {
    title: 'Kubernetes Setup & Configuration',
    description: 'I deploy and configure Kubernetes environments for scalable application orchestration. Even basic managed Kubernetes setup provides significant value for application scalability.',
    tools: ['Kubernetes', 'Helm', 'Kubernetes Manifests', 'Cluster Management'],
    outcome: 'Scalable Kubernetes environments for production application orchestration',
    icon: '☸️',
  },
  {
    title: 'Monitoring & Logging Setup',
    description: 'I implement monitoring, alerting and logging systems to maintain reliability and reduce downtime. This demonstrates professional production mindset and real DevOps expertise.',
    tools: ['Prometheus', 'Grafana', 'Loki', 'ELK Stack', 'CloudWatch', 'Alerting'],
    outcome: 'Comprehensive observability with proactive incident prevention and system reliability',
    icon: '📊',
  },
  {
    title: 'Cloud Cost Optimization',
    description: 'I help reduce cloud costs without affecting performance. Even basic awareness and optimization can significantly reduce infrastructure spending, especially valuable for startups.',
    tools: ['Cost Analysis', 'Resource Right-sizing', 'Reserved Instances', 'Optimization Strategies'],
    outcome: 'Reduced cloud costs while maintaining or improving performance',
    icon: '💰',
  },
]

export default function Services() {
  return (
    <>
      <Header />
      <main>
        <section className="relative bg-background py-20 overflow-hidden">
          <div className="absolute inset-0 grid-background opacity-20" />
          <Container className="relative z-10">
            <SectionHeading
              title="DevOps Services"
              subtitle="Professional services to help your business scale, automate, and optimize"
            />
            <div className="max-w-3xl mx-auto mb-12">
              <p className="text-text-secondary text-lg text-center leading-relaxed">
                I provide DevOps services that help businesses build reliable, scalable infrastructure. Whether you're a startup establishing DevOps practices or a growing company optimizing costs, I bring the expertise to make it happen.
              </p>
            </div>
          </Container>
        </section>

        <section className="relative bg-surface py-20 overflow-hidden">
          <div className="absolute inset-0 grid-background opacity-10" />
          <Container className="relative z-10">
            <h2 className="text-3xl font-bold text-text-primary mb-4 text-center">
              Services I Offer
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              {services.map((service, index) => (
                <Card key={index} hover className="h-full flex flex-col group">
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-3 group-hover:text-accent-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-text-secondary mb-4 flex-1 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-text-primary mb-2">
                      Tools & Technologies:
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
                    <p className="text-sm font-semibold text-accent-primary mb-1">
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

        <section className="relative bg-background py-20 overflow-hidden">
          <div className="absolute inset-0 grid-background opacity-20" />
          <Container className="relative z-10">
            <h2 className="text-3xl font-bold text-text-primary mb-8 text-center">
              Who This Is For
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Startups
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    Establishing DevOps practices from the ground up. Building scalable infrastructure that grows with your business.
                  </p>
                </Card>
                <Card>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Growing Companies
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    Scaling infrastructure, automating deployments, and optimizing costs as you grow.
                  </p>
                </Card>
                <Card>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Teams Needing DevOps Maturity
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    Implementing CI/CD, containerization, and monitoring to improve development velocity and reliability.
                  </p>
                </Card>
                <Card>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Cost-Conscious Businesses
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    Optimizing cloud spending without sacrificing performance. Reducing infrastructure costs while maintaining reliability.
                  </p>
                </Card>
              </div>
            </div>
          </Container>
        </section>

        <section className="relative bg-surface py-20 overflow-hidden">
          <div className="absolute inset-0 grid-background opacity-10" />
          <Container className="relative z-10">
            <h2 className="text-3xl font-bold text-text-primary mb-8 text-center">
              Why Work With Me
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Real DevOps Credibility
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    Focus on production-ready infrastructure, security best practices, and reliability. Not just tools—real DevOps mindset.
                  </p>
                </Card>
                <Card>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Professional Production Mindset
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    Monitoring, logging, and alerting are not afterthoughts—they're essential. This demonstrates real DevOps expertise.
                  </p>
                </Card>
                <Card>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Practical & Understandable
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    Services explained in business terms. You understand what you're getting and why it matters.
                  </p>
                </Card>
                <Card>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Value-Focused
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    From cost optimization to reliability improvements, every service delivers measurable business value.
                  </p>
                </Card>
              </div>
            </div>
          </Container>
        </section>

        <section className="relative bg-background py-20 overflow-hidden">
          <div className="absolute inset-0 grid-background opacity-20" />
          <Container className="relative z-10">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                Let's discuss how I can help with your DevOps needs. Whether it's infrastructure setup, CI/CD automation, containerization, or cost optimization, I'm here to help.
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
