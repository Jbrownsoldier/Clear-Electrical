import { MessageSquare, ClipboardList, FileText, Wrench, BadgeCheck, ArrowRight } from 'lucide-react';

const steps = [
 {
 icon: MessageSquare,
 number: '01',
 title: 'Free Assessment & Quote',
 description:
"We start with a quick conversation about your home's current setup, your electrical demands, and what you're planning to add. From there, we provide a clear, itemized quote with no hidden costs.",
 detail: 'Response within one business day',
 },
 {
 icon: ClipboardList,
 number: '02',
 title: 'Load Calculation & Panel Selection',
 description:
"Before any work begins, we calculate your home's total electrical load and select the right panel for your current needs and future capacity — typically a 200-amp or 400-amp service.",
 detail: 'Sized for today and tomorrow',
 },
 {
 icon: FileText,
 number: '03',
 title: 'Permits & Scheduling',
 description:
"Permits, scheduling, and the upgrade sequence are handled as part of the project plan so you know what happens when, and what downtime to expect.",
 detail: 'Filed before any work starts',
 },
 {
 icon: Wrench,
 number: '04',
 title: 'Installation Day',
 description:
"On installation day, we shut off power to your home, remove the old panel, install the new unit, reconnect all circuits, and restore power. We clean up completely before we leave. Most upgrades are complete in 4 to 8 hours.",
 detail: 'Most installs: same-day power restored',
 },
 {
 icon: BadgeCheck,
 number: '05',
 title: 'Final Review & Close-Out',
 description:
"Once the upgrade is complete, the final review and close-out steps are handled so the panel is ready for daily use and future expansion.",
 detail: 'You keep the permit on file',
 },
];

export function PanelProcess() {
 return (
 <section className="bg-surface-container-low py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-20 items-start">
 <div className="lg:sticky lg:top-28">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 How It Works
 </p>
 <h2 className="text-primary mb-5">
 From First Call to Final Sign-Off
 </h2>
 <p className="text-gray-500 text-base leading-relaxed mb-8">
 A structured, transparent process that keeps you informed and your home protected
 at every stage.
 </p>

 <div className="bg-primary rounded-2xl p-7">
 <p className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-5">
 What's Always Included
 </p>
 <ul className="space-y-3.5">
 {[
 'Full panel removal and replacement',
 'All branch circuit reconnection',
 'Permits and inspection coordination',
 'Capacity planning for future loads',
 'Breaker labeling and panel schedule',
 'Full site cleanup',
 ].map((item) => (
 <li key={item} className="flex items-center gap-3 text-gray-300 text-sm">
 <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0"/>
 {item}
 </li>
 ))}
 </ul>

 <div className="mt-7 pt-6">
 <button className="w-full inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 group text-sm">
 Get a Free Quote
 <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"/>
 </button>
 </div>
 </div>
 </div>

 <div className="space-y-3">
 {steps.map((step, index) => (
 <StepCard key={step.number} {...step} isLast={index === steps.length - 1} />
 ))}
 </div>
 </div>
 </div>
 </section>
 );
}

interface StepCardProps {
 icon: React.ElementType;
 number: string;
 title: string;
 description: string;
 detail: string;
 isLast: boolean;
}

function StepCard({ icon: Icon, number, title, description, detail, isLast }: StepCardProps) {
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
