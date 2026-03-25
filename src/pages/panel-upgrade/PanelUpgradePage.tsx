import { PanelHero } from './PanelHero';
import { PanelTrustBar } from './PanelTrustBar';
import { PanelProblemSolution } from './PanelProblemSolution';
import { PanelSigns } from './PanelSigns';
import { PanelProcess } from './PanelProcess';
import { PanelTrust } from './PanelTrust';
import { PanelFAQ } from './PanelFAQ';
import { ContactCTA } from '../../components/ContactCTA';
import { SEO } from '../../components/SEO';
import { JsonLd } from '../../components/JsonLd';
import { serviceSchema, faqPageSchema, breadcrumbSchema, webPageSchema } from '../../lib/schemas';

const PANEL_FAQS = [
  {
    question: 'How do I know if my panel actually needs replacing?',
    answer:
      "The clearest signs are repeated breaker trips, flickering lights under load, warm equipment, an older panel that can't keep up, or new electrical demands like EV charging, saunas, HVAC equipment, or workshop power.",
  },
  {
    question: 'What amperage panel does my home need?',
    answer:
      "Many homes are well served by 200 amps, while larger homes, acreage properties, or sites with multiple heavy loads can need more. Clear Electrical Solutions reviews your actual usage before recommending the right capacity.",
  },
  {
    question: 'How long does a panel upgrade take?',
    answer:
      "Most straightforward panel upgrades are completed in a single day. Timing can change if the project also includes service changes, trenching, meter work, or additional circuits.",
  },
  {
    question: 'Do I need to be home during the panel upgrade?',
    answer:
      "It helps to have someone available at the start so the crew can confirm access and project details, then the remainder depends on the property and the agreed schedule.",
  },
  {
    question: 'Do you handle permits and inspections?',
    answer:
      'Yes. Clear Electrical Solutions positions permitting and inspection coordination as part of the panel-upgrade process, so clients get a cleaner path from assessment through final completion.',
  },
  {
    question: 'Can a panel upgrade help with future electrical loads?',
    answer:
      'Yes. Panel upgrades are often driven by future needs like EV chargers, hot tubs, HVAC, shop equipment, or home additions. The goal is to create safe capacity now instead of running out again later.',
  },
  {
    question: 'Will my power be completely off during the upgrade?',
    answer:
      'There is usually a temporary outage while the old panel is removed and the new one is installed. Clear Electrical Solutions plans the schedule around that downtime and aims for an organized same-day handoff on standard upgrades.',
  },
  {
    question: 'What affects the cost of a panel upgrade?',
    answer:
      'Cost depends on your current service size, the target amperage, access conditions, whether the service is overhead or underground, and whether related equipment also needs updating. The company emphasizes transparent pricing before the work starts.',
  },
];

export function PanelUpgradePage() {
  return (
    <>
      <SEO
        title="Electrical Panel Upgrades Calgary | Clear Electrical Solutions"
        description="Home electrical panel upgrades in Calgary from Clear Electrical Solutions. Add safe capacity for EV chargers, hot tubs, HVAC, workshops, and future loads."
        canonical="/panel-upgrade"
      />
      <JsonLd schema={webPageSchema({
        name: 'Electrical Panel Upgrades Calgary | Clear Electrical Solutions',
        description:
          'Home electrical panel upgrades in Calgary from Clear Electrical Solutions. Add safe capacity for EV chargers, hot tubs, HVAC, workshops, and future loads.',
        path: '/panel-upgrade',
      })} />
      <JsonLd schema={serviceSchema({
        name: 'Electrical Panel Upgrade',
        description: 'Residential and commercial panel upgrades, service-capacity planning, and subpanel solutions for Calgary properties.',
        url: 'https://clear-electrical.ca/panel-upgrade',
        serviceType: 'Electrical Panel Upgrade',
      })} />
      <JsonLd schema={faqPageSchema(PANEL_FAQS)} />
      <JsonLd schema={breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Panel Upgrades', path: '/panel-upgrade' },
      ])} />
      <main>
        <PanelHero />
        <PanelTrustBar />
        <PanelProblemSolution />
        <PanelSigns />
        <PanelProcess />
        <PanelTrust />
        <PanelFAQ />
        <ContactCTA />
      </main>
    </>
  );
}
