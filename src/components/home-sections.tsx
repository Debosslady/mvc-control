'use client'
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';


import {
  ArrowRight,
  ArrowUpRight,
  Factory,
  Settings2,
  ShieldCheck,
  Waves,
} from 'lucide-react';

import { company, client } from '@/data/company';
import { industries, services } from '@/data/services';

import {
  ButtonLink,
  CheckList,
  SectionTitle,
  ServiceCard,
  ValuesGrid,
} from '@/components/site';

// ==========================================
// 1. HOME HERO SECTION
// ==========================================

export function HomeHero() {
  return (
    <section className="home-hero">
      <Image
        src="/images/hero/engr1.jpg"
        alt="Offshore oil and gas platform illuminated at dusk"
        fill
        priority
        sizes="100vw"
        className="hero-photo"
      />

      <div className="hero-overlay" />

      <div className="wrap hero-content">
        <div className="hero-text">
          <span className="eyebrow eyebrow-light">
            <i />
            ENGINEERING EXCELLENCE. ASSET RELIABILITY.
          </span>

          <h1 className="htext">
            Protecting assets.
            <br />
            <span>Strengthening operations.</span>
            <br />
            Delivering reliability.
          </h1>

          <p className="ptext">
            MVC Controls Ltd provides integrated engineering,
            asset integrity, corrosion management and industrial
            support services for critical operations.
          </p>

          <div className="hero-actions">
            <ButtonLink href="/services" variant="red">
              Explore our services
            </ButtonLink>

            <ButtonLink href="/contact" variant="outline">
              Talk to our team
            </ButtonLink>
          </div>
        </div>

        {/* <div className="hero-bottom">
          <span>
            01 / 10 <i />
          </span>

          <span>
            ENGINEERING · INTEGRITY · INDUSTRIAL SUPPORT
          </span>

          <a
            href="#intro"
            aria-label="Scroll to company introduction"
          >
            <ArrowRight size={17} />
          </a>
        </div> */}
      </div>

      {/* <div className="hero-stamp">
        <span>BUILT AROUND</span>

        <b>
          ASSET
          <br />
          PERFORMANCE
        </b>

        <i />
      </div> */}
    </section>
  );
}


// ==========================================
// 2. COMPANY INTRODUCTION SECTION
// ==========================================

export function CompanyIntro() {
  return (
    <section
      className="intro-section section-pad"
      id="intro"
    >
      <div className="wrap intro-grid">

        {/* Introduction Image */}

        <div className="intro-image">
          <Image
            src="/images/about/african-engineers.png"
            alt="African engineering professionals reviewing plans at an industrial facility"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />

          <div className="image-caption">
            <span>Engineering support</span>

            <b>
              Rooted in Nigeria. Focused on operational performance.
            </b>
          </div>

          <div className="image-marker">
            MVC <span>／</span> 01
          </div>
        </div>

        {/* Introduction Text */}

        <div className="intro-copy">
          <span className="eyebrow">
            <i />
            WHO WE ARE
          </span>

          <h2>
            Engineering solutions built around{' '}
            <span>asset performance.</span>
          </h2>

          <p>
            MVC Controls Ltd is an engineering and oil & gas
            service provider incorporated under the laws of the
            Federal Republic of Nigeria. We deliver project
            management, fabric maintenance, construction and
            engineering services.
          </p>

          <p>
            From cost estimating and conceptual design to risk
            analysis, front-end loading, value engineering and
            detailed design, we support clients in improving
            asset reliability, optimizing costs and maintaining
            regulatory compliance.
          </p>

          <CheckList
            items={[
              'Asset integrity and reliability management',
              'Engineering, construction and project support',
              'Maintenance planning and cost optimisation',
            ]}
          />

          <ButtonLink href="/about">
            Learn more about MVC
          </ButtonLink>
        </div>

      </div>
    </section>
  );
}


// ==========================================
// 3. CAPABILITY BAND SECTION
// ==========================================

