import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Resume | DevOps Engineer',
  description: 'Download resume or view professional background, skills, and experience as a DevOps Engineer.',
  openGraph: {
    title: 'Resume | DevOps Engineer',
    description: 'DevOps Engineer resume and professional background.',
  },
}

export default function Resume() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-background py-20">
          <Container>
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-bold text-text-primary mb-8">
                Resume
              </h1>
              
              <div className="mb-8">
                <Button
                  href="/assets/resume.pdf"
                  variant="primary"
                  className="mb-4"
                >
                  Download PDF Resume
                </Button>
              </div>

              <div className="prose prose-lg max-w-none">
                <section className="mb-12">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Professional Summary
                  </h2>
                  <p className="text-text-secondary text-lg leading-relaxed">
                    DevOps Engineer with proven experience in cloud infrastructure, Kubernetes, CI/CD automation, and production reliability. Specialized in building scalable systems using AWS, Terraform, and modern DevOps practices. Focused on delivering business outcomes through reliable, automated, and cost-effective infrastructure solutions.
                  </p>
                </section>

                <section className="mb-12">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Core Skills
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-2">
                        Cloud Platforms
                      </h3>
                      <ul className="text-text-secondary list-disc list-inside space-y-1">
                        <li>AWS (EC2, S3, RDS, Lambda, ECS, EKS)</li>
                        <li>GCP (GKE, Cloud Run)</li>
                        <li>Azure (AKS, App Service)</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-2">
                        Container & Orchestration
                      </h3>
                      <ul className="text-text-secondary list-disc list-inside space-y-1">
                        <li>Docker</li>
                        <li>Kubernetes</li>
                        <li>Helm</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-2">
                        CI/CD
                      </h3>
                      <ul className="text-text-secondary list-disc list-inside space-y-1">
                        <li>GitHub Actions</li>
                        <li>Jenkins</li>
                        <li>GitLab CI</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-2">
                        Infrastructure as Code
                      </h3>
                      <ul className="text-text-secondary list-disc list-inside space-y-1">
                        <li>Terraform</li>
                        <li>Ansible</li>
                        <li>CloudFormation</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-2">
                        Monitoring & Observability
                      </h3>
                      <ul className="text-text-secondary list-disc list-inside space-y-1">
                        <li>Prometheus</li>
                        <li>Grafana</li>
                        <li>ELK Stack</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-2">
                        Scripting & Automation
                      </h3>
                      <ul className="text-text-secondary list-disc list-inside space-y-1">
                        <li>Bash</li>
                        <li>Python</li>
                        <li>PowerShell</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="mb-12">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Key Achievements
                  </h2>
                  <ul className="text-text-secondary text-lg space-y-3 list-disc list-inside">
                    <li>Reduced deployment time by 80% through CI/CD automation</li>
                    <li>Achieved 99.9% uptime for production systems</li>
                    <li>Reduced cloud costs by 30% through optimization</li>
                    <li>Implemented Kubernetes clusters serving 1M+ requests/day</li>
                    <li>Built monitoring systems preventing 50+ potential incidents</li>
                  </ul>
                </section>

                <div className="mt-12 pt-8 border-t border-border">
                  <Button href="/contact" variant="primary">
                    Get In Touch
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}

