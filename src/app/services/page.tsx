import type { Metadata } from 'next'
import { PageBanner, ServiceCard, CTASection, SectionTitle } from '@/components/site'
import { services } from '@/data/services'

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Engineering, asset integrity, corrosion management, NDT inspection, fabrication, marine and industrial support services delivered by MVC Controls Ltd in Nigeria.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Our Services | MVC Controls Ltd',
    description: 'Engineering, asset integrity and industrial support services in Nigeria.',
    url: '/services',
    images: ['/images/hero/offshore-engineering.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Services | MVC Controls Ltd',
    description: 'Engineering, asset integrity and industrial support services in Nigeria.',
    images: ['/images/hero/offshore-engineering.png'],
  },
}

export default function ServicesPage() {
  return (
    <main id="main">
      <PageBanner
        eyebrow="OUR SERVICES"
        title="Engineering & industrial services."
        description="Integrated technical services covering the asset lifecycle, from project definition and inspection to fabrication, corrosion control and ongoing industrial support."
      />

      <section className="section-pad services-section">
        <div className="wrap">
          <SectionTitle
            eyebrow="WHAT WE DO"
            title="Comprehensive engineering & industrial solutions."
            body="Select a service to see how MVC Controls Ltd can support your operation."
          />

          <div className="service-grid">
            {services.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
