
import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { Header, Footer, WhatsAppButton } from '@/components/site'
import { company } from '@/data/company'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.mvccontrolsltd.com'

const description =
  'Nigerian engineering and oil & gas service provider delivering asset integrity, corrosion management, inspection, fabrication and industrial support services.'

const socialLinks = [
  process.env.NEXT_PUBLIC_FACEBOOK_URL,
  process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  process.env.NEXT_PUBLIC_LINKEDIN_URL,
  process.env.NEXT_PUBLIC_X_URL,
].filter(Boolean)

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'MVC Controls Ltd | Engineering & Asset Integrity',
    template: '%s | MVC Controls Ltd',
  },
  description,
  applicationName: 'MVC Controls Ltd',
  icons: {
    icon: '/logo.jpeg',
    shortcut: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    siteName: 'MVC Controls Ltd',
    title: 'MVC Controls Ltd | Engineering & Asset Integrity',
    description,
    url: siteUrl,
    images: [
      {
        url: '/images/hero/offshore-engineering.png',
        width: 1200,
        height: 630,
        alt: 'Industrial engineering environment',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MVC Controls Ltd | Engineering & Asset Integrity',
    description,
    images: ['/images/hero/offshore-engineering.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0b1c31',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EngineeringService',
  name: company.name,
  url: siteUrl,
  description: company.description,
  email: company.email,
  telephone: company.phones,
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address,
    addressCountry: 'NG',
  },
  sameAs: socialLinks,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />

        <Header />
        {children}
        <Footer />
        <WhatsAppButton />

        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
