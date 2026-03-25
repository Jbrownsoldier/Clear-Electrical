// Central JSON-LD schema factory — all business data lives here.
// Update this file when contact details or service areas change.
import { company } from '../config/company';

const BASE_URL = company.siteUrl;

// ── Shared business identity ─────────────────────────────────────

const BUSINESS_IDENTITY = {
  '@type': ['LocalBusiness', 'Electrician'],
  '@id': `${BASE_URL}/#business`,
  name: company.name,
  alternateName: company.shortName,
  description:
    'Master-certified electrical contractor serving Calgary and surrounding communities with residential, commercial, EV charger, panel upgrade, troubleshooting, wiring, acreage, and underground electrical services.',
  url: BASE_URL,
  telephone: company.phoneE164,
  email: company.email,
  priceRange: '$$',
  currenciesAccepted: 'CAD',
  paymentAccepted: 'Cash, Credit Card, E-Transfer',
  openingHours: 'Mo-Fr 08:00-16:30',
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressRegion: company.address.region,
    postalCode: company.address.postalCode,
    addressCountry: company.address.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 51.0447,
    longitude: -114.0719,
  },
  areaServed: company.serviceAreas.map((area) => ({ '@type': 'City', name: area })),
  image: company.ogImage,
  logo: {
    '@type': 'ImageObject',
    url: `${BASE_URL}/clear-logo.webp`,
  },
  founder: {
    '@type': 'Person',
    name: company.ownerName,
  },
  foundingDate: String(company.servingSince),
  sameAs: company.socialProfiles,
};

// ── LocalBusiness schema ─────────────────────────────────────────

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    ...BUSINESS_IDENTITY,
  };
}

// ── Organization schema ──────────────────────────────────────────

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: company.name,
    alternateName: company.shortName,
    description: company.defaultDescription,
    url: BASE_URL,
    logo: `${BASE_URL}/clear-logo.webp`,
    image: company.ogImage,
    email: company.email,
    telephone: company.phoneE164,
    founder: {
      '@type': 'Person',
      name: company.ownerName,
    },
    foundingDate: String(company.servingSince),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: company.phoneE164,
      contactType: 'customer service',
      areaServed: 'CA',
      availableLanguage: 'English',
    },
    sameAs: company.socialProfiles,
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    url: BASE_URL,
    name: company.name,
    alternateName: company.shortName,
    description: company.defaultDescription,
    publisher: {
      '@id': `${BASE_URL}/#organization`,
    },
    inLanguage: 'en-CA',
  };
}

export function webPageSchema(opts: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_URL}${opts.path}#webpage`,
    url: `${BASE_URL}${opts.path}`,
    name: opts.name,
    description: opts.description,
    isPartOf: {
      '@id': `${BASE_URL}/#website`,
    },
    about: {
      '@id': `${BASE_URL}/#business`,
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: company.ogImage,
    },
    inLanguage: 'en-CA',
  };
}

// ── Global @graph schema (used once in App.tsx) ──────────────────

export function globalSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [localBusinessSchema(), organizationSchema(), websiteSchema()],
  };
}

// ── Service schema ───────────────────────────────────────────────

export function serviceSchema(opts: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    serviceType: opts.serviceType,
    provider: {
      '@type': 'LocalBusiness',
      '@id': `${BASE_URL}/#business`,
      name: company.name,
    },
    areaServed: company.serviceAreas.map((area) => ({ '@type': 'City', name: area })),
  };
}

// ── FAQPage schema ───────────────────────────────────────────────

export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

// ── BreadcrumbList schema ────────────────────────────────────────

export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: `${BASE_URL}${crumb.path}`,
    })),
  };
}

// ── AggregateRating schema ───────────────────────────────────────

export function aggregateRatingSchema(opts: {
  ratingValue: number;
  reviewCount: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${BASE_URL}/#business`,
    name: company.name,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: opts.ratingValue,
      bestRating: 5,
      worstRating: 1,
      reviewCount: opts.reviewCount,
    },
  };
}
