import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
 {
 question: 'How quickly can you respond to an electrical problem?',
 answer:
"Most troubleshooting calls are booked same day or the following morning. For active hazards — burning smell, sparking, or a breaker that won't stay reset — we treat these as priority dispatches and do our best to respond within hours. Call us directly for urgent situations.",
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
"Yes. Clear Electrical Solutions handles troubleshooting for homes, businesses, shops, and commercial spaces, including more involved power-distribution and equipment-related electrical issues.",
 },
 {
 question: 'My breaker keeps tripping. Should I just replace it?',
 answer:
"Not necessarily. A breaker that trips repeatedly is usually doing its job — something on that circuit is drawing more current than it should. Simply replacing the breaker without finding the underlying cause is a dangerous approach. We diagnose what's overloading the circuit before recommending any repair.",
 },
 {
 question: 'Is sparking from an outlet an emergency?',
 answer:
"It depends on the type of sparking. A very brief, small spark when you first plug something in can be normal. Persistent sparking, sparking accompanied by a burning smell, or sparking from an outlet that's discolored or warm — these are emergencies. Turn off the circuit at the breaker and call us immediately.",
 },
 {
 question: 'Do you work on homes with aluminum wiring?',
 answer:
"Yes. Homes built between the mid-1960s and early 1980s often have aluminum branch circuit wiring, which requires specific devices and techniques to maintain safely. We're experienced with aluminum wiring repairs and use code-compliant methods including anti-oxidant compounds and rated devices.",
 },
 {
 question: 'Can you diagnose problems without opening walls?',
 answer:
"In most cases, yes. We use non-invasive diagnostic tools — circuit testers, thermal imaging, and load analysis — to locate faults without destructive investigation wherever possible. When we do need to open a wall or junction box, we're clear about it upfront and tidy up when we're done.",
 },
];

export function TroubleFAQ() {
 const [openIndex, setOpenIndex] = useState<number | null>(null);

 const toggle = (index: number) => {
 setOpenIndex((prev) => (prev === index ? null : index));
 };

 return (
 <section className="bg-surface-container-low py-20 md:py-28">
 <div className="max-w-3xl mx-auto container-padding">
 <div className="text-center mb-14">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 FAQ
 </p>
 <h2 className="text-primary mb-4">Common Questions</h2>
 <p className="text-gray-500 text-lg leading-relaxed">
 Everything you need to know before booking a troubleshooting call.{' '}
 <button className="text-secondary font-semibold hover:underline underline-offset-2">
 Contact us directly
 </button>{' '}
 if you have something specific.
 </p>
 </div>

 <div className="bg-surface rounded-2xl shadow-ambient space-y-4 overflow-hidden">
 {faqs.map((faq, index) => (
 <FAQItem
 key={index}
 question={faq.question}
 answer={faq.answer}
 isOpen={openIndex === index}
 onToggle={() => toggle(index)}
 />
 ))}
 </div>
 </div>
 </section>
 );
}

interface FAQItemProps {
 question: string;
 answer: string;
 isOpen: boolean;
 onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
 return (
 <div className="group">
 <button
 onClick={onToggle}
 className="w-full flex items-center justify-between gap-6 py-5 px-7 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-inset"
 aria-expanded={isOpen}
 >
 <span
 className={`text-sm md:text-[0.9375rem] font-semibold transition-colors duration-200 ${
 isOpen ? 'text-secondary' : 'text-primary group-hover:text-secondary'
 }`}
 >
 {question}
 </span>
 <span
 className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-200 ${
 isOpen
 ? 'bg-secondary border-secondary text-white'
 : 'bg-surface border-outline-variant/15 text-gray-400 group-hover:border-secondary group-hover:text-secondary'
 }`}
 >
 {isOpen ? (
 <Minus className="w-3.5 h-3.5"strokeWidth={2.5} />
 ) : (
 <Plus className="w-3.5 h-3.5"strokeWidth={2.5} />
 )}
 </span>
 </button>

 <div
 className={`overflow-hidden transition-all duration-300 ease-in-out ${
 isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
 }`}
 >
 <p className="pb-5 px-7 text-gray-500 leading-relaxed text-sm md:text-[0.9375rem]">
 {answer}
 </p>
 </div>
 </div>
 );
}