export function CapabilityBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const items = [
    {
      icon: ShieldCheck,
      title: 'Asset Integrity',
      text: 'Reliability programmes, asset inspection and performance assurance.',
    },
    {
      icon: Settings2,
      title: 'Engineering & Construction',
      text: 'Professional project planning, engineering and execution.',
    },
    {
      icon: Factory,
      title: 'Corrosion Control',
      text: 'Advanced protection, monitoring and maintenance solutions.',
    },
    {
      icon: Waves,
      title: 'Industrial & Marine',
      text: 'Specialised technical support across industrial and marine operations.',
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`capability-band ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="wrap">
        <div className="capability-grid">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="capability-card"
                style={{
                  transitionDelay: `${index * 150}ms`,
                }}
              >
                <div className="capability-card-top">
                  <span className="cap-index">
                    0{index + 1}
                  </span>

                  <div className="capability-icon">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>
                </div>

                <div className="capability-card-content">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>

                <div className="capability-card-line" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}





// ==========================================
// 4. SERVICES SECTION
// ==========================================

export function ServicesSection() {
  return (
    <section className="services-section section-pad">
      <div className="wrap">

        <div className="services-heading">
          <SectionTitle
            eyebrow="WHAT WE DO"
            title="Comprehensive engineering & industrial solutions."
            body="Integrated technical services designed to support asset performance through every stage of operation."
          />

          <ButtonLink href="/services" variant="outline">
            All capabilities
          </ButtonLink>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
}


// ==========================================
// 5. COMPANY VALUES SECTION
// ==========================================

export function ValuesSection() {
  return (
    <section className="values-section section-pad">
      <Image
        src="/images/hero/offshore-engineering.png"
        fill
        alt=""
        aria-hidden
        sizes="100vw"
      />

      <div className="values-backdrop" />

      <div className="wrap values-content">

        <div className="values-heading">
          <SectionTitle
            eyebrow="HOW WE WORK"
            title="The principles behind every engagement."
            body="The values that guide how we work with clients, colleagues and stakeholders."
            light
          />

          <Link
            className="text-link text-link-light"
            href="/about"
          >
            Our approach <ArrowUpRight size={16} />
          </Link>
        </div>

        <ValuesGrid />

      </div>
    </section>
  );
}


// ==========================================
// 6. VISION AND MISSION SECTION
// ==========================================

export function VisionMission() {
  return (
    <section className="vision-section section-pad">
      <div className="wrap vision-grid">

        {/* Vision and Mission Introduction */}

        <div className="vision-lead">
          <span className="eyebrow">
            <i />
            OUR DIRECTION
          </span>

          <h2>
            Professionalism.
            <br />
            Integrity.
            <br />
            <span>Stakeholder value.</span>
          </h2>

          <p>
            A service-oriented company focused on being a valued
            partner to its stakeholders.
          </p>
        </div>

        {/* Vision Card */}

        <article className="vision-card">
          <span>01 / VISION</span>

          <h3>Our vision</h3>

          <p>{company.vision}</p>

          <div className="vision-mark">V</div>
        </article>

        {/* Mission Card */}

        <article className="vision-card mission-card">
          <span>02 / MISSION</span>

          <h3>Our mission</h3>

          <p>{company.mission}</p>

          <div className="vision-mark">M</div>
        </article>

      </div>
    </section>
  );
}


// ==========================================
// 7. INDUSTRIES SECTION
// ==========================================
  

export function IndustriesSection() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;

    if (!list) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          list.classList.add('is-visible');
          observer.unobserve(list);
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(list);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="industries-section">
      <div className="wrap industries-grid">

        <div>
          <span className="eyebrow">
            <i />
            OPERATIONAL ENVIRONMENTS
          </span>

          <h2>
            Supporting demanding
            <br />
            industrial environments.
          </h2>

          <p>
            Our service profile spans the onshore, offshore and
            industrial settings where asset performance matters.
          </p>
        </div>

        <div className="industry-list" ref={listRef}>
          {industries.map((item, index) => (
            <div className="industry-item" key={item}>
              <span>
                0{index + 1}
              </span>
              

              <b>{item}</b>

              <ArrowUpRight size={17} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}



// ==========================================
// 8. CLIENTS PREVIEW SECTION
// ==========================================

export function ClientsPreview() {
  return (
    <section className="clients-preview section-pad">
      <div className="wrap">

        <div className="client-head">

          <div>
            <span className="eyebrow">
              <i />
              CLIENTS & PARTNERS
            </span>

            <h2>
              Relationships built through delivery.
            </h2>

            <p>
              The company profile identifies the following
              organisations among its clients and partners.
            </p>
          </div>

          <ButtonLink href="/clients" variant="outline">
            View all names
          </ButtonLink>

        </div>
 
        <div className="client-carousel">
          <div className="client-track">
            {[...client, ...client].map((item, index) => (
              <div className="client-card" key={`${item.name}-${index}`}>
                <div className="client-logo">
                  <Image
                    src={item.logo}
                    alt={`${item.name} logo`}
                    width={160}
                    height={90}
                    className="client-logo-image"
                  />
                </div>

                <h3>{item.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


// ==========================================
// 9. HOME CALL-TO-ACTION SECTION
// ==========================================

export function HomeCTA() {
  return (
    <section className="home-cta">
      <div className="wrap home-cta-inner">

        <div>
          <span className="eyebrow eyebrow-light">
            <i />
            WORK WITH MVC CONTROLS
          </span>

          <h2>
            Your assets deserve reliability.
            <br />
            <span>Let’s make it happen.</span>
          </h2>

          <p>
            Discuss asset integrity, inspection, corrosion
            control, fabrication or engineering support with
            our team.
          </p>
        </div>

        <div className="home-cta-actions">
          <ButtonLink href="/contact" variant="red">
            Request a consultation
          </ButtonLink>

          <Link
            className="cta-text-link"
            href="/contact"
          >
            Contact our team <ArrowRight size={16} />
          </Link>
        </div>

      </div>

      <div className="cta-index">
        MVC / NIGERIA
      </div>
    </section>
  );
}
