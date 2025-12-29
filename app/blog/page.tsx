import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/common/SectionHeading'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog | DevOps Articles & Tutorials',
  description: 'DevOps articles, tutorials, and insights on cloud infrastructure, Kubernetes, CI/CD, monitoring, and best practices.',
  openGraph: {
    title: 'Blog | DevOps Articles',
    description: 'DevOps articles and tutorials on cloud infrastructure, Kubernetes, and CI/CD.',
  },
}

const blogPosts = [
  {
    title: 'Building Production-Grade Kubernetes Clusters',
    summary: 'Lessons learned from deploying and managing Kubernetes in production environments. Covering cluster design, networking, security, and day-to-day operations.',
    date: '2024-01-15',
    readTime: '8 min read',
    tags: ['Kubernetes', 'DevOps', 'Production'],
    href: '/blog/kubernetes-production',
  },
  {
    title: 'CI/CD Best Practices for DevOps Teams',
    summary: 'How to build reliable deployment pipelines that developers trust and operations teams can maintain. Covering testing strategies, quality gates, and rollback capabilities.',
    date: '2024-01-10',
    readTime: '6 min read',
    tags: ['CI/CD', 'DevOps', 'Automation'],
    href: '/blog/cicd-best-practices',
  },
  {
    title: 'Observability vs Monitoring: What Really Matters',
    summary: 'Understanding the difference between observability and monitoring, and building systems that help you prevent problems before they impact users.',
    date: '2024-01-05',
    readTime: '7 min read',
    tags: ['Monitoring', 'Observability', 'DevOps'],
    href: '/blog/observability-monitoring',
  },
  {
    title: 'Terraform Best Practices for Infrastructure as Code',
    summary: 'Writing maintainable, scalable Terraform code. Module design, state management, and collaboration patterns for infrastructure teams.',
    date: '2023-12-28',
    readTime: '9 min read',
    tags: ['Terraform', 'IaC', 'DevOps'],
    href: '/blog/terraform-best-practices',
  },
  {
    title: 'Cost Optimization Strategies for AWS Infrastructure',
    summary: 'Practical approaches to reducing cloud costs without sacrificing performance. Right-sizing, reserved instances, and architectural optimizations.',
    date: '2023-12-20',
    readTime: '10 min read',
    tags: ['AWS', 'Cost Optimization', 'Cloud'],
    href: '/blog/aws-cost-optimization',
  },
  {
    title: 'Implementing GitOps with ArgoCD',
    summary: 'How to implement GitOps workflows using ArgoCD for Kubernetes deployments. Declarative configuration, automated sync, and best practices.',
    date: '2023-12-15',
    readTime: '8 min read',
    tags: ['GitOps', 'ArgoCD', 'Kubernetes'],
    href: '/blog/gitops-argocd',
  },
]

export default function Blog() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-background py-20">
          <Container>
            <SectionHeading
              title="DevOps Blog"
              subtitle="Articles, tutorials, and insights on cloud infrastructure, Kubernetes, CI/CD, and DevOps best practices"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <Card key={index} hover className="h-full flex flex-col">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-sm text-text-secondary mb-3">
                      <span>
                        {new Date(post.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-xl font-bold text-text-primary mb-3">
                      {post.title}
                    </h3>
                    <p className="text-text-secondary mb-4">{post.summary}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-section-bg text-text-primary rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button
                    href={post.href}
                    variant="outline"
                    className="w-full"
                  >
                    Read Article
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
