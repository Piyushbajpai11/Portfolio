'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Container from './Container'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    navigation: [
      { href: '/', label: 'Home' },
      { href: '/about', label: 'About' },
      { href: '/services', label: 'Services' },
      { href: '/portfolio', label: 'Portfolio' },
      { href: '/blog', label: 'Blog' },
      { href: '/contact', label: 'Contact' },
    ],
    legal: [
      { href: '/privacy', label: 'Privacy Policy' },
    ],
  }

  return (
    <footer className="relative bg-panel border-t border-border py-16 overflow-hidden">
      <div className="absolute inset-0 grid-background opacity-10" />
      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-lg font-bold text-text-primary mb-4">
              <span className="accent-gradient">Piyush Bajpai</span>
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              Building production-grade cloud infrastructure and CI/CD systems.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-sm font-semibold text-text-primary mb-4">Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.05, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-accent-primary text-sm transition-colors relative group inline-block"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-primary group-hover:w-full transition-all duration-300" />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-sm font-semibold text-text-primary mb-4">Connect</h4>
            <ul className="space-y-3 text-sm">
              {[
                { href: 'mailto:bajpaipiyush791@gmail.com', label: 'Email' },
                { href: 'https://github.com/Piyushbajpai11', label: 'GitHub', external: true },
                { href: 'https://www.linkedin.com/in/piyush-bajpai-9b1a981bb/', label: 'LinkedIn', external: true },
              ].map((item, index) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.05, duration: 0.3 }}
                  whileHover={{ x: 4 }}
                >
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="text-text-secondary hover:text-accent-primary transition-colors inline-flex items-center gap-2 group"
                  >
                    {item.label}
                    {item.external && (
                      <span className="text-xs text-text-muted group-hover:text-accent-primary transition-colors">→</span>
                    )}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-text-secondary text-sm">
            © {currentYear} Piyush Bajpai. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-text-secondary hover:text-accent-primary text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
      </Container>
    </footer>
  )
}
