import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import ValueProposition from '@/components/sections/ValueProposition'
import FeaturedProjects from '@/components/sections/FeaturedProjects'
import BlogPreview from '@/components/sections/BlogPreview'
import CTASection from '@/components/common/CTASection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home | DevOps Engineer | Cloud Infrastructure & CI/CD Specialist',
  description: 'DevOps Engineer focused on building production-grade cloud platforms, Kubernetes environments, CI/CD automation, and monitoring systems for highly available applications.',
  openGraph: {
    title: 'DevOps Engineer | Cloud Infrastructure & CI/CD Specialist',
    description: 'Building production-grade cloud platforms, Kubernetes environments, CI/CD automation, and monitoring systems.',
    type: 'website',
  },
}

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <ValueProposition />
        <FeaturedProjects />
        <BlogPreview />
        <CTASection
          title="Let's Work Together"
          description="Need help with scalable cloud infrastructure, CI/CD automation, or Kubernetes deployments?"
          primaryCTA={{ label: 'Contact Me', href: '/contact' }}
          secondaryCTA={{ label: 'View Resume', href: '/resume' }}
        />
      </main>
      <Footer />
    </>
  )
}
