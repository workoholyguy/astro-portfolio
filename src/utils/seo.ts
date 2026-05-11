import { siteConfig } from '@/data/site-config';

const BRAND_ASSET_PATHS = {
  logo: '/assets/images/logo.png',
  defaultOgImage: siteConfig.seo.defaultOgImage,
} as const;

type SchemaNode = Record<string, unknown>;

function abs(path: string) {
  if (!path) return siteConfig.url;
  if (path.startsWith('http')) return path;
  return new URL(path, siteConfig.url).href;
}

// Stable @id references used across the linked @graph.
export const SCHEMA_IDS = {
  organization: `${siteConfig.url}/#organization`,
  website: `${siteConfig.url}/#website`,
  business: `${siteConfig.url}/#business`,
  logo: `${siteConfig.url}/#logo`,
} as const;

export function organizationNode(): SchemaNode {
  return {
    '@type': 'Organization',
    '@id': SCHEMA_IDS.organization,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: {
      '@type': 'ImageObject',
      '@id': SCHEMA_IDS.logo,
      url: abs(BRAND_ASSET_PATHS.logo),
      caption: siteConfig.name,
    },
    image: { '@id': SCHEMA_IDS.logo },
    sameAs: [
      siteConfig.social.github,
      siteConfig.social.linkedin,
      siteConfig.social.twitter,
    ].filter(Boolean),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phone,
      email: siteConfig.email,
      contactType: 'customer service',
      areaServed: 'US',
      availableLanguage: 'English',
    },
  };
}

export function websiteNode(): SchemaNode {
  return {
    '@type': 'WebSite',
    '@id': SCHEMA_IDS.website,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { '@id': SCHEMA_IDS.organization },
    inLanguage: 'en-US',
  };
}

interface LocalBusinessOptions {
  city?: string;
  state?: string;
  stateAbbr?: string;
  /** Suffix the @id so multiple LocalBusiness nodes per page do not collide. */
  idSuffix?: string;
}

export function professionalServiceNode(opts: LocalBusinessOptions = {}): SchemaNode {
  const city = opts.city ?? siteConfig.location.city;
  const state = opts.state ?? siteConfig.location.state;
  const stateAbbr = opts.stateAbbr ?? siteConfig.location.stateAbbr;
  const id = opts.idSuffix
    ? `${SCHEMA_IDS.business}-${opts.idSuffix}`
    : SCHEMA_IDS.business;

  return {
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': id,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: { '@id': SCHEMA_IDS.logo },
    logo: { '@id': SCHEMA_IDS.logo },
    parentOrganization: { '@id': SCHEMA_IDS.organization },
    address: {
      '@type': 'PostalAddress',
      addressLocality: city,
      addressRegion: stateAbbr,
      addressCountry: 'US',
      ...(siteConfig.location.postalCode && {
        postalCode: siteConfig.location.postalCode,
      }),
      ...(siteConfig.location.streetAddress && {
        streetAddress: siteConfig.location.streetAddress,
      }),
    },
    ...(siteConfig.location.geo && {
      geo: {
        '@type': 'GeoCoordinates',
        latitude: siteConfig.location.geo.latitude,
        longitude: siteConfig.location.geo.longitude,
      },
    }),
    areaServed: { '@type': 'State', name: state },
    priceRange: '$$',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  };
}

interface ServiceNodeOptions {
  name: string;
  description: string;
  url: string;
  priceRange?: string;
  areaServedName?: string;
  areaServedType?: 'State' | 'City' | 'Place';
}

export function serviceNode(s: ServiceNodeOptions): SchemaNode {
  return {
    '@type': 'Service',
    '@id': `${abs(s.url)}#service`,
    name: s.name,
    description: s.description,
    url: abs(s.url),
    provider: { '@id': SCHEMA_IDS.business },
    areaServed: {
      '@type': s.areaServedType ?? 'State',
      name: s.areaServedName ?? siteConfig.location.state,
    },
    ...(s.priceRange && { priceRange: s.priceRange }),
  };
}

interface CreativeWorkOptions {
  name: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  category?: string;
}

export function creativeWorkNode(work: CreativeWorkOptions): SchemaNode {
  return {
    '@type': 'CreativeWork',
    '@id': `${abs(work.url)}#work`,
    name: work.name,
    description: work.description,
    url: abs(work.url),
    creator: { '@id': SCHEMA_IDS.organization },
    publisher: { '@id': SCHEMA_IDS.organization },
    ...(work.image && { image: abs(work.image) }),
    ...(work.datePublished && { datePublished: work.datePublished }),
    ...(work.category && { genre: work.category }),
  };
}

export function faqNode(faqs: { question: string; answer: string }[]): SchemaNode {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function breadcrumbNode(items: { name: string; url: string }[]): SchemaNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: abs(item.url),
    })),
  };
}

interface ArticleNodeOptions {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
}

export function articleNode(article: ArticleNodeOptions): SchemaNode {
  return {
    '@type': 'Article',
    '@id': `${abs(article.url)}#article`,
    headline: article.title,
    description: article.description,
    url: abs(article.url),
    image: article.image
      ? abs(article.image)
      : abs(BRAND_ASSET_PATHS.defaultOgImage),
    datePublished: article.datePublished,
    dateModified: article.dateModified ?? article.datePublished,
    author: { '@type': 'Organization', name: article.author ?? siteConfig.name },
    publisher: { '@id': SCHEMA_IDS.organization },
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(article.url) },
  };
}

interface ItemListOptions {
  name: string;
  items: { name: string; url: string }[];
}

export function itemListNode(list: ItemListOptions): SchemaNode {
  return {
    '@type': 'ItemList',
    name: list.name,
    itemListElement: list.items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: abs(item.url),
    })),
  };
}

/**
 * Wrap a set of schema nodes in a single linked @graph with a shared @context.
 * This is the canonical way to emit JSON-LD for a page; search engines and AI
 * crawlers follow @id references across the graph.
 */
export function buildGraph(nodes: SchemaNode[]): SchemaNode {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}

// ===== Legacy compatibility wrappers (kept so existing call sites keep working
// during the migration; prefer the *Node builders above for new code). =====

export function generateOrganizationSchema() {
  return { '@context': 'https://schema.org', ...organizationNode() };
}
export function generateWebSiteSchema() {
  return { '@context': 'https://schema.org', ...websiteNode() };
}
export function generateLocalBusinessSchema(opts?: LocalBusinessOptions) {
  return { '@context': 'https://schema.org', ...professionalServiceNode(opts) };
}
export function generateServiceSchema(service: {
  name: string;
  description: string;
  url: string;
  priceRange?: string;
  areaServed?: string;
}) {
  return {
    '@context': 'https://schema.org',
    ...serviceNode({
      name: service.name,
      description: service.description,
      url: service.url,
      priceRange: service.priceRange,
      areaServedName: service.areaServed,
    }),
  };
}
export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return { '@context': 'https://schema.org', ...faqNode(faqs) };
}
export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return { '@context': 'https://schema.org', ...breadcrumbNode(items) };
}
export function generateArticleSchema(article: ArticleNodeOptions) {
  return { '@context': 'https://schema.org', ...articleNode(article) };
}
