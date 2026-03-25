import { CommercialHero } from './CommercialHero';
import { CommercialTrustBar } from './CommercialTrustBar';
import { CommercialServices } from './CommercialServices';
import { CommercialWhyChoose } from './CommercialWhyChoose';
import { CommercialProcess } from './CommercialProcess';
import { CommercialFAQ } from './CommercialFAQ';
import { ContactCTA } from '../../components/ContactCTA';
import { SEO } from '../../components/SEO';
import { JsonLd } from '../../components/JsonLd';
import { serviceSchema, faqPageSchema, breadcrumbSchema, webPageSchema } from '../../lib/schemas';
import { company } from '../../config/company';

const COMMERCIAL_FAQS = [
  {
    question: 'Do you work after hours or on weekends?',
    answer:
      'Yes. Many commercial clients require work outside of business hours to avoid disruption — evenings, weekends, and holiday shutdowns are all options we accommodate. After-hours work is discussed during the quoting process and factored into the project schedule from the start, not added as an afterthought.',
  },
  {
    question: 'How do you minimize disruption to our business?',
    answer:
      'We plan the work sequence with disruption as a primary constraint, not an afterthought. This means phased access, after-hours scheduling, temporary power arrangements where needed, and daily site clean-up. We communicate the schedule clearly so your team knows what to expect and when.',
  },
  {
    question: 'Do you handle permits for commercial work?',
    answer:
      'Yes. Clear Electrical handles permit and inspection coordination where the scope requires it, so your project stays documented and code-compliant without adding more admin work to your team.',
  },
  {
    question: 'What size commercial projects do you take on?',
    answer:
      'The commercial scope ranges from troubleshooting and maintenance calls to office, retail, restaurant, warehouse, and light industrial electrical projects. Clear Electrical also handles focused specialty scopes like lighting, backup power, exhaust fans, and equipment troubleshooting.',
  },
  {
    question: 'Can you work alongside our general contractor or property manager?',
    answer:
      'Yes, and we prefer it when the coordination is structured. We are experienced working as a subtrade within a GC-managed project — we understand drawing sets, RFIs, site meetings, and the coordination required with other trades. We communicate directly with your PM or GC as required.',
  },
  {
    question: 'Do you provide emergency or urgent commercial service?',
    answer:
      'Yes. The Clear Electrical site emphasizes quick diagnostics, power restoration, and urgent support for active electrical problems. Response time depends on the day and scope, but urgent issues are prioritized wherever possible.',
  },
  {
    question: 'How are commercial projects quoted?',
    answer:
      'Commercial projects are always quoted after a site assessment — not over the phone. We visit the space, review the existing electrical, understand the scope, and provide a written, itemized quote within 24–48 hours. Fixed-price quotes are our standard; time-and-material is available for projects where the scope is genuinely undefined at the outset.',
  },
  {
    question: 'What documentation do we receive at project completion?',
    answer:
      'Project close-out can include permit documentation, labelled panels or circuits, and any relevant product or equipment information tied to the completed work. The goal is a clean handoff that makes the system easier to operate and maintain.',
  },
];

export function CommercialPage() {
  return (
    <>
      <SEO
        title={`Commercial Electrical Calgary | ${company.shortName}`}
        description="Commercial electrical wiring, lighting, maintenance, troubleshooting, exhaust fan installs, and backup power solutions for Calgary businesses."
        canonical="/commercial"
      />
      <JsonLd schema={webPageSchema({
        name: `Commercial Electrical Calgary | ${company.shortName}`,
        description:
          'Commercial electrical wiring, lighting, maintenance, troubleshooting, exhaust fan installs, and backup power solutions for Calgary businesses.',
        path: '/commercial',
      })} />
      <JsonLd schema={serviceSchema({
        name: 'Commercial Electrical Services',
        description: 'Commercial electrical wiring, lighting, maintenance, troubleshooting, exhaust fan installation, and transformer or backup power solutions across Calgary and nearby communities.',
        url: `${company.siteUrl}/commercial`,
        serviceType: 'Commercial Electrical',
      })} />
      <JsonLd schema={faqPageSchema(COMMERCIAL_FAQS)} />
      <JsonLd schema={breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Commercial Electrical', path: '/commercial' },
      ])} />
      <main>
        <CommercialHero />
        <CommercialTrustBar />
        <CommercialServices />
        <CommercialWhyChoose />
        <CommercialProcess />
        <CommercialFAQ />
        <ContactCTA />
      </main>
    </>
  );
}
