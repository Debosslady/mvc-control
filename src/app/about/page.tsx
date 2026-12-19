
import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight, Compass, DraftingCompass, Target } from 'lucide-react'
import Link from 'next/link'
import { PageBanner, SectionTitle, ValuesGrid, ButtonLink, CheckList, CTASection } from '@/components/site'
import { company } from '@/data/company'

export const metadata: Metadata = {
  title: 'About MVC Controls Ltd',
  description: 'Learn about MVC Controls Ltd, its vision, mission, core values and engineering capabilities across oil and gas and industrial operations.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About MVC Controls Ltd',
    description: 'Our company, purpose and engineering capabilities.',
    url: '/about',
    images: ['/images/hero/offshore-engineering.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About MVC Controls Ltd',
    description: 'Our company, purpose and engineering capabilities.',
    images: ['/images/hero/offshore-engineering.png'],
  },
}

export default function AboutPage() {
  return (
    <main id="main">
      <PageBanner
        eyebrow="ABOUT MVC CONTROLS"
        title="Engineering with purpose."
        description="A Nigerian engineering and oil & gas service provider focused on asset performance, reliability and stakeholder value."
      />

      <section className="section-pad">
        <div className="wrap about-intro-grid">
          <div>
            <SectionTitle
              eyebrow="OUR COMPANY"
              title="Engineering support for critical operations."
            />
            <p className="about-lead">{company.description}</p>
            <p>
              Our service delivery covers cost estimating, conceptual design for
              project definition, risk analysis, front-end loading, value
              engineering and basic-to-detailed design across engineering
              disciplines.
            </p>
            <p>
              We support clients in improving asset performance and optimizing
              costs while keeping assets compliant with regulations. Our work
              aims to strengthen reliability and integrity, improve availability
              and productivity, and reduce maintenance and downtime costs.
            </p>
          </div>

          <div className="about-photo">
            <Image
              src="/images/about/african-engineers.png"
              alt="African engineering professionals reviewing plans at an industrial facility"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="about-capabilities section-pad">
        <div className="wrap">
          <SectionTitle
            eyebrow="WHAT WE DO"
            title="From project definition to ongoing asset support."
            body="Our multidisciplinary scope combines engineering thinking with practical industrial services."
          />

          <div className="about-cap-grid">
            <article>
              <DraftingCompass />
              <h3>Engineering & project definition</h3>
              <p>
                Cost estimating, conceptual design, risk analysis, front-end
                loading, value engineering and basic-to-detailed design.
              </p>
            </article>

            <article>
              <Compass />
              <h3>Asset integrity & reliability</h3>
              <p>
                Inspection, reliability engineering, maintenance planning and
                performance improvement support.
              </p>
            </article>

            <article>
              <Target />
              <h3>Construction & maintenance</h3>
              <p>
                Fabric maintenance, welding and fabrication, corrosion control,
                access and field services.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="vision-section section-pad">
        <div className="wrap vision-grid">
          <div className="vision-lead">
            <span className="eyebrow">
              <i />
              OUR DIRECTION
            </span>
            <h2>
              Guided by a clear <span>purpose.</span>
            </h2>
          </div>

          <article className="vision-card">
            <span>01 / VISION</span>
            <h3>Our vision</h3>
            <p>{company.vision}</p>
          </article>

          <article className="vision-card mission-card">
            <span>02 / MISSION</span>
            <h3>Our mission</h3>
            <p>{company.mission}</p>
          </article>
        </div>
      </section>

      <section className="values-section about-values section-pad">
        <Image
          src="/images/hero/engr.jpg"
          fill
          alt=""
          aria-hidden
          sizes="100vw"
        />
        <div className="values-backdrop" />

        <div className="wrap values-content">
          <div className="values-heading">
            <SectionTitle
              eyebrow="OUR CORE VALUES"
              title="The standards we hold ourselves to."
              body="Safety, integrity, innovation and excellence shape our approach."
              light
            />
          </div>
          <ValuesGrid />
        </div>
      </section>

      <section className="section-pad why-section">
        <div className="wrap why-grid">
          <div>
            <span className="eyebrow">
              <i />
              WHY WORK WITH US
            </span>
            <h2>Focused on performance that matters.</h2>
            <p>
              MVC Controls brings together engineering, project management and
              field service capabilities to address a broad range of asset and
              operational needs.
            </p>
          </div>

          <CheckList
            items={[
              'Integrated engineering and industrial service offering',
              'Support across onshore, offshore and marine settings',
              'Risk analysis and value engineering in project definition',
              'Maintenance planning and reliability focus',
              'Professionalism and integrity as stated company commitments',
            ]}
          />
        </div>
      </section>

      <CTASection title="Let’s talk about your operation." />
    </main>
  )
}
