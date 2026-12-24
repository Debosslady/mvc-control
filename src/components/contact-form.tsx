'use client'

import { FormEvent, useState } from 'react'
import { ArrowRight, CheckCircle2, LoaderCircle } from 'lucide-react'
import { services } from '@/data/services'
import { company } from '@/data/company'

export function ContactForm() {
  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle')

  // ==========================================
  // FORMSPREE CONFIGURATION
  // ==========================================
 

  const endpoint =
    process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ||
    'https://formspree.io/f/xbgyznra'

  // ==========================================
  // FORM SUBMISSION FUNCTION
  // ==========================================

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // Check whether Formspree has been configured.
    if (endpoint.includes('YOUR_FORM_ID')) {
      setStatus('error')
      return
    }

    setStatus('sending')

    const form = event.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error('Submission failed')
      }

      form.reset()
      setStatus('success')

    } catch {
      setStatus('error')
    }
  }

  // ==========================================
  // CONTACT FORM UI
  // ==========================================

  return (
    <form className="contact-form" onSubmit={submit}>

      {/* Form Introduction */}
      <div className="form-intro">
        <span className="eyebrow">
          <i />
          SEND AN ENQUIRY
        </span>

        <h2>Tell us what you need.</h2>

        <p>
          Share a few details and our team can direct your enquiry
          to the right service.
        </p>
      </div>

      {/* Form Fields */}
      <div className="form-grid">

        <label>
          Full name <em>*</em>
          <input
            name="name"
            autoComplete="name"
            required
            placeholder="Your full name"
          />
        </label>

        <label>
          Company name
          <input
            name="company"
            autoComplete="organization"
            placeholder="Organisation (optional)"
          />
        </label>

        <label>
          Email address <em>*</em>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="name@company.com"
          />
        </label>

        <label>
          Phone number <em>*</em>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            required
            placeholder="+234 ..."
          />
        </label>

        <label className="form-wide">
          Service required

          <select name="service" defaultValue="">
            <option value="">Select a service</option>

            {services.map(service => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </label>

        <label className="form-wide">
          Subject <em>*</em>
          <input
            name="subject"
            required
            placeholder="How can we help?"
          />
        </label>

        <label className="form-wide">
          Message <em>*</em>
          <textarea
            name="message"
            required
            minLength={10}
            rows={5}
            placeholder="Tell us about your requirements"
          />
        </label>

      </div>

      {/* Submit Button */}
      <button
        className="button button-blue form-submit"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? (
          <>
            Sending
            <LoaderCircle className="spin" size={17} />
          </>
        ) : (
          <>
            Send enquiry
            <ArrowRight size={16} />
          </>
        )}
      </button>

      {/* Success Message */}
      {status === 'success' && (
        <p className="form-feedback form-success" role="status">
          <CheckCircle2 size={18} />
          Thank you. Your enquiry has been submitted successfully.
        </p>
      )}

      {/* Error Message */}
      {status === 'error' && (
        <p className="form-feedback form-error" role="alert">
          {endpoint.includes('YOUR_FORM_ID') ? (
            <>
              The enquiry form is not configured yet. Please email{' '}
              <a href={`mailto:${company.email}`}>
                {company.email}
              </a>{' '}
              or call us directly.
            </>
          ) : (
            'We could not submit your enquiry. Please try again or contact us directly.'
          )}
        </p>
      )}

      {/* Privacy Note */}
      <p className="form-note">
        Your details are used to respond to this enquiry.
        Form protected by Formspree spam filtering.
      </p>

    </form>
  )
}