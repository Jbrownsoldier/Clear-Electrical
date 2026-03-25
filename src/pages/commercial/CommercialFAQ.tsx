import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
 {
 question: 'Do you work after hours or on weekends?',
 answer:
"Yes. Many commercial clients require work outside of business hours to avoid disruption — evenings, weekends, and holiday shutdowns are all options we accommodate. After-hours work is discussed during the quoting process and factored into the project schedule from the start, not added as an afterthought.",
 },
 {
 question: 'How do you minimize disruption to our business?',
 answer:
"We plan the work sequence with disruption as a primary constraint, not an afterthought. This means phased access, after-hours scheduling, temporary power arrangements where needed, and daily site clean-up. We communicate the schedule clearly so your team knows what to expect and when.",
 },
 {
 question: 'Do you handle permits for commercial work?',
 answer:
"Yes. Clear Electrical handles permit and inspection coordination where the scope requires it, so your project stays documented and code-compliant without adding more admin work to your team.",
 },
 {
 question: 'What size commercial projects do you take on?',
 answer:
"The commercial scope ranges from troubleshooting and maintenance calls to office, retail, restaurant, warehouse, and light industrial electrical projects. Clear Electrical also handles focused specialty scopes like lighting, backup power, exhaust fans, and equipment troubleshooting.",
 },
 {
 question: 'Can you work alongside our general contractor or property manager?',
 answer:
"Yes, and we prefer it when the coordination is structured. We are experienced working as a subtrade within a GC-managed project — we understand drawing sets, RFIs, site meetings, and the coordination required with other trades. We communicate directly with your PM or GC as required.",
 },
 {
 question: 'Do you provide emergency or urgent commercial service?',
 answer:
"Yes. The Clear Electrical site emphasizes quick diagnostics, power restoration, and urgent support for active electrical problems. Response time depends on the day and scope, but urgent issues are prioritized wherever possible.",
 },
 {
 question: 'How are commercial projects quoted?',
 answer:
"Commercial projects are always quoted after a site assessment — not over the phone. We visit the space, review the existing electrical, understand the scope, and provide a written, itemized quote within 24–48 hours. Fixed-price quotes are our standard; time-and-material is available for projects where the scope is genuinely undefined at the outset.",
 },
 {
 question:"What documentation do we receive at project completion?",
 answer:
"Project close-out can include permit documentation, labelled panels or circuits, and any relevant product or equipment information tied to the completed work. The goal is a clean handoff that makes the system easier to operate and maintain.",
 },
];

export function CommercialFAQ() {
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
 <h2 className="text-primary mb-4">
 Commercial Electrical Questions, Answered
 </h2>
 <p className="text-gray-500 text-lg leading-relaxed">
 What business owners, office managers, and general contractors most often ask
 before engaging us.{' '}
 <button className="text-secondary font-semibold hover:underline underline-offset-2">
 Contact us
 </button>{' '}
 with anything specific to your project.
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
