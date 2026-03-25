import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
 {
 question: 'How long does EV charger installation take?',
 answer:
 'Most home EV charger installs are completed in a single visit, though detached garages, outbuildings, trenching, or panel upgrades can add time.',
 },
 {
 question: 'Do I need to upgrade my electrical panel for EV charging?',
 answer:
"Not always. Clear Electrical Solutions starts with a panel and load review first, so you only move to a panel upgrade if the property actually needs it.",
 },
 {
 question: 'What kind of EV charging installs do you handle?',
 answer:
"The service covers home and commercial EV charging setups, including attached garages, detached garages, outbuildings, and acreage properties that need longer or more involved power runs.",
 },
 {
 question: 'Do you handle permits and inspections?',
 answer:
"Yes. Clear Electrical Solutions positions permitting and inspection coordination as part of a code-compliant installation process, rather than something the client has to manage alone.",
 },
 {
 question: 'What affects EV charger installation cost?',
 answer:
"Cost depends on your panel capacity, charger location, cable run distance, detached-building access, trenching needs, and whether any panel work is required. The company emphasizes transparent pricing before work starts.",
 },
 {
 question: 'Can you install chargers on detached garages or acreage properties?',
 answer:
"Yes. Detached garages, outbuildings, and acreage properties are part of the service mix, which is especially useful when an EV charger needs a longer run or an upgraded electrical plan.",
 },
 {
 question: 'Can you plan for a more advanced setup later?',
 answer:
"Yes. Clear Electrical Solutions promotes both simple installs and more advanced energy-management setups, so the system can be planned around future needs as well as today’s charger.",
 },
 {
 question: 'Can you install the charger outdoors or in an attached garage?',
 answer:
"Yes. Outdoor installs, attached garages, detached garages, and similar property layouts are all part of the company’s EV charging service offering.",
 },
];

export function EVFAQ() {
 const [openIndex, setOpenIndex] = useState<number | null>(null);

 const toggle = (index: number) => {
 setOpenIndex((prev) => (prev === index ? null : index));
 };

 return (
 <section className="bg-surface py-20 md:py-28">
 <div className="max-w-3xl mx-auto container-padding">
 <div className="text-center mb-14">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 FAQ
 </p>
 <h2 className="text-primary mb-4">Common Questions</h2>
 <p className="text-gray-500 text-lg leading-relaxed">
 Everything you need to know about EV charger installation. Still have a question?{' '}
 <button className="text-secondary font-semibold hover:underline underline-offset-2">
 Contact us directly.
 </button>
 </p>
 </div>

 <div className="space-y-4">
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
 className="w-full flex items-center justify-between gap-6 py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 rounded-sm"
 aria-expanded={isOpen}
 >
 <span
 className={`text-base md:text-[1.0625rem] font-semibold transition-colors duration-200 ${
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
 <p className="pb-6 text-gray-500 leading-relaxed text-[0.9375rem] md:text-base">
 {answer}
 </p>
 </div>
 </div>
 );
}
