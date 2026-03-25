import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
 {
 question: 'How long does a full house rewiring take?',
 answer:
"Most rewiring and renovation wiring projects in Calgary are completed in stages. Open-wall renovations move quickly, while full occupied-home rewires take longer because circuits are sequenced room by room. Clear Electrical maps the scope first, then gives you a realistic timeline before work begins.",
 },
 {
 question: 'Do I need permits for rewiring work?',
 answer:
"In most cases, yes. New circuits, panel changes, major rewiring, and renovation electrical work typically require permits and inspection sign-off. Clear Electrical handles that coordination for you so the work is documented and code-compliant.",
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
"Aluminum branch wiring needs careful evaluation. Clear Electrical offers both full replacement and approved repair options such as proper terminations and pigtailing, depending on the condition of the system, access, and your budget.",
 },
 {
 question: 'How do I know if I need a full rewire or just an upgrade?',
 answer:
"The scope depends on what's actually in your walls. A panel upgrade alone makes sense when your wiring is in good condition but your service capacity is the limiting factor. A rewire is warranted when the wiring itself is the issue — age, type, or condition. We'll assess both during our site visit and give you an honest recommendation, not the most expensive one.",
 },
 {
 question: 'What\'s included in a renovation rough-in?',
 answer:
"A rough-in includes the behind-the-walls electrical work before insulation and drywall: new cable runs, boxes, dedicated appliance circuits, lighting and switch layouts, and the panel planning needed to support the finished space. Clear Electrical coordinates that scope with your contractor so the schedule stays on track.",
 },
 {
 question: 'Do you wire detached garages, shops, and outbuildings?',
 answer:
"Yes. Detached garages, workshops, acreage buildings, and other outbuildings are part of Clear Electrical's residential wiring scope. That can include sub-panels, 240V circuits, lighting, and underground feeds planned for current and future use.",
 },
 {
 question: 'Do you handle permits and inspections?',
 answer:
"Yes. Clear Electrical manages the permit and inspection process where required, including the paperwork, scheduling, and any follow-up needed to bring the work to final sign-off.",
 },
];

export function RewiringFAQ() {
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
 <h2 className="text-primary mb-4">Common Questions About Rewiring</h2>
 <p className="text-gray-500 text-lg leading-relaxed">
 Straightforward answers to what homeowners most often ask before committing to a
 rewiring project.{' '}
 <button className="text-secondary font-semibold hover:underline underline-offset-2">
 Contact us
 </button>{' '}
 for anything specific to your home.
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
