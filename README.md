+33# MVC Controls Ltd website

A responsive corporate website for MVC Controls Ltd, built with Next.js App Router, TypeScript and Tailwind CSS. Company details, service descriptions and client names are based on the supplied company profile. Illustrative photography is generated editorial imagery and does not represent verified MVC project work.

## Run locally

```bash
pnpm install
pnpm dev
```

## Project structure

- `src/app/`: App Router pages, layouts, metadata, sitemap and robots rules.
- `src/components/`: shared site chrome, section components and contact form.
- `src/data/`: centralized company and service information.
- `public/images/`: locally stored editorial photography.

Primary routes: `/`, `/about`, `/services`, `/services/[slug]`, `/clients`, `/contact`, `/privacy`, `/terms`.

## Configuration

Copy `.env.example` to `.env.local` for local development. The application reads:

- `NEXT_PUBLIC_SITE_URL`: canonical website origin (defaults to the official company domain).
- `NEXT_PUBLIC_FORMSPREE_ENDPOINT`: Formspree form endpoint. Create a Formspree form and replace the example ID before enabling enquiries.
- `NEXT_PUBLIC_WHATSAPP_URL`: wa.me link. Confirm the WhatsApp-enabled company number before publishing; the current example is derived from the company profile phone listing.
- `NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_X_URL`, `NEXT_PUBLIC_LINKEDIN_URL`: optional official profile URLs. Only configured links are shown.

The contact form clearly reports when the Formspree endpoint has not been configured and always provides direct company email and telephone alternatives. Never commit `.env.local`.

## Content and assets

Update verified company facts in `src/data/company.ts` and verified service scopes in `src/data/services.ts`. Replace generated illustrative images in `public/images/` with approved company photography when available. Client/partner names are presented as names only; no third-party logos or endorsements are implied. Replace the current Open Graph image with approved brand artwork when available.

## SEO

Global and route-specific metadata use Next.js Metadata API. The site includes canonical URLs, Open Graph and Twitter card data, `src/app/sitemap.ts`, `src/app/robots.ts` and organization structured data. Update the canonical domain if the official website changes. Social accounts are intentionally omitted unless their URLs are verified and configured.

## Quality checks

```bash
pnpm exec tsc --noEmit
pnpm exec eslint src
pnpm build
pnpm start
```

Deploy through Vercel or another Next.js-compatible platform after configuring the public environment variables. Have the privacy and terms copy reviewed against actual company policy before launch.
