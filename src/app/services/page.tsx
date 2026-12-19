
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/data/services'
import {
  ButtonLink,
  CheckList,
  CTASection,
  SectionTitle,
} from '@/components/site'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)

  if (!service) return {}

  const description = `${service.summary} Learn about the scope and capabilities offered by MVC Controls Ltd in Nigeria.`

  return {
    title: service.title,
    description,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | MVC Controls Ltd`,
      description,
      url: `/services/${service.slug}`,
      images: [
        {
          url: service.image,
          alt: service.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.title,
      description,
      images: [service.image],
    },
  }
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)

  if (!service) notFound()

  const related = services
    .filter((item) => item.slug !== slug)
    .slice(0, 3)

  return (
    <main id="main">
      <section className="service-detail-hero">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          priority
          sizes="100vw"
        />

        <div className="service-detail-overlay" />

        <div className="wrap service-detail-copy">
          <div className="breadcrumbs">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/services">Services</Link>
            <span>/</span>
            <span>{service.title}</span>
          </div>

          <span className="eyebrow eyebrow-light">
            <i />
            ENGINEERING & INDUSTRIAL SERVICES
          </span>

          <h1>{service.title}</h1>
          <p>{service.summary}</p>

          <ButtonLink href="/contact" variant="red">
            Discuss this service
          </ButtonLink>
        </div>
      </section>

      <section className="section-pad">
        <div className="wrap detail-grid">
          <div className="detail-main">
            <span className="eyebrow">
              <i />
              SERVICE OVERVIEW
            </span>

            <h2>Technical scope, shaped around operational needs.</h2>

            <p className="detail-intro">{service.intro}</p>

            <div className="detail-photo">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 800px) 100vw, 60vw"
              />
            </div>

            <SectionTitle
              eyebrow="SCOPE OF WORK"
              title="Capabilities within this service."
              body="Specific scope is shaped to the asset, operating context and client requirements."
            />

            <CheckList items={service.scope || []} />
          </div>

          <aside className="detail-aside">
            <div className="aside-card">
              <span className="eyebrow">
                <i />
                RELATED SERVICES
              </span>

              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                >
                  <span>{item.title}</span>
                  <ArrowUpRight size={16} />
                </Link>
              ))}

              <ButtonLink href="/services" variant="outline">
                All services
              </ButtonLink>
            </div>

            <div className="aside-note">
              <span>LET’S TALK</span>
              <h3>
                Need a service scope tailored to your operation?
              </h3>
              <p>
                Share your requirements with the MVC Controls team.
              </p>
              <Link href="/contact">
                Contact us <ArrowUpRight size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CTASection
        title={`Talk with us about ${service.title.toLowerCase()}.`}
      />
    </main>
  )
}
