import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/common/SectionHeading'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About | DevOps Engineer',
  description: 'Learn about my background, expertise, and DevOps philosophy. Specialized in cloud infrastructure, Kubernetes, CI/CD, and production reliability.',
  openGraph: {
    title: 'About | DevOps Engineer',
    description: 'DevOps Engineer specializing in cloud infrastructure, Kubernetes, CI/CD, and production reliability.',
  },
}

const skills = {
  cloud: ['AWS', 'GCP', 'Azure', 'CloudFormation'],
  cicd: ['GitHub Actions', 'Jenkins', 'GitLab CI', 'CircleCI'],
  containers: ['Docker', 'Kubernetes', 'Helm', 'Docker Compose'],
  monitoring: ['Prometheus', 'Grafana', 'ELK Stack', 'Loki'],
  automation: ['Terraform', 'Ansible', 'Bash', 'Python'],
}

export default function About() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-background py-20">
          <Container>
            <SectionHeading
              title="About Me"
              subtitle="DevOps Engineer specializing in scalable cloud infrastructure, CI/CD automation, and production reliability"
            />
            <div className="max-w-3xl mx-auto">
              <div className="prose prose-lg max-w-none mb-12">
                <p className="text-text-secondary text-lg leading-relaxed mb-6">
                  I'm a DevOps Engineer with a passion for building reliable, scalable infrastructure that powers modern applications. I specialize in cloud platforms, container orchestration, and automation systems that reduce downtime, improve performance, and optimize costs.
                </p>
                <p className="text-text-secondary text-lg leading-relaxed mb-6">
                  My approach combines deep technical expertise with a focus on business outcomes, ensuring that infrastructure investments deliver real value.
                </p>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-section-bg py-20">
          <Container>
            <h2 className="text-3xl font-bold text-text-primary mb-8 text-center">
              Professional Journey
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="prose prose-lg max-w-none">
                <p className="text-text-secondary text-lg leading-relaxed mb-6">
                  My journey in DevOps has been driven by a fundamental belief: infrastructure should be invisible when it works and visible when it needs attention. I've worked extensively with AWS, implementing scalable architectures that handle real-world traffic patterns.
                </p>
                <p className="text-text-secondary text-lg leading-relaxed mb-6">
                  CI/CD automation is at the heart of modern software delivery, and I've built pipelines that reduce deployment time from hours to minutes while maintaining quality gates. Whether it's GitHub Actions, Jenkins, or GitLab CI, I focus on creating systems that developers trust and operations teams can maintain.
                </p>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-background py-20">
          <Container>
            <h2 className="text-3xl font-bold text-text-primary mb-8 text-center">
              Skills & Expertise
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(skills).map(([category, items]) => (
                <Card key={category} className="h-full">
                  <h3 className="text-xl font-bold text-text-primary mb-4 capitalize">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <Badge key={skill} variant="info">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-section-bg py-20">
          <Container>
            <h2 className="text-3xl font-bold text-text-primary mb-8 text-center">
              DevOps Philosophy
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="prose prose-lg max-w-none">
                <p className="text-text-secondary text-lg leading-relaxed mb-6">
                  My DevOps philosophy centers on three principles:
                </p>
                <ul className="list-disc list-inside text-text-secondary text-lg space-y-4 mb-6">
                  <li>
                    <strong className="text-text-primary">Reliability First</strong> - Systems must be designed to fail gracefully and recover automatically
                  </li>
                  <li>
                    <strong className="text-text-primary">Automation Everywhere</strong> - Manual processes are technical debt waiting to cause incidents
                  </li>
                  <li>
                    <strong className="text-text-primary">Observability Over Monitoring</strong> - Understanding system behavior requires comprehensive logging, metrics, and tracing
                  </li>
                </ul>
                <p className="text-text-secondary text-lg leading-relaxed">
                  I believe that great infrastructure enables teams to move fast without breaking things. It's not about using the latest tools—it's about choosing the right solutions for the problem at hand and implementing them with discipline.
                </p>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-background py-20">
          <Container>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Let's Connect
              </h2>
              <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
                Whether you're looking for DevOps expertise, infrastructure consulting, or just want to discuss cloud architecture, I'd love to hear from you.
              </p>
              <Button href="/contact" variant="primary">
                Get In Touch
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
