import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import TechStackIcons from '@/components/common/TechStackIcons'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Resume | DevOps Engineer',
  description: 'Download resume or view professional background, skills, and experience as a DevOps Engineer.',
  openGraph: {
    title: 'Resume | DevOps Engineer',
    description: 'DevOps Engineer resume and professional background.',
  },
}

const skills = {
  cloud: [
    'AWS (EC2, S3, RDS, Lambda, ECS, EKS)',
    'GCP (GKE, Cloud Run)',
    'Azure (AKS, App Service)',
  ],
  containers: [
    'Docker',
    'Kubernetes',
    'Helm',
    'Docker Compose',
  ],
  cicd: [
    'GitHub Actions',
    'Jenkins',
    'GitLab CI',
    'CircleCI',
    'ArgoCD',
  ],
  iac: [
    'Terraform',
    'Ansible',
    'CloudFormation',
    'Pulumi',
  ],
  monitoring: [
    'Prometheus',
    'Grafana',
    'ELK Stack',
    'Loki',
    'CloudWatch',
    'Datadog',
  ],
  scripting: [
    'Bash',
    'Python',
    'PowerShell',
  ],
}

export default function Resume() {
  return (
    <>
      <Header />
      <main>
        <section className="relative bg-background py-20 overflow-hidden">
          <div className="absolute inset-0 grid-background opacity-20" />
          <Container className="relative z-10">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-8">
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
                  <h2 className="text-2xl font-bold text-text-primary mb-6">
                    Core Skills
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="surface-panel p-6 rounded-lg border border-border hover:border-accent-primary/30 transition-colors">
                      <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                        <span className="text-2xl">☁️</span>
                        Cloud Platforms
                      </h3>
                      <TechStackIcons items={skills.cloud} />
                    </div>
                    <div className="surface-panel p-6 rounded-lg border border-border hover:border-accent-primary/30 transition-colors">
                      <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                        <span className="text-2xl">🐳</span>
                        Container & Orchestration
                      </h3>
                      <TechStackIcons items={skills.containers} />
                    </div>
                    <div className="surface-panel p-6 rounded-lg border border-border hover:border-accent-primary/30 transition-colors">
                      <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                        <span className="text-2xl">⚙️</span>
                        CI/CD
                      </h3>
                      <TechStackIcons items={skills.cicd} />
                    </div>
                    <div className="surface-panel p-6 rounded-lg border border-border hover:border-accent-primary/30 transition-colors">
                      <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                        <span className="text-2xl">🏗️</span>
                        Infrastructure as Code
                      </h3>
                      <TechStackIcons items={skills.iac} />
                    </div>
                    <div className="surface-panel p-6 rounded-lg border border-border hover:border-accent-primary/30 transition-colors">
                      <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                        <span className="text-2xl">📊</span>
                        Monitoring & Observability
                      </h3>
                      <TechStackIcons items={skills.monitoring} />
                    </div>
                    <div className="surface-panel p-6 rounded-lg border border-border hover:border-accent-primary/30 transition-colors">
                      <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                        <span className="text-2xl">💻</span>
                        Scripting & Automation
                      </h3>
                      <TechStackIcons items={skills.scripting} />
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
