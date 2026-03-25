import { MessageSquare, ClipboardCheck, FileText, Zap, BadgeCheck, ArrowRight } from 'lucide-react';

const steps = [
 {
 icon: MessageSquare,
 number: '01',
 title: 'Free Quote & Consultation',
 description:
"Tell us about the property, the charger location, and whether the install is for a home, business, detached garage, or acreage setup. Clear Electrical Solutions starts with a straightforward conversation and a clear quote.",
 },
 {
 icon: ClipboardCheck,
 number: '02',
 title: 'Panel Capacity Review',
 description:
"Before installation, the electrical load is reviewed so the charger fits the system safely. If a panel upgrade or subpanel is the right next step, that gets explained clearly before work begins.",
 },
 {
 icon: FileText,
 number: '03',
 title: 'Plan, Permits & Scheduling',
 description:
"Permits and scheduling are handled as part of the process, keeping the project organized whether the work is a straightforward home install or a more involved detached-building run.",
 },
 {
 icon: Zap,
 number: '04',
 title: 'Professional Installation',
 description:
"The charger, circuit, and required wiring are installed cleanly and to code, with the layout adjusted to the property so the final result looks intentional and works reliably day to day.",
 },
 {
 icon: BadgeCheck,
 number: '05',
 title: 'Final Test & Walkthrough',
 description:
"After the install is complete, the system is tested and walked through so you know what was done, how the charger is set up, and what future expansion would look like if you need it.",
 },
];

export function EVProcess() {
 return (
 <section className="bg-primary py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="max-w-2xl mb-14 md:mb-16">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 How It Works
 </p>
 <h2 className="text-white mb-4">
 From Quote to Charging in Five Steps
 </h2>
 <p className="text-gray-400 text-lg leading-relaxed">
 A straightforward process designed to keep you informed at every stage —
 with zero surprises on installation day.
 </p>
 </div>

 <div className="space-y-4 mb-14">
 {steps.map((step, index) => (
 <ProcessStep
 key={step.number}
 {...step}
 isLast={index === steps.length - 1}
 />
 ))}
 </div>

 <div className="flex flex-col sm:flex-row items-center gap-4 pt-8">
 <button className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary text-white font-semibold px-7 py-4 rounded-xl transition-all duration-200 hover:shadow-[0_4px_20px_rgba(0,102,255,0.4)] group">
 Start Your Free Quote
 <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"/>
 </button>
 <p className="text-gray-500 text-sm">
 Clear scope, clean work, and no surprise handoff at the end.
 </p>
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
 isLast: boolean;
}

function ProcessStep({ icon: Icon, number, title, description, isLast }: ProcessStepProps) {
 return (
 <div className="group relative flex gap-6 md:gap-8 p-6 md:p-8 rounded-2xl hover:border-secondary/30 hover:bg-white/[0.03] transition-all duration-300">
 <div className="flex flex-col items-center shrink-0">
 <div className="w-12 h-12 rounded-xl bg-secondary/10 group-hover:bg-secondary flex items-center justify-center transition-colors duration-300">
 <Icon className="w-5 h-5 text-secondary group-hover:text-white transition-colors duration-300"strokeWidth={1.75} />
 </div>
 {!isLast && (
 <div className="w-px flex-1 mt-4 bg-white/10 min-h-[20px]"/>
 )}
 </div>

 <div className="flex-1 pt-1.5">
 <div className="flex items-center gap-3 mb-2">
 <span className="text-secondary/50 font-bold text-xs tracking-widest">{number}</span>
 </div>
 <h3 className="text-white font-bold text-lg mb-2 leading-snug">{title}</h3>
 <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
 </div>
 </div>
 );
}
