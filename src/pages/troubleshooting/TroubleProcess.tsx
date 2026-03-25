import { Phone, CalendarClock, Search, ClipboardCheck, Wrench, ArrowRight } from 'lucide-react';

const steps = [
 {
 icon: Phone,
 number: '01',
 title: 'Call or Contact Us',
 description:
"Describe what you're experiencing — where the problem is, when it started, what it looks, sounds, or smells like. We'll ask a few targeted questions to assess urgency and prepare before we arrive.",
 detail: 'Response within hours',
 },
 {
 icon: CalendarClock,
 number: '02',
 title: 'Same-Day or Next-Morning Booking',
 description:
"Most troubleshooting calls are booked same day. For active hazards — sparking, burning smell, or a panel that won't stop tripping — we treat these as priority dispatches.",
 detail: 'Priority dispatch for active hazards',
 },
 {
 icon: Search,
 number: '03',
 title: 'Thorough On-Site Diagnosis',
 description:
"We don't start with assumptions. Our electricians use a systematic diagnostic process — checking load levels, inspecting connections, testing circuits, and tracing the issue to its actual source rather than treating the surface symptom.",
 detail: 'Root cause, not just symptom',
 },
 {
 icon: ClipboardCheck,
 number: '04',
 title: 'Clear Explanation & Upfront Quote',
 description:
"Before we touch anything, we explain what we found in plain language and give you a clear quote for the repair. No pressure, no technical jargon, no surprise invoices. You decide how to proceed.",
 detail: 'Quote before any work starts',
 },
 {
 icon: Wrench,
 number: '05',
 title: 'Repair, Test, and Verify',
 description:
"Once you approve the work, we complete the repair and run a full test to confirm the issue is resolved and the circuit is operating safely. We don't close out a job until we're confident it's right.",
 detail: 'Tested and verified before we leave',
 },
];

export function TroubleProcess() {
 return (
 <section className="bg-surface-container-low py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-20 items-start">
 <div className="lg:sticky lg:top-28">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 Our Process
 </p>
 <h2 className="text-primary mb-5">
 From Your First Call to a Verified Fix
 </h2>
 <p className="text-gray-500 text-base leading-relaxed mb-8">
 A structured, no-guesswork approach that finds the real problem and resolves
 it in a single visit wherever possible.
 </p>

 <div className="bg-primary rounded-2xl p-7">
 <p className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-5">
 What You Can Expect
 </p>
 <ul className="space-y-3.5">
 {[
 'Systematic root-cause diagnosis',
 'Plain-language explanation of findings',
 'Upfront quote before any work begins',
 'Licensed electrician on every call',
 'Circuit tested and verified after repair',
 'No repeat visits for the same fault',
 ].map((item) => (
 <li key={item} className="flex items-center gap-3 text-gray-300 text-sm">
 <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0"/>
 {item}
 </li>
 ))}
 </ul>

 <div className="mt-7 pt-6">
 <button className="w-full inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 group text-sm">
 Book a Diagnosis
 <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"/>
 </button>
 </div>
 </div>
 </div>

 <div className="space-y-3">
 {steps.map((step, index) => (
 <ProcessStep key={step.number} {...step} isLast={index === steps.length - 1} />
 ))}
 </div>
 </div>
 </div>
 </section>
 );
}

interface ProcessStepProps {
 icon: React.ElementType;
 number: string;
 title: string;
 description: string;
 detail: string;
 isLast: boolean;
}

function ProcessStep({ icon: Icon, number, title, description, detail, isLast }: ProcessStepProps) {
 return (
 <div className="group relative flex gap-5 md:gap-6 p-6 md:p-7 rounded-2xl bg-surface hover:border-secondary/30 hover:shadow-ambient transition-all duration-300">
 <div className="flex flex-col items-center shrink-0">
 <div className="w-11 h-11 rounded-xl bg-secondary/10 group-hover:bg-secondary flex items-center justify-center transition-colors duration-300">
 <Icon className="w-5 h-5 text-secondary group-hover:text-white transition-colors duration-300"strokeWidth={1.75} />
 </div>
 {!isLast && <div className="w-px flex-1 mt-3 bg-outline-variant/15 min-h-[16px]"/>}
 </div>

 <div className="flex-1 pt-1">
 <div className="flex items-center gap-3 mb-1.5">
 <span className="text-secondary/60 font-bold text-xs tracking-widest">{number}</span>
 <span className="w-px h-3 bg-outline-variant/15"/>
 <span className="text-gray-400 text-xs font-medium">{detail}</span>
 </div>
 <h3 className="text-primary font-bold text-base mb-2 leading-snug">{title}</h3>
 <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
 </div>
 </div>
 );
}
