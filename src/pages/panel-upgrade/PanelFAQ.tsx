import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
 {
 question: 'How do I know if my panel actually needs replacing?',
 answer:
"The clearest signs are repeated breaker trips, flickering lights under load, warm equipment, an older panel with no room left, or plans to add larger electrical demands like EV charging, HVAC, or a workshop.",
 },
 {
 question: 'What amperage panel does my home need?',
 answer:
"Many homes are well served by 200 amps, while larger homes and acreage properties with several heavier loads can need more. The right answer depends on the actual property and planned equipment.",
 },
 {
 question: 'How long does a panel upgrade take?',
 answer:
"Most standard panel upgrades are completed in a single day, though the exact timing depends on service conditions and whether other electrical work is bundled into the project.",
 },
 {
 question: 'Do I need to be home during the panel upgrade?',
 answer:
"We require someone over 18 to be present for the start of the work to give us access to the electrical room or basement. After that, you're welcome to be home or away. We'll contact you when the job is done and power is restored.",
 },
 {
 question: 'Do you handle permits and inspections?',
 answer:
"Yes. Clear Electrical Solutions positions permits and inspections as part of the upgrade process, so the paperwork and close-out steps do not get pushed back onto the client.",
 },
 {
 question: 'Can a panel upgrade prepare the property for future loads?',
 answer:
"Yes. Panel upgrades are often about more than the panel itself. They create room for EV chargers, hot tubs, HVAC, detached buildings, and home additions without overloading the system.",
 },
 {
 question: 'Will my power be completely off during the upgrade?',
 answer:
"Yes, your home will be without power during the installation — typically for the duration of the job, which is 4 to 8 hours. We coordinate the timing with you in advance. In almost every residential upgrade, power is fully restored before we leave.",
 },
 {
 question: 'What affects the cost of a panel upgrade?',
 answer:
"Cost depends on the current service size, target amperage, access conditions, whether the service is overhead or underground, and whether related equipment also needs updating. The quote is meant to be clear before work begins.",
 },
];

export function PanelFAQ() {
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
 Everything you need to know before booking your panel upgrade. Have a specific
 question?{' '}
 <button className="text-secondary font-semibold hover:underline underline-offset-2">
 Contact us directly.
 </button>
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
