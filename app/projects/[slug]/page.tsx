import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import ToolBadge from '@/components/common/ToolBadge'
import AnimatedSection from '@/components/projects/AnimatedSection'
import AnimatedTitle from '@/components/projects/AnimatedTitle'
import AnimatedButton from '@/components/projects/AnimatedButton'
import { notFound } from 'next/navigation'
import { getProjectBySlug, getProjectSlugs } from '@/lib/markdown'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  const slugs = getProjectSlugs()
  return slugs.map((slug) => ({
    slug: slug.replace('project-', '').replace('-', '-'),
  }))
}

const slugMap: Record<string, string> = {
  'cloud-infrastructure': 'project-01',
  'cicd-kubernetes': 'project-02',
  'monitoring-stack': 'project-03',
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const fileSlug = slugMap[params.slug] || params.slug
  const project = getProjectBySlug(fileSlug)
  
  if (!project) {
    return {
      title: 'Case Study Not Found',
    }
  }

  return {
    title: `${project.title} | Case Study`,
    description: `Detailed case study: ${project.problem.context.substring(0, 150)}...`,
  }
}

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string }
}) {
  const fileSlug = slugMap[params.slug] || params.slug
  const project = getProjectBySlug(fileSlug)

  if (!project) {
    notFound()
  }

  return (
    <>
      <Header />
      <main>
        <section className="relative bg-background py-20 overflow-hidden">
          <div className="absolute inset-0 grid-background opacity-20" />
          <Container className="relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <Button href="/portfolio" variant="outline">
                  ← Back to Portfolio
                </Button>
              </div>

              <AnimatedTitle
                delay={0.1}
                className="text-4xl md:text-5xl font-bold text-text-primary mb-12 bg-gradient-to-r from-text-primary to-text-primary/70 bg-clip-text"
              >
                {project.title}
              </AnimatedTitle>

              {/* Problem Section */}
              <AnimatedSection delay={0} className="mb-12 surface-panel p-8 rounded-xl border border-border hover:border-accent-primary/30 transition-all duration-300 shadow-lg hover:shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 bg-gradient-to-b from-accent-primary to-accent-secondary rounded-full" />
                  <h2 className="text-2xl font-bold text-text-primary">
                    Problem
                  </h2>
                </div>
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-accent-primary mb-3">
                    Challenge:
                  </h3>
                  <ul className="list-none space-y-3">
                    {project.problem.challenge.map((challenge, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-accent-primary mt-1.5">▸</span>
                        <span className="text-text-secondary leading-relaxed flex-1">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-border">
                  <h3 className="text-lg font-semibold text-accent-primary mb-3">
                    Context:
                  </h3>
                  <p className="text-text-secondary leading-relaxed text-lg">
                    {project.problem.context}
                  </p>
                </div>
              </AnimatedSection>

              {/* Solution Section */}
              <AnimatedSection delay={0.1} className="mb-12 surface-panel p-8 rounded-xl border border-border hover:border-accent-primary/30 transition-all duration-300 shadow-lg hover:shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 bg-gradient-to-b from-accent-primary to-accent-secondary rounded-full" />
                  <h2 className="text-2xl font-bold text-text-primary">
                    Solution
                  </h2>
                </div>
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-accent-primary mb-3">
                    Approach:
                  </h3>
                  <ul className="list-none space-y-3 mb-6">
                    {project.solution.approach.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-accent-primary mt-1.5">▸</span>
                        <span className="text-text-secondary leading-relaxed flex-1">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mb-6 pt-4 border-t border-border">
                  <h3 className="text-lg font-semibold text-accent-primary mb-3">
                    Implementation:
                  </h3>
                  <p className="text-text-secondary leading-relaxed text-lg mb-4">
                    {project.solution.implementation}
                  </p>
                  {project.solution.keyImprovements && (
                    <>
                      <h4 className="text-md font-semibold text-text-primary mb-3 mt-4">
                        Key Improvements:
                      </h4>
                      <ul className="list-none space-y-2">
                        {project.solution.keyImprovements.map((item, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="text-accent-primary mt-1.5 text-sm">•</span>
                            <span className="text-text-secondary leading-relaxed flex-1">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </AnimatedSection>

              {/* Architecture Section */}
              <AnimatedSection delay={0.2} className="mb-12 surface-panel p-8 rounded-xl border border-border hover:border-accent-primary/30 transition-all duration-300 shadow-lg hover:shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 bg-gradient-to-b from-accent-primary to-accent-secondary rounded-full" />
                  <h2 className="text-2xl font-bold text-text-primary">
                    Architecture
                  </h2>
                </div>
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-accent-primary mb-3">
                    Components:
                  </h3>
                  <ul className="list-none space-y-3 mb-6">
                    {project.architecture.components.map((component, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-accent-primary mt-1.5">▸</span>
                        <span className="text-text-secondary leading-relaxed flex-1">{component}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mb-6 pt-4 border-t border-border">
                  <h3 className="text-lg font-semibold text-accent-primary mb-3">
                    Flow:
                  </h3>
                  <div className="bg-panel p-4 rounded-lg border border-border font-mono text-sm text-text-secondary overflow-x-auto">
                    <pre className="whitespace-pre-wrap">{project.architecture.flow}</pre>
                  </div>
                </div>
                {project.architecture.diagram && (
                  <div className="pt-4 border-t border-border">
                    <h3 className="text-lg font-semibold text-accent-primary mb-3">
                      Diagram:
                    </h3>
                    <div className="bg-panel p-4 rounded-lg border border-border">
                      <div className="text-text-secondary leading-relaxed whitespace-pre-line">
                        {project.architecture.diagram.split('\n').map((line, index) => (
                          <p key={index} className="mb-1">{line}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </AnimatedSection>

              {/* Tools Section with Icons */}
              <AnimatedSection delay={0.3} className="mb-12 surface-panel p-8 rounded-xl border border-border hover:border-accent-primary/30 transition-all duration-300 shadow-lg hover:shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 bg-gradient-to-b from-accent-primary to-accent-secondary rounded-full" />
                  <h2 className="text-2xl font-bold text-text-primary">
                    Tools Used
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {project.tools.map((tool, index) => (
                    <ToolBadge key={index} tool={tool} index={index} />
                  ))}
                </div>
              </AnimatedSection>

              {/* Outcome Section */}
              <AnimatedSection delay={0.4} className="mb-12 surface-panel p-8 rounded-xl border border-border hover:border-accent-primary/30 transition-all duration-300 shadow-lg hover:shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 bg-gradient-to-b from-accent-primary to-accent-secondary rounded-full" />
                  <h2 className="text-2xl font-bold text-text-primary">
                    Outcome
                  </h2>
                </div>
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-accent-primary mb-3">
                    Results:
                  </h3>
                  <ul className="list-none space-y-3 mb-6">
                    {project.outcome.results.map((result, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-accent-primary mt-1.5">✓</span>
                        <span className="text-text-secondary leading-relaxed flex-1 text-lg">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-border">
                  <h3 className="text-lg font-semibold text-accent-primary mb-3">
                    Impact:
                  </h3>
                  <p className="text-text-secondary leading-relaxed text-lg">
                    {project.outcome.impact}
                  </p>
                </div>
              </AnimatedSection>

              {/* Learnings Section */}
              <AnimatedSection delay={0.5} className="mb-12 surface-panel p-8 rounded-xl border border-border hover:border-accent-primary/30 transition-all duration-300 shadow-lg hover:shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 bg-gradient-to-b from-accent-primary to-accent-secondary rounded-full" />
                  <h2 className="text-2xl font-bold text-text-primary">
                    Key Learnings
                  </h2>
                </div>
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-accent-primary mb-3">
                    Key Insights:
                  </h3>
                  <ul className="list-none space-y-3 mb-6">
                    {project.learnings.insights.map((insight, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-accent-primary mt-1.5">▸</span>
                        <span className="text-text-secondary leading-relaxed flex-1">{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {project.learnings.challenges && project.learnings.challenges.length > 0 && (
                  <div className="pt-4 border-t border-border">
                    <h3 className="text-lg font-semibold text-accent-primary mb-4">
                      Challenges Overcome:
                    </h3>
                    <div className="space-y-4">
                      {project.learnings.challenges.map((challenge, index) => (
                        <div
                          key={index}
                          className="bg-panel p-5 rounded-lg border border-border hover:border-accent-primary/30 transition-all"
                        >
                          <p className="text-text-primary font-semibold mb-2 flex items-start gap-2">
                            <span className="text-accent-primary">⚡</span>
                            <span>Challenge: {challenge.challenge}</span>
                          </p>
                          <p className="text-text-secondary ml-6">
                            <span className="font-semibold text-accent-primary">Solution:</span>{' '}
                            {challenge.solution}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </AnimatedSection>

              <AnimatedButton delay={0.6} className="mt-12 pt-8 border-t border-border">
                <Button href="/contact" variant="primary">
                  Interested in Similar Solutions? Contact Me
                </Button>
              </AnimatedButton>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
