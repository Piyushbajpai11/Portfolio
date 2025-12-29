import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Container from '@/components/layout/Container'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for the DevOps portfolio website.',
}

export default function Privacy() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-background py-20">
          <Container>
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-bold text-text-primary mb-8">
                Privacy Policy
              </h1>
              
              <div className="prose prose-lg max-w-none">
                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Information We Collect
                  </h2>
                  <p className="text-text-secondary leading-relaxed">
                    When you use the contact form, we collect your name, email address, and message content. This information is used solely to respond to your inquiry.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    How We Use Your Information
                  </h2>
                  <p className="text-text-secondary leading-relaxed">
                    We use the information you provide to respond to your inquiries and communicate with you. We do not sell, trade, or share your personal information with third parties.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Analytics
                  </h2>
                  <p className="text-text-secondary leading-relaxed">
                    This website uses Google Analytics to understand how visitors interact with the site. This helps us improve the user experience. Google Analytics may use cookies to collect anonymous usage data.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Contact
                  </h2>
                  <p className="text-text-secondary leading-relaxed">
                    If you have questions about this privacy policy, please contact us through the contact form.
                  </p>
                </section>

                <section>
                  <p className="text-text-secondary text-sm">
                    Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </section>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}

