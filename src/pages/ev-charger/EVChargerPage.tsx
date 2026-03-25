import { EVHero } from './EVHero';
import { EVIntro } from './EVIntro';
import { EVBenefits } from './EVBenefits';
import { EVProcess } from './EVProcess';
import { EVFAQ } from './EVFAQ';
import { EVTrustBar } from './EVTrustBar';
import { ContactCTA } from '../../components/ContactCTA';
import { SEO } from '../../components/SEO';
import { JsonLd } from '../../components/JsonLd';
import { serviceSchema, faqPageSchema, breadcrumbSchema, webPageSchema } from '../../lib/schemas';

const EV_FAQS = [
  {
    question: 'How long does EV charger installation take?',
    answer:
      'Most home EV charger installs are completed in a single visit. The exact timing depends on panel access, charger location, and whether a detached garage, outbuilding, or panel upgrade is part of the scope.',
  },
  {
    question: 'Do I need to upgrade my electrical panel for EV charging?',
    answer:
      "Not always. Clear Electrical Solutions starts with a load review and panel assessment before recommending anything. If your current panel can safely support the charger, the install stays simple. If not, they'll explain the upgrade path clearly.",
  },
  {
    question: 'What kind of EV charging projects do you handle?',
    answer:
      'The company handles residential and commercial EV charging installs, including garage, driveway, detached building, and acreage setups. Projects can range from straightforward home charging to more advanced energy-management or larger-site charging plans.',
  },
  {
    question: 'Do you handle permits and inspections?',
    answer:
      'Yes. Clear Electrical Solutions presents permitting and inspection coordination as part of a code-compliant installation process, so clients are not left chasing paperwork on their own.',
  },
  {
    question: 'What affects the cost of an EV charger installation?',
    answer:
      "Cost depends on your panel capacity, the charger location, cable run distance, whether trenching or a detached building is involved, and whether the panel needs upgrading. Clear Electrical Solutions emphasizes clear, upfront pricing before work begins.",
  },
  {
    question: 'Can you install EV chargers on detached garages or acreage properties?',
    answer:
      'Yes. The site specifically highlights acreage work, detached garages, outbuildings, and underground runs, which makes Clear Electrical a fit for EV charging projects beyond a standard attached garage wall.',
  },
  {
    question: 'Can you help if I want a more advanced setup later?',
    answer:
      "Yes. Clear Electrical Solutions positions its EV charger service around both basic installs and advanced energy-management setups, so the system can be planned with future expansion in mind.",
  },
  {
    question: 'Can you install the charger outdoors or in an attached garage?',
    answer:
      'Yes. Outdoor locations, attached garages, detached garages, and outbuildings are all part of the service mix, with the install tailored to the property layout and local conditions.',
  },
];

export function EVChargerPage() {
  return (
    <>
      <SEO
        title="EV Charger Installation Calgary | Clear Electrical Solutions"
        description="Home and commercial EV charger installation in Calgary from Clear Electrical Solutions. Load reviews, clean workmanship, detached garage setups, and clear quotes."
        canonical="/ev-charger"
      />
      <JsonLd schema={webPageSchema({
        name: 'EV Charger Installation Calgary | Clear Electrical Solutions',
        description:
          'Home and commercial EV charger installation in Calgary from Clear Electrical Solutions. Load reviews, clean workmanship, detached garage setups, and clear quotes.',
        path: '/ev-charger',
      })} />
      <JsonLd schema={serviceSchema({
        name: 'EV Charger Installation',
        description: 'Residential and commercial EV charger installation for Calgary homes, garages, detached buildings, and business properties.',
        url: 'https://clear-electrical.ca/ev-charger',
        serviceType: 'EV Charger Installation',
      })} />
      <JsonLd schema={faqPageSchema(EV_FAQS)} />
      <JsonLd schema={breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'EV Charger Installation', path: '/ev-charger' },
      ])} />
      <main>
        <EVHero />
        <EVTrustBar />
        <EVIntro />
        <EVBenefits />
        <EVProcess />
        <EVFAQ />
        <ContactCTA />
      </main>
    </>
  );
}
