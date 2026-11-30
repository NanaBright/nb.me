import './globals.css'
import type { Metadata } from 'next'
import { Footer, Header } from '@/components/portfolio'
import { profile } from '@/lib/portfolio'
const title = 'Bright Yanchirah — Full-Stack Software Engineer'
const description = 'Full-stack software engineer in Accra, Ghana. 7+ years building APIs, backend services, and web applications with TypeScript, Node.js, Laravel, and PostgreSQL.'
export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: { default: title, template: '%s | Bright Yanchirah' },
  description,
  authors: [{ name: profile.name, url: profile.site }],
  icons: { icon: '/icon.svg' },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: profile.site, siteName: profile.name, locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}
export const viewport = { width: 'device-width', initialScale: 1 }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><div className="page"><Header />{children}<Footer /></div><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: profile.name, url: profile.site, sameAs: [profile.github, profile.linkedin], jobTitle: profile.title, knowsAbout: ['TypeScript', 'Node.js', 'NestJS', 'Laravel', 'PostgreSQL', 'React', 'Next.js'] }) }} /></body></html>
}
