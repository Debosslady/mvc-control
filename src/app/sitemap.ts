
import type { MetadataRoute } from 'next'

import { services } from '@/data/services'

const base = 'https://www.mvccontrolsltd.com'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/services',
    '/clients',
    '/contact',
    ...services.map((service) => `/services/${service.slug}`),
  ]

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'monthly' : 'yearly',
    priority:
      route === ''
        ? 1
        : route.startsWith('/services/')
          ? 0.7
          : 0.8,
  }))
}
