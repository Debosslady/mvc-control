import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { PageBanner, CTASection, SectionTitle } from '@/components/site'
import { client } from '@/data/company'
import Image from 'next/image'

export const metadata: Metadata = {
    title: 'Clients & Partners',
    description: 'Organisations identified as clients and partners in the MVC Controls Ltd company profile.',
    alternates: { canonical: '/clients' },
    openGraph: {
        title: 'Clients & Partners | MVC Controls Ltd',
        description: 'Industry relationships identified in our company profile.',
        url: '/clients',
        images: ['/images/hero/engr1.jpgg']
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Clients & Partners',
        description: 'Industry relationships identified in our company profile.',
        images: ['/images/hero/engr1.jpg']
    }
}

export default function ClientsPage() {
    return (
        <main id="main">
            <PageBanner
                eyebrow="CLIENTS & PARTNERS"
                title="Industry relationships."
                description="MVC Controls Ltd works through partnerships with organisations across the industries it serves. Some of the brands we have worked with include:"
            />

            <section className="section-pad clients-page">
                <div className="wrap">
                    <SectionTitle
                        title="Organisations named by MVC Controls Ltd."
                        body="The profile notes that the company has contributed through partnerships. Names are shown for reference; no current endorsement or formal partnership is implied." eyebrow={''}                    />

                    <div className="mvc-partners-grid">
                        {client.map((client, index) => (
                        <article
                        key={client.name}
                        className="mvc-partners-card"
                        style={{
                            animationDelay: `${index * 120}ms`,
                        }}
                    >
                    <div className="mvc-partners-logo-wrapper">
                        <Image
                        src={client.logo}
                        alt={`${client.name} logo`}
                        width={260}
                        height={150}
                        className="mvc-partners-logo"
                        sizes="(max-width: 520px) 50vw, (max-width: 900px) 40vw, 28vw"
                        />
                    </div>
                    </article>
                ))}
                </div>
                </div>
            </section> 

            <CTASection
                title="Interested in working together?"
                body="Contact MVC Controls Ltd to discuss a potential project, partnership or service requirement."
            />
        </main>
    )
}