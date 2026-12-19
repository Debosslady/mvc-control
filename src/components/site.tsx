
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Factory,
  Menu,
  X,
  ShieldCheck,
  Lightbulb,
  Award,
  HeartPulse,
  Gauge,
  Hammer,
  ScanSearch,
  Paintbrush,
  ClipboardCheck,
  Anvil,
  Anchor,
  Boxes,
  Ship,
} from 'lucide-react'
import { company } from '@/data/company'
import { services, type Service } from '@/data/services'

const icons = {
  Gauge,
  Hammer,
  ScanSearch,
  Paintbrush,
  ShieldCheck,
  ClipboardCheck,
  Anvil,
  Anchor,
  Boxes,
  Ship,
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand-mark ${light ? 'brand-light' : ''}`}
      aria-label="MVC Controls Ltd home"
    >
      <span className="brand-symbol">
        M<span>V</span>C
      </span>
      <span className="brand-copy">
        <b>CONTROLS</b>
        <small>ENGINEERING SERVICES</small>
      </span>
    </Link>
  )
}

export function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(false)

  const close = () => {
    setOpen(false)
    setDrop(false)
  }

  useEffect(() => {
    if (!open) return

    document.body.style.overflow = 'hidden'

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  return (
    <header id="top" className="site-header">
      <div className="topline">
        <div className="wrap top-inner">
          <span>Engineering confidence across critical assets</span>
          <div>
            <a href={`tel:${company.phones[0].replaceAll(' ', '')}`}>
              {company.phones[0]}
            </a>
            <span className="top-divider">/</span>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>
        </div>
      </div>

      <div className="nav-wrap">
        <div className="wrap nav-inner">
          <Logo />

          <nav className="desktop-nav" aria-label="Main navigation">
            <Link className={path === '/' ? 'active' : ''} href="/">
              Home
            </Link>
            <Link className={path === '/about' ? 'active' : ''} href="/about">
              About
            </Link>

            <div
              className="nav-dropdown"
              onKeyDown={(event) => {
                if (event.key === 'Escape') setDrop(false)
              }}
            >
              <button
                type="button"
                aria-expanded={drop}
                onClick={() => setDrop((current) => !current)}
              >
                Services <ChevronDown size={15} />
              </button>

              {drop && (
                <div className="dropdown-panel">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      onClick={() => setDrop(false)}
                    >
                      {s.title}
                      <ArrowUpRight size={14} />
                    </Link>
                  ))}

                  <Link
                    className="dropdown-all"
                    href="/services"
                    onClick={() => setDrop(false)}
                  >
                    All services <ArrowRight size={14} />
                  </Link>
                </div>
              )}
            </div>

            <Link
              className={path === '/clients' ? 'active' : ''}
              href="/clients"
            >
              Clients & Partners
            </Link>

            <Link
              className={path === '/contact' ? 'active' : ''}
              href="/contact"
            >
              Contact
            </Link>
          </nav>

          <Link className="button button-red nav-cta" href="/contact">
            Get in touch <ArrowUpRight size={16} />
          </Link>

          <button
            className="menu-toggle"
            aria-label={
              open ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-navigation" className="mobile-nav">
          <nav aria-label="Mobile navigation">
            <Link onClick={close} href="/">
              Home
            </Link>
            <Link onClick={close} href="/about">
              About MVC
            </Link>

            <button
              className="mobile-services-toggle"
              onClick={() => setDrop(!drop)}
            >
              Services <ChevronDown size={17} />
            </button>

            {drop && (
              <div className="mobile-services">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    onClick={close}
                  >
                    {s.title}
                  </Link>
                ))}
                <Link href="/services" onClick={close}>
                  All services
                </Link>
              </div>
            )}

            <Link onClick={close} href="/clients">
              Clients & Partners
            </Link>
            <Link onClick={close} href="/contact">
              Contact
            </Link>

            <Link
              className="button button-red"
              onClick={close}
              href="/contact"
            >
              Request a consultation <ArrowRight size={16} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

export function Footer() {
  const activeSocials = Object.entries(company.socials).filter(
    ([, url]) => Boolean(url),
  )

  return (
    <footer className="site-footer">
      <div className="footer-main wrap">
        <div className="footer-brand">
          <Logo light />
          <p>{company.description}</p>
          <span className="footer-tagline">{company.tagline}</span>

          {activeSocials.length > 0 && (
            <div className="footer-socials" aria-label="Social media">
              {activeSocials.map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  aria-label={`MVC Controls Ltd on ${name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {name === 'x'
                    ? 'X'
                    : name === 'linkedin'
                      ? 'LinkedIn'
                      : name.charAt(0).toUpperCase() + name.slice(1)}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <Link href="/about">About us</Link>
          <Link href="/services">Our services</Link>
          <Link href="/clients">Clients & partners</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <h3>Expertise</h3>
          {services.slice(0, 6).map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`}>
              {s.title}
            </Link>
          ))}
          <Link href="/services">
            View all services <ArrowRight size={14} />
          </Link>
        </div>

        <div className="footer-column footer-contact">
          <h3>Get in touch</h3>
          <p>{company.address}</p>

          {company.phones.map((p) => (
            <a key={p} href={`tel:${p.replaceAll(' ', '')}`}>
              {p}
            </a>
          ))}

          <a href={`mailto:${company.email}`}>{company.email}</a>

          <a href={company.website} target="_blank" rel="noreferrer">
            mvccontrolsltd.com <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <div className="footer-bottom wrap">
        <span>
          © {new Date().getFullYear()} MVC Controls Ltd. All rights reserved.
        </span>

        <div>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms of use</Link>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}

export function WhatsAppButton() {
  return (
    <a
      className="whatsapp"
      href={company.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact MVC Controls Ltd on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16.02 3.2A12.72 12.72 0 0 0 5.08 22.4L3.4 28.55l6.3-1.65A12.75 12.75 0 1 0 16.02 3.2Zm0 23.2a10.4 10.4 0 0 1-5.3-1.45l-.38-.22-3.75.98 1-3.65-.25-.4a10.45 10.45 0 1 1 8.68 4.74Zm5.73-7.82c-.31-.16-1.84-.91-2.13-1.02-.28-.1-.49-.16-.69.16-.2.31-.8 1.02-.98 1.22-.18.21-.36.24-.67.08-.31-.15-1.3-.48-2.48-1.53-.92-.82-1.54-1.84-1.72-2.15-.18-.31-.02-.48.14-.64.14-.14.31-.36.46-.54.16-.18.21-.31.31-.51.1-.2.05-.39-.02-.54-.08-.15-.69-1.67-.95-2.28-.25-.6-.5-.52-.69-.53h-.59c-.2 0-.54.08-.82.39-.28.3-1.07 1.05-1.07 2.56s1.1 2.97 1.25 3.17c.15.2 2.16 3.3 5.23 4.63.73.31 1.3.5 1.74.64.73.23 1.4.2 1.93.12.59-.09 1.84-.75 2.1-1.48.26-.74.26-1.36.18-1.49-.08-.13-.28-.2-.59-.36Z" />
      </svg>
    </a>
  )
}

export function SectionTitle({
  eyebrow,
  title,
  body,
  light = false,
}: {
  eyebrow: string
  title: string
  body?: string
  light?: boolean
}) {
  return (
    <div className={`section-title ${light ? 'title-light' : ''}`}>
      <span className="eyebrow">
        <i />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {body && <p>{body}</p>}
    </div>
  )
}

export function ButtonLink({
  href,
  children,
  variant = 'blue',
}: {
  href: string
  children: React.ReactNode
  variant?: 'blue' | 'white' | 'outline' | 'red'
}) {
  return (
    <Link className={`button button-${variant}`} href={href}>
      {children}
      <ArrowRight size={16} />
    </Link>
  )
}

export function PageBanner({
  eyebrow,
  title,
  description,
  image = '/images/hero/engr.jpg',
}: {
  eyebrow: string
  title: string
  description: string
  image?: string
}) {
  return (
    <section
      className="page-banner"
      style={{
        backgroundImage: `linear-gradient(90deg,rgba(8,29,55,.94) 0%,rgba(8,29,55,.72) 54%,rgba(8,29,55,.28) 100%),url("${image}")`,
      }}
    >
      <div className="wrap banner-copy">
        <div className="breadcrumbs">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>{title}</span>
        </div>

        <span className="eyebrow eyebrow-light">
          <i />
          {eyebrow}
        </span>

        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}

export function ServiceCard({
  service,
  index = 0,
}: {
  service: Service
  index?: number
}) {
  const Icon = icons[service.icon as keyof typeof icons] || Factory

  return (
    <article className="service-card">
      <Link
        href={`/services/${service.slug}`}
        className="service-card-link"
        aria-label={`Explore ${service.title}`}
      >
        <div className="service-image">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
          />
          <span className="service-number">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="service-body">
          <span className="service-icon">
            <Icon size={21} />
          </span>
          <h3>{service.title}</h3>
          <p>{service.summary}</p>
          <span className="text-link">
            View service <ArrowRight size={15} />
          </span>
        </div>
      </Link>
    </article>
  )
}

export function CTASection({
  title = 'Let’s discuss your asset requirements.',
  body = 'Talk with MVC Controls Ltd about engineering, inspection, maintenance or industrial support for your operation.',
}: {
  title?: string
  body?: string
}) {
  return (
    <section className="cta-section">
      <div className="wrap cta-inner">
        <div>
          <span className="eyebrow eyebrow-light">
            <i />
            START A CONVERSATION
          </span>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>

        <ButtonLink href="/contact" variant="white">
          Request a consultation
        </ButtonLink>
      </div>

      <div className="cta-lines" aria-hidden="true" />
    </section>
  )
}

export function ValuesGrid({ compact = false }: { compact?: boolean }) {
  const valueIcons = [ShieldCheck, HeartPulse, Lightbulb, Award]

  return (
    <div className={`values-grid ${compact ? 'values-compact' : ''}`}>
      {company.values.map((value, i) => {
        const Icon = valueIcons[i]

        return (
          <article className="value-card" key={value.title}>
            <span className="value-icon">
              <Icon size={22} />
            </span>
            <span className="value-index">0{i + 1}</span>
            <h3>{value.title}</h3>
            <p>{value.text}</p>
          </article>
        )
      })}
    </div>
  )
}

export function ContactDetails() {
  return (
    <div className="contact-details">
      <div className="contact-item">
        <span className="contact-icon">
          <Factory size={19} />
        </span>
        <div>
          <b>Visit our office</b>
          <p>{company.address}</p>
        </div>
      </div>

      <div className="contact-item">
        <span className="contact-icon">
          <ArrowRight size={19} />
        </span>
        <div>
          <b>Call our team</b>
          {company.phones.map((p) => (
            <a key={p} href={`tel:${p.replaceAll(' ', '')}`}>
              {p}
            </a>
          ))}
        </div>
      </div>

      <div className="contact-item">
        <span className="contact-icon">
          <ArrowUpRight size={19} />
        </span>
        <div>
          <b>Email us</b>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
      </div>
    </div>
  )
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <span>
            <Check size={14} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}
