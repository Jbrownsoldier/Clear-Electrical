import { TroubleHero } from './TroubleHero';
import { TroubleTrustBar } from './TroubleTrustBar';
import { TroubleIssues } from './TroubleIssues';
import { TroubleWhyFast } from './TroubleWhyFast';
import { TroubleProcess } from './TroubleProcess';
import { TroubleFAQ } from './TroubleFAQ';
import { ContactCTA } from '../../components/ContactCTA';
import { SEO } from '../../components/SEO';
import { JsonLd } from '../../components/JsonLd';
import { serviceSchema, faqPageSchema, breadcrumbSchema, webPageSchema } from '../../lib/schemas';

const TROUBLE_FAQS = [
  {
    question: 'How quickly can you respond to an electrical problem?',
    answer:
      'Most troubleshooting calls are booked same day or the following morning. For active hazards — burning smell, sparking, or a breaker that won\'t stay reset — we treat these as priority dispatches and do our best to respond within hours. Call us directly for urgent situations.',
  },
  {
    question: 'How do you charge for troubleshooting?',
    answer:
      "We charge a diagnostic fee for the initial assessment, which covers our time to systematically find the problem. Once we've identified the fault, we provide an upfront quote for the repair before any work begins. If you approve the repair, the diagnostic fee is typically applied to the total.",
  },
  {
    question: 'What if the problem is intermittent or hard to find?',
    answer:
      "Intermittent faults are the most challenging to diagnose, but we have the tools and process to track them down. We use circuit analyzers, thermal detection, and load testing to identify faults that don't present constantly. We'll be transparent about what we find and how we're approaching the diagnosis.",
  },
  {
    question: 'Can you handle commercial electrical troubleshooting?',
    answer:
      "Yes. Clear Electrical Solutions handles troubleshooting for homes, businesses, shops, and commercial spaces, including more involved distribution and equipment-related electrical issues.",
  },
  {
    question: 'My breaker keeps tripping. Should I just replace it?',
    answer:
      'Not necessarily. A breaker that trips repeatedly is usually doing its job — something on that circuit is drawing more current than it should. Simply replacing the breaker without finding the underlying cause is a dangerous approach. We diagnose what\'s overloading the circuit before recommending any repair.',
  },
  {
    question: 'Is sparking from an outlet an emergency?',
    answer:
      'It depends on the type of sparking. A very brief, small spark when you first plug something in can be normal. Persistent sparking, sparking accompanied by a burning smell, or sparking from an outlet that\'s discolored or warm — these are emergencies. Turn off the circuit at the breaker and call us immediately.',
  },
  {
    question: 'Do you work on homes with aluminum wiring?',
    answer:
      "Yes. Homes built between the mid-1960s and early 1980s often have aluminum branch circuit wiring, which requires specific devices and techniques to maintain safely. We're experienced with aluminum wiring repairs and use code-compliant methods including anti-oxidant compounds and rated devices.",
  },
  {
    question: 'Can you diagnose problems without opening walls?',
    answer:
      'In most cases, yes. We use non-invasive diagnostic tools — circuit testers, thermal imaging, and load analysis — to locate faults without destructive investigation wherever possible. When we do need to open a wall or junction box, we\'re clear about it upfront and tidy up when we\'re done.',
  },
];

export function TroubleshootingPage() {
  return (
    <>
      <SEO
        title="Electrical Repairs & Troubleshooting Calgary | Clear Electrical Solutions"
        description="Electrical troubleshooting and repairs in Calgary for flickering lights, tripped breakers, power loss, warm outlets, and urgent electrical faults."
        canonical="/troubleshooting"
      />
      <JsonLd schema={webPageSchema({
        name: 'Electrical Repairs & Troubleshooting Calgary | Clear Electrical Solutions',
        description:
          'Electrical troubleshooting and repairs in Calgary for flickering lights, tripped breakers, power loss, warm outlets, and urgent electrical faults.',
        path: '/troubleshooting',
      })} />
      <JsonLd schema={serviceSchema({
        name: 'Electrical Troubleshooting & Repairs',
        description: 'Residential and commercial troubleshooting and repair service for Calgary electrical faults, power issues, and urgent hazard response.',
        url: 'https://clear-electrical.ca/troubleshooting',
        serviceType: 'Electrical Troubleshooting',
      })} />
      <JsonLd schema={faqPageSchema(TROUBLE_FAQS)} />
      <JsonLd schema={breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Electrical Troubleshooting', path: '/troubleshooting' },
      ])} />
      <main>
        <TroubleHero />
        <TroubleTrustBar />
        <TroubleIssues />
        <TroubleWhyFast />
        <TroubleProcess />
        <TroubleFAQ />
        <ContactCTA />
      </main>
    </>
  );
}
