import { Helmet } from 'react-helmet-async'
import { siteConfig } from '@/config/site'

interface SeoProps {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article' | 'product'
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
  noindex?: boolean
}

export function Seo({ title, description, path, image = '/og-image.png', type = 'website', jsonLd, noindex }: SeoProps) {
  const url = `${siteConfig.url}${path === '/' ? '' : path}`
  const fullTitle = path === '/' ? `Nowa — ${siteConfig.tagline}` : `${title} · Nowa`
  const img = image.startsWith('http') ? image : `${siteConfig.url}${image}`
  const ld = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []
  return (
    <Helmet prioritizeSeoTags>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:site_name" content="Nowa" />
      <meta property="og:locale" content={siteConfig.locale} />
      <meta property="og:type" content={type === 'product' ? 'website' : type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      {ld.map((obj, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', ...obj })}</script>
      ))}
    </Helmet>
  )
}

export const organizationLd = () => ({
  '@type': 'Organization',
  name: siteConfig.legalName,
  alternateName: ['Nowa', 'Nowa Pro'],
  url: siteConfig.url,
  logo: `${siteConfig.url}/favicon.svg`,
  slogan: siteConfig.tagline,
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', email: siteConfig.contact.email, areaServed: 'IN', availableLanguage: ['en'] }],
})

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${siteConfig.url}${it.path}` })),
})
