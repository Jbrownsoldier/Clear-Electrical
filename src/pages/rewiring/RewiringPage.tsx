import { RewiringHero } from './RewiringHero';
import { RewiringTrustBar } from './RewiringTrustBar';
import { RewiringWhenNeeded } from './RewiringWhenNeeded';
import { RewiringRenovation } from './RewiringRenovation';
import { RewiringBenefits } from './RewiringBenefits';
import { RewiringFAQ } from './RewiringFAQ';
import { ContactCTA } from '../../components/ContactCTA';
import { SEO } from '../../components/SEO';
import { JsonLd } from '../../components/JsonLd';
import { serviceSchema, faqPageSchema, breadcrumbSchema, webPageSchema } from '../../lib/schemas';
import { company } from '../../config/company';

const REWIRING_FAQS = [
  {
    question: 'How long does a full house rewiring take?',
    answer:
      'Most rewiring and renovation wiring projects in Calgary are completed in stages. Open-wall renovations move quickly, while full occupied-home rewires take longer because circuits are sequenced room by room. Clear Electrical maps the scope first, then gives you a realistic timeline before work begins.',
  },
  {
    question: 'Do I need permits for rewiring work?',
    answer:
      'In most cases, yes. New circuits, panel changes, major rewiring, and renovation electrical work typically require permits and inspection sign-off. Clear Electrical handles that coordination for you so the work is documented and code-compliant.',
  },
  {
    question: 'Can I stay in my home during the rewiring?',
    answer:
      "In most cases, yes. We sequence the work to keep portions of your home functional at any given time. You'll have some areas without power temporarily as we work through the house. We do need to shut off main power for the panel work, but this is typically a short period during the day. We discuss the schedule in detail before starting.",
  },
  {
    question: 'What is knob-and-tube wiring and why is it a problem?',
    answer:
      "Knob-and-tube is an older wiring method that lacks grounding and was never designed for today's insulation, appliance loads, or safety expectations. If it is still active, it usually needs a proper assessment and often a replacement plan before other upgrades make sense.",
  },
  {
    question: 'Is aluminum wiring dangerous?',
    answer:
      'Aluminum branch wiring needs careful evaluation. Clear Electrical offers both full replacement and approved repair options such as proper terminations and pigtailing, depending on the condition of the system, access, and your budget.',
  },
  {
    question: 'How do I know if I need a full rewire or just an upgrade?',
    answer:
      "The scope depends on what's actually in your walls. A panel upgrade alone makes sense when your wiring is in good condition but your service capacity is the limiting factor. A rewire is warranted when the wiring itself is the issue — age, type, or condition. We'll assess both during our site visit and give you an honest recommendation, not the most expensive one.",
  },
  {
    question: "What's included in a renovation rough-in?",
    answer:
      'A rough-in includes the behind-the-walls electrical work before insulation and drywall: new cable runs, boxes, dedicated appliance circuits, lighting and switch layouts, and the panel planning needed to support the finished space. Clear Electrical coordinates that scope with your contractor so the schedule stays on track.',
  },
  {
    question: 'Do you wire detached garages, shops, and outbuildings?',
    answer:
      'Yes. Detached garages, workshops, acreage buildings, and other outbuildings are part of Clear Electrical’s residential wiring scope. That can include sub-panels, 240V circuits, lighting, and underground feeds planned for current and future use.',
  },
  {
    question: 'Do you handle permits and inspections?',
    answer:
      'Yes. Clear Electrical manages the permit and inspection process where required, including the paperwork, scheduling, and any follow-up needed to bring the work to final sign-off.',
  },
];

export function RewiringPage() {
  return (
    <>
      <SEO
        title={`House Wiring & Rewiring Calgary | ${company.shortName}`}
        description="Whole-home rewiring, aluminum wiring solutions, renovation rough-ins, garage wiring, and code-compliant house wiring services in Calgary."
        canonical="/rewiring"
      />
      <JsonLd schema={webPageSchema({
        name: `House Wiring & Rewiring Calgary | ${company.shortName}`,
        description:
          'Whole-home rewiring, aluminum wiring solutions, renovation rough-ins, garage wiring, and code-compliant house wiring services in Calgary.',
        path: '/rewiring',
      })} />
      <JsonLd schema={serviceSchema({
        name: 'Rewiring & Renovation Electrical',
        description: 'Whole-home rewiring, aluminum wiring solutions, renovation rough-ins, new home wiring, and garage or outbuilding electrical services across Calgary and nearby communities.',
        url: `${company.siteUrl}/rewiring`,
        serviceType: 'Electrical Rewiring',
      })} />
      <JsonLd schema={faqPageSchema(REWIRING_FAQS)} />
      <JsonLd schema={breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Rewiring & Renovations', path: '/rewiring' },
      ])} />
      <main>
        <RewiringHero />
        <RewiringTrustBar />
        <RewiringWhenNeeded />
        <RewiringRenovation />
        <RewiringBenefits />
        <RewiringFAQ />
        <ContactCTA />
      </main>
    </>
  );
}
