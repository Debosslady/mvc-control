import type { Metadata } from 'next'
import { PageBanner, CTASection } from '@/components/site'
import { company } from '@/data/company'

export const metadata: Metadata = { title: 'Terms of Use', description: 'Terms for using the MVC Controls Ltd website.', alternates: { canonical: '/terms' }, openGraph: { title: 'Terms of Use | MVC Controls Ltd', description: 'Terms for using the MVC Controls Ltd website.', url: '/terms' }, twitter: { card: 'summary_large_image', title: 'Terms of Use | MVC Controls Ltd', description: 'Terms for using this website.' } }

export default function TermsPage() {
  return <main id="main"><PageBanner eyebrow="INFORMATION" title="Terms of use" description="Information about using this website."/><section className="section-pad"><div className="wrap policy-content"><h2>Website information</h2><p>This website provides general information about MVC Controls Ltd and the services described in the company profile. Website content is not a quotation, contractual offer, technical recommendation or guarantee of a particular outcome.</p><h2>Enquiries</h2><p>Submitting an enquiry does not create a service contract. Project scope, specifications, terms and availability are subject to separate discussion and written agreement.</p><h2>Accuracy and contact</h2><p>We aim to keep published information accurate but cannot guarantee that all information is complete or current. Please contact <a href={`mailto:${company.email}`}>{company.email}</a> to confirm project-specific details.</p><p className="policy-note">This page is a practical website notice, not legal advice. Please have it reviewed for your final published terms.</p></div></section><CTASection/></main>
}
