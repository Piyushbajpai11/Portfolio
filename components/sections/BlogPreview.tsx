'use client'

import { motion } from 'framer-motion'
import Container from '../layout/Container'
import SectionHeading from '../common/SectionHeading'
import Card from '../ui/Card'
import Button from '../ui/Button'

const blogPosts = [
  {
    title: 'Building Production-Grade Kubernetes Clusters',
    summary: 'Lessons learned from deploying and managing Kubernetes in production environments.',
    date: '2024-01-15',
    href: '/blog/kubernetes-production',
  },
  {
    title: 'CI/CD Best Practices for DevOps Teams',
    summary: 'How to build reliable deployment pipelines that developers trust and operations teams can maintain.',
    date: '2024-01-10',
    href: '/blog/cicd-best-practices',
  },
  {
    title: 'Observability vs Monitoring: What Really Matters',
    summary: 'Understanding the difference and building systems that help you prevent problems before they impact users.',
    date: '2024-01-05',
    href: '/blog/observability-monitoring',
  },
]

export default function BlogPreview() {
  return (
    <section className="relative bg-surface py-32 overflow-hidden">
      <div className="absolute inset-0 grid-background opacity-20" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            title="Latest Articles"
            subtitle="DevOps insights, tutorials, and real-world lessons"
          />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
            >
              <Card hover delay={index * 0.1} className="h-full flex flex-col group">
                <div className="flex-1">
                  <p className="text-sm text-text-muted mb-3">
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                  <h3 className="text-xl font-semibold text-text-primary mb-3 group-hover:text-accent-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-text-secondary mb-4 leading-relaxed">{post.summary}</p>
                </div>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.2 }}
                >
                  <Button href={post.href} variant="outline" className="w-full">
                    Read More
                  </Button>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </div>
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <Button href="/blog" variant="primary">
              View All Articles
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
