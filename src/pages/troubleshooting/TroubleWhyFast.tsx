import { AlertTriangle, TrendingUp, ShieldOff, Clock } from 'lucide-react';
import { company } from '../../config/company';

const risks = [
 {
 icon: AlertTriangle,
 stat: 'Fast',
 statLabel: 'hazard response matters',
 title: 'Electrical Faults Start Fires',
 description:
 'A burning smell, sparking outlet, or overheating connection is not something to leave for later. Quick diagnosis lowers the chance that a hidden fault turns into major damage.',
 color: 'red',
 },
 {
 icon: TrendingUp,
 stat: '3×',
 statLabel: 'more costly if delayed',
 title: 'Small Problems Become Big Ones',
 description:
 'A loose connection that causes occasional flickering today can deteriorate into a failed circuit, damaged appliances, or burned wiring within months. The repair cost multiplies with every stage of progression.',
 color: 'amber',
 },
 {
 icon: ShieldOff,
 stat: 'Known',
 statLabel: 'hazards should not wait',
 title: 'Ignored Faults Usually Get Worse',
 description:
"When the same breaker keeps tripping or a panel starts buzzing, the safest move is to investigate it properly before it becomes a larger repair or a bigger shutdown.",
 color: 'amber',
 },
 {
 icon: Clock,
 stat: 'Same',
 statLabel: 'day availability',
 title: 'We Move Quickly So You Can Too',
 description:
"Electrical problems disrupt daily life and business operations. We prioritize fast scheduling — most troubleshooting calls are booked same day or next morning — so you're not left waiting days for a resolution.",
 color: 'blue',
 },
];

const colorMap: Record<string, { stat: string; icon: string; border: string; bg: string }> = {
 red: {
 stat: 'text-red-600',
 icon: 'text-red-500',
 border: 'border-red-100',
 bg: 'bg-red-50',
 },
 amber: {
 stat: 'text-amber-600',
 icon: 'text-amber-500',
 border: 'border-amber-100',
 bg: 'bg-amber-50',
 },
 blue: {
 stat: 'text-secondary',
 icon: 'text-secondary',
 border: 'border-secondary/20',
 bg: 'bg-secondary/5',
 },
};

export function TroubleWhyFast() {
 return (
 <section className="bg-primary py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="max-w-2xl mb-14">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 Why Speed Matters
 </p>
 <h2 className="text-white mb-4">
 Electrical Problems Don&rsquo;t Wait — Neither Should You
 </h2>
 <p className="text-gray-400 text-lg leading-relaxed">
 Ignoring or delaying a suspected electrical fault isn&rsquo;t just inconvenient.
 In many cases, it&rsquo;s actively dangerous — and more expensive than acting immediately.
 </p>
 </div>

 <div className="grid md:grid-cols-2 gap-5 md:gap-6">
 {risks.map((risk) => (
 <RiskCard key={risk.title} {...risk} />
 ))}
 </div>

 <div className="mt-8 p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.03] flex flex-col md:flex-row items-start md:items-center gap-6">
 <div className="flex-1">
 <p className="text-white font-bold text-base mb-1.5">
 Not sure if your issue is an emergency?
 </p>
 <p className="text-gray-400 text-sm leading-relaxed">
 If you can smell burning, see discoloration, hear buzzing from your panel, or
 if a breaker won&rsquo;t stay reset — call us now. These are active hazards, not
 things to schedule for next week.
 </p>
 </div>
 <a
 href={company.phoneHref}
 className="shrink-0 inline-flex items-center gap-2 bg-secondary hover:bg-secondary text-white font-semibold px-6 py-3.5 rounded-xl transition-colors duration-200 text-sm"
 >
 Call Now
 </a>
 </div>
 </div>
 </section>
 );
}

interface RiskCardProps {
 icon: React.ElementType;
 stat: string;
 statLabel: string;
 title: string;
 description: string;
 color: string;
}

function RiskCard({ icon: Icon, stat, statLabel, title, description, color }: RiskCardProps) {
 const styles = colorMap[color];

 return (
 <div className="group p-6 md:p-8 rounded-2xl bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05] transition-all duration-300">
 <div className="flex items-start gap-5 mb-5">
 <div className={`w-11 h-11 rounded-xl ${styles.bg} border ${styles.border} flex items-center justify-center shrink-0`}>
 <Icon className={`w-5 h-5 ${styles.icon}`} strokeWidth={1.75} />
 </div>
 <div>
 <span className={`font-bold text-2xl tracking-tight ${styles.stat}`}>{stat}</span>
 <span className="text-gray-500 text-sm ml-2">{statLabel}</span>
 </div>
 </div>
 <h3 className="text-white font-bold text-base mb-3 leading-snug">{title}</h3>
 <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
 </div>
 );
}
