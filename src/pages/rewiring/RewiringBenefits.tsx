import { ShieldCheck, TrendingUp, Zap, Home, FileCheck, ArrowRight } from 'lucide-react';

const benefits = [
 {
 icon: ShieldCheck,
 title: 'Safer Wiring Foundation',
 description:
 'Replacing aging conductors, loose connections, and undersized circuits removes the kinds of faults that lead to nuisance tripping, overheating, and unreliable power.',
 metric: 'Safer',
 metricLabel: 'system performance',
 },
 {
 icon: TrendingUp,
 title: 'Future-Ready Capacity',
 description:
 'A proper rewiring plan leaves room for EV charging, heat pumps, kitchen upgrades, workshops, and other modern loads without piecemeal fixes later.',
 metric: 'EV + HVAC',
 metricLabel: 'ready infrastructure',
 },
 {
 icon: Zap,
 title: 'Better Renovation Flow',
 description:
 'When the wiring is planned while walls are open, circuits, switches, receptacles, and lighting can be laid out properly instead of being forced around old limitations.',
 metric: 'Open Walls',
 metricLabel: 'best time to upgrade',
 },
 {
 icon: FileCheck,
 title: 'Code-Compliant Close-Out',
 description:
 'Permits, inspections, labeling, and documented completion matter just as much as the wire itself. Clear Electrical builds rewiring work to pass inspection and stay dependable long after close-out.',
 metric: 'Permits',
 metricLabel: 'handled when required',
 },
 {
 icon: Home,
 title: 'Long-Term Reliability',
 description:
 'New devices, clearly labelled circuits, and properly terminated conductors make the system easier to service and much less likely to create repeat electrical headaches.',
 metric: 'Clean',
 metricLabel: 'serviceable layout',
 },
 {
 icon: ShieldCheck,
 title: 'Clear Scope and Pricing',
 description:
 'The source site consistently emphasizes honest pricing and no surprises. That matters on rewiring projects, where understanding the scope before opening walls makes the whole job less stressful.',
 metric: 'No Surprises',
 metricLabel: 'clear recommendations',
 },
];

export function RewiringBenefits() {
 return (
 <section className="bg-surface-container-low py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="grid lg:grid-cols-[1fr_1.8fr] gap-12 lg:gap-20 items-start">
 <div className="lg:sticky lg:top-28">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 The Case for Rewiring
 </p>
 <h2 className="text-primary mb-5">
 What a Proper Rewire Actually Gives You
 </h2>
 <p className="text-gray-500 text-base leading-relaxed mb-8">
 Rewiring a home is a significant project. Here&rsquo;s a clear-eyed look at what
 you actually get when the work is planned properly from the panel out.
 </p>

 <div className="bg-primary rounded-2xl p-7">
 <p className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-5">
 Our Standard on Every Rewire
 </p>
 <ul className="space-y-3.5">
 {[
 'Permit and inspection path reviewed before work begins',
 'Load calculation and panel capacity checked first',
 'Copper replacement or approved remediation plan',
 'AFCI and GFCI protection where required',
 'Labeled circuits and clean device layouts',
 'Inspection completed before close-up when required',
 'Smoke and CO protection updated to current code',
 ].map((item) => (
 <li key={item} className="flex items-center gap-3 text-gray-300 text-sm">
 <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0"/>
 {item}
 </li>
 ))}
 </ul>

 <div className="mt-7 pt-6">
 <button className="w-full inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 group text-sm">
 Get a Free Rewiring Quote
 <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"/>
 </button>
 </div>
 </div>
 </div>

 <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
 {benefits.map((benefit) => (
 <BenefitCard key={benefit.title} {...benefit} />
 ))}
 </div>
 </div>
 </div>
 </section>
 );
}

interface BenefitCardProps {
 icon: React.ElementType;
 title: string;
 description: string;
 metric: string;
 metricLabel: string;
}

function BenefitCard({ icon: Icon, title, description, metric, metricLabel }: BenefitCardProps) {
 return (
 <div className="group p-6 rounded-2xl bg-surface hover:border-secondary/30 hover:shadow-ambient transition-all duration-300">
 <div className="flex items-start gap-4 mb-4">
 <div className="w-10 h-10 rounded-xl bg-secondary/10 group-hover:bg-secondary flex items-center justify-center transition-colors duration-300 shrink-0">
 <Icon className="w-5 h-5 text-secondary group-hover:text-white transition-colors duration-300"strokeWidth={1.75} />
 </div>
 <div>
 <span className="font-bold text-2xl text-secondary tracking-tight">{metric}</span>
 <span className="block text-gray-400 text-xs mt-0.5">{metricLabel}</span>
 </div>
 </div>
 <h3 className="text-primary font-bold text-base mb-2 leading-snug">{title}</h3>
 <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
 </div>
 );
}
