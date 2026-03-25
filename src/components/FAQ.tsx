import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { homeFaqs } from '../config/company';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="bg-primary py-24 border-y border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="max-w-4xl mx-auto px-8 relative z-10">
        <div className="text-center mb-16">
          <p className="text-secondary font-headline font-bold uppercase tracking-[0.2em] text-sm mb-4">
            Knowledge Base
          </p>
          <h2 className="text-white font-headline font-black text-4xl md:text-5xl tracking-tighter uppercase mb-6">Frequently Asked Questions</h2>
          <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto">
            Operational details and technical specifications. Require further assistance?{' '}
            <a href="#contact-form" className="text-secondary font-bold hover:underline underline-offset-4 tracking-wide">
              Initialize Contact.
            </a>
          </p>
        </div>

        <div className="space-y-4">
          {homeFaqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => toggle(index)}
              index={index}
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
  index: number;
}

function FAQItem({ question, answer, isOpen, onToggle, index }: FAQItemProps) {
  return (
    <div className={`group border border-white/10 rounded-xl overflow-hidden transition-all duration-300 ${isOpen ? 'bg-surface shadow-[0_0_30px_rgba(0,0,0,0.5)] border-secondary/30' : 'bg-surface/50 hover:bg-surface'}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-6 p-6 text-left focus:outline-none"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-6">
          <span className="font-headline font-black text-secondary/50 text-xl tracking-tighter">
            {(index + 1).toString().padStart(2, '0')}
          </span>
          <span
            className={`text-base md:text-lg font-headline font-bold tracking-tight transition-colors duration-200 ${
              isOpen ? 'text-white' : 'text-slate-300 group-hover:text-white'
            }`}
          >
            {question}
          </span>
        </div>
        <span
          className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${
            isOpen
              ? 'bg-secondary border-secondary text-primary rotate-180'
              : 'bg-transparent border-white/20 text-slate-400 group-hover:border-secondary group-hover:text-secondary'
          }`}
        >
          {isOpen ? (
            <Minus className="w-4 h-4" strokeWidth={3} />
          ) : (
            <Plus className="w-4 h-4" strokeWidth={3} />
          )}
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="px-6 pb-6 pt-2 ml-10 text-slate-400 leading-relaxed text-sm md:text-base border-t border-white/5">
          {answer}
        </p>
      </div>
    </div>
  );
}
