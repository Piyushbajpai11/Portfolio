import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Piyush Bajpai | DevOps Engineer | Cloud Infrastructure & CI/CD Specialist',
  description: 'DevOps Engineer focused on building production-grade cloud platforms, Kubernetes environments, CI/CD automation, and monitoring systems for highly available applications.',
  openGraph: {
    title: 'Piyush Bajpai | DevOps Engineer | Cloud Infrastructure & CI/CD Specialist',
    description: 'DevOps Engineer focused on building production-grade cloud platforms, Kubernetes environments, CI/CD automation, and monitoring systems.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

