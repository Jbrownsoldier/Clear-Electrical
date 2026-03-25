import { Helmet } from 'react-helmet-async';
import { company } from '../config/company';

const SITE_NAME = company.name;
const SITE_URL = company.siteUrl;
const DEFAULT_OG_IMAGE = company.ogImage;

interface SEOProps {
  title: string;
  description: string;
  /** Path only, e.g. '/' or '/ev-charger' — component builds the full URL */
  canonical: string;
  robots?: string;
  ogType?: string;
  ogImage?: string;
  ogImageAlt?: string;
  keywords?: string[];
  noindex?: boolean;
}

export function SEO({
  title,
  description,
  canonical,
  robots = 'index, follow',
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = company.ogImageAlt,
  keywords = company.keywords,
  noindex = false,
}: SEOProps) {
  const fullCanonical = `${SITE_URL}${canonical}`;
  const resolvedRobots = noindex ? 'noindex, nofollow' : robots;
  const keywordContent = keywords.join(', ');

  return (
    <Helmet>
      {/* Core */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywordContent} />
      <meta name="author" content={company.ownerName} />
      <meta name="publisher" content={company.name} />
      <meta name="application-name" content={company.name} />
      <meta name="theme-color" content={company.themeColor} />
      <meta name="format-detection" content="telephone=yes" />
      <link rel="canonical" href={fullCanonical} />
      <meta name="robots" content={resolvedRobots} />

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:secure_url" content={ogImage} />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta property="og:image:width" content={String(company.ogImageWidth)} />
      <meta property="og:image:height" content={String(company.ogImageHeight)} />
      <meta property="og:image:type" content={company.ogImageType} />
      <meta property="og:locale" content="en_CA" />
      <meta property="og:country-name" content="Canada" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullCanonical} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />
    </Helmet>
  );
}
