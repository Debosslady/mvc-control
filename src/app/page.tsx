import type { Metadata } from 'next'

import {
    HomeHero,
    CompanyIntro,
    CapabilityBand,
    ServicesSection,
    ValuesSection,
    VisionMission,
    IndustriesSection,
    ClientsPreview,
    HomeCTA
} from '@/components/home-sections'

export const metadata: Metadata = {
    title: 'MVC Controls Ltd | Engineering, Oil & Gas & Asset Integrity Solutions',
    description: 'MVC Controls Ltd delivers engineering, asset integrity, corrosion monitoring, NDT inspection, fabrication, marine and oil and gas support services in Nigeria.',
    alternates: {
        canonical: '/'
    },
    metadataBase: new URL('https://www.mvccontrols.com'),

    openGraph: {
        title: 'MVC Controls Ltd | Engineering & Asset Integrity',
        description: 'Engineering, asset integrity and industrial support services in Nigeria.',
        url: '/',
        images: [
            {
                url: '/images/hero/engr1.jpg',
                width: 1200,
                height: 630,
                alt: 'MVC Controls Ltd — engineering and asset integrity'
            }
        ]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'MVC Controls Ltd | Engineering & Asset Integrity',
        description: 'Engineering, asset integrity and industrial support services in Nigeria.',
        images: ['/images/hero/engr1.jpg']
    }
}

export default function HomePage() {
    return (
        <main id="main">
            <HomeHero />
            <CompanyIntro />
            <CapabilityBand />
            <ServicesSection />
            <ValuesSection />
            <VisionMission />
            <IndustriesSection />
            <ClientsPreview />
            <HomeCTA />
        </main>
    )
}