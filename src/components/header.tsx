 'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X
} from 'lucide-react'

import { company } from '@/data/company'
import { services } from '@/data/services'

export function Header() {
  const path = usePathname()

  const [open, setOpen] = useState(false)
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)

  const close = () => {
    setOpen(false)
    setDesktopServicesOpen(false)
    setMobileServicesOpen(false)
  }

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        setDesktopServicesOpen(false)
        setMobileServicesOpen(false)
      }
    }

    document.body.style.overflow = 'hidden'

    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  return (
    <header className="site-header">

      {/* Topline */}
      <div className="topline">
        <div className="wrap top-inner">
          <span>
            Engineering confidence across critical assets
          </span>

          <div>
            <a href={`tel:${company.phones[0].replaceAll(' ', '')}`}>
              {company.phones[0]}
            </a>

            <span className="top-divider">/</span>

            <a href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="nav-wrap">
        <div className="wrap nav-inner">

          {/* Brand Logo */}
          <Link
            href="/"
            className="brand-mark"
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

          {/* Desktop Navigation */}
          <nav
            className="desktop-nav"
            aria-label="Main navigation"
          >
            <Link
              className={path === '/' ? 'active' : ''}
              href="/"
            >
              Home
            </Link>

            <Link
              className={path === '/about' ? 'active' : ''}
              href="/about"
            >
              About
            </Link>

            {/* Services Dropdown */}
            <div className="nav-dropdown">

              <Link
                className="service-nav-link"
                href="/services"
              >
                Services
              </Link>

              <button
                className="service-nav-toggle"
                aria-label={
                  desktopServicesOpen
                    ? 'Hide services menu'
                    : 'Show services menu'
                }
                aria-expanded={desktopServicesOpen}
                aria-haspopup="true"
                aria-controls="desktop-services-menu"
                onClick={() =>
                  setDesktopServicesOpen((isOpen) => !isOpen)
                }
              >
                <ChevronDown size={15} />
              </button>

              {desktopServicesOpen && (
                <div
                  className="dropdown-panel"
                  id="desktop-services-menu"
                >
                  {services.map(service => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={() => setDesktopServicesOpen(false)}
                    >
                      {service.title}
                      <ArrowUpRight size={14} />
                    </Link>
                  ))}

                  <Link
                    className="dropdown-all"
                    href="/services"
                    onClick={() => setDesktopServicesOpen(false)}
                  >
                    All services
                    <ArrowRight size={14} />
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

          {/* Desktop CTA */}
          <Link
            className="button button-red nav-cta"
            href="/contact"
          >
            Get in touch
            <ArrowUpRight size={16} />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="menu-toggle"
            aria-label={
              open
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => {
              setOpen((isOpen) => !isOpen)
              setMobileServicesOpen(false)
            }}
          >
            {open ? <X /> : <Menu />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div
          className="mobile-nav"
          id="mobile-navigation"
        >
          <nav aria-label="Mobile navigation">

            <Link onClick={close} href="/">
              Home
            </Link>

            <Link onClick={close} href="/about">
              About MVC
            </Link>

            {/* Mobile Services Dropdown */}
            <div className="mobile-services-heading">

              <Link
                href="/services"
                onClick={close}
              >
                Services
              </Link>

              <button
                className="mobile-services-toggle"
                aria-label={
                  mobileServicesOpen
                    ? 'Hide services menu'
                    : 'Show services menu'
                }
                aria-expanded={mobileServicesOpen}
                aria-haspopup="true"
                aria-controls="mobile-services-menu"
                onClick={() =>
                  setMobileServicesOpen((isOpen) => !isOpen)
                }
              >
                <ChevronDown size={17} />
              </button>

            </div>

            {mobileServicesOpen && (
              <div
                className="mobile-services"
                id="mobile-services-menu"
              >
                {services.map(service => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onClick={close}
                  >
                    {service.title}
                  </Link>
                ))}

                <Link
                  href="/services"
                  onClick={close}
                >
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

            {/* Mobile CTA */}
            <Link
              className="button button-red"
              onClick={close}
              href="/contact"
            >
              Request a consultation
              <ArrowRight size={16} />
            </Link>

          </nav>
        </div>
      )}

    </header>
  )
}