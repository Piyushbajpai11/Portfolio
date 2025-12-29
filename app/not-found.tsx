import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-background py-20 min-h-[60vh] flex items-center">
          <Container>
            <div className="text-center max-w-2xl mx-auto">
              <h1 className="text-6xl font-bold text-text-primary mb-4">404</h1>
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Page Not Found
              </h2>
              <p className="text-text-secondary text-lg mb-8">
                The page you're looking for doesn't exist or has been moved.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button href="/" variant="primary">
                  Go Home
                </Button>
                <Button href="/contact" variant="outline">
                  Contact Me
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}

