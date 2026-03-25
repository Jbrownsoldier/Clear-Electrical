import { Hero } from '../components/Hero';
import { TrustBar } from '../components/TrustBar';
import { HomeServicesPreview } from '../components/HomeServicesPreview';
import { HomeReviewsPreview } from '../components/HomeReviewsPreview';
import { FAQ } from '../components/FAQ';
import { ContactCTA } from '../components/ContactCTA';
import { SEO } from '../components/SEO';
import { JsonLd } from '../components/JsonLd';
import { faqPageSchema, webPageSchema } from '../lib/schemas';
import { company, homeFaqs } from '../config/company';

export function HomePage() {
  return (
    <>
      <SEO
        title="Electrical Services in Calgary | Clear Electrical Solutions"
        description="Clear Electrical Solutions provides residential, commercial, EV charger, panel upgrade, troubleshooting, acreage, and underground electrical services across Calgary. Call 403-612-2763."
        canonical="/"
      />
      <JsonLd schema={webPageSchema({
        name: 'Electrical Services in Calgary | Clear Electrical Solutions',
        description:
          'Clear Electrical Solutions provides residential, commercial, EV charger, panel upgrade, troubleshooting, acreage, and underground electrical services across Calgary.',
        path: '/',
      })} />
      <JsonLd schema={faqPageSchema(homeFaqs)} />
      <main>
        <Hero />
        <TrustBar />
        <HomeServicesPreview />
        <HomeReviewsPreview />
        <FAQ />
        <ContactCTA />
      </main>
    </>
  );
}
