import { AlertTriangle, ShieldOff, Zap, FileWarning, Flame, XCircle, Clock, Home } from 'lucide-react';

type Urgency = 'Replace Now' | 'Upgrade Required' | 'Inspect & Assess';

interface Trigger {
 icon: React.ElementType;
 urgency: Urgency;
 title: string;
 description: string;
 detail: string;
}

const triggers: Trigger[] = [
 {
 icon: Flame,
 urgency: 'Replace Now',
 title: 'Knob-and-Tube Wiring',
 description:
 'The standard wiring method used until the 1950s, knob-and-tube has no ground conductor, no protection against moisture, and relies on air circulation for cooling — a design assumption incompatible with modern insulation.',
 detail: 'Most insurers refuse to cover homes with active knob-and-tube',
 },
 {
 icon: AlertTriangle,
 urgency: 'Replace Now',
 title: 'Aluminum Branch Circuit Wiring',
 description:
"Aluminum wiring installed in the 1960s–70s expands and contracts more than copper, causing connections to loosen over time. Loose connections create arcing — the same mechanism behind the majority of electrical fires.",
 detail: 'Requires anti-oxidant treatment or full replacement with CO/ALR devices',
 },
 {
 icon: ShieldOff,
 urgency: 'Upgrade Required',
 title: 'Ungrounded Outlets Throughout',
 description:
 'Two-prong outlets indicate an ungrounded system. Without a ground path, surge protection devices are ineffective, sensitive electronics are unprotected, and GFCI protection in wet areas cannot function as designed.',
 detail: 'Affects insurance underwriting and home sale negotiations',
 },
 {
 icon: Zap,
 urgency: 'Upgrade Required',
 title: 'Fuse Box or 60A Service',
 description:
"A fuse box or a panel with less than 100A service capacity was designed for a fraction of the electrical load modern homes require. These systems are frequently a condition for insurer cancellation and home sale financing.",
 detail: 'Often flagged during home inspections and mortgage approvals',
 },
 {
 icon: FileWarning,
 urgency: 'Upgrade Required',
 title: 'Insurance Non-Renewal or Rate Spike',
 description:
"If your insurer has flagged your wiring or refused to renew your policy, it's because the risk profile of your electrical system exceeds what they will accept. A full rewire resolves the condition and often reduces your premium.",
 detail: 'We provide documentation for insurance submission',
 },
 {
 icon: Clock,
 urgency: 'Inspect & Assess',
 title: 'Home Built Before 1980',
 description:
 'Homes built before 1980 commonly have wiring that has reached or exceeded its rated service life. Even if the current condition appears functional, aged insulation, backstab connections, and deteriorated grounding create latent risks.',
 detail: 'Proactive assessment before renovation adds protect the investment',
 },
 {
 icon: XCircle,
 urgency: 'Inspect & Assess',
 title: 'Cloth-Wrapped or Rubber-Insulated Wiring',
 description:
 'Wiring insulated with cloth or early rubber compounds becomes brittle and cracks over time, exposing conductors inside walls. This is a fire risk that visual inspection cannot fully reveal — it requires a systematic assessment.',
 detail: 'Often found in homes built 1930s–1960s',
 },
 {
 icon: Home,
 urgency: 'Inspect & Assess',
 title: 'Pre-Renovation Assessment',
 description:
 'Before starting a major renovation, understanding the actual state of your existing electrical is essential. Hidden wiring issues discovered mid-renovation dramatically increase cost and timeline.',
 detail: 'We assess before you commit to a renovation scope',
 },
];

const urgencyStyle: Record<Urgency, string> = {
 'Replace Now': 'bg-red-50 text-red-600 border-red-100',
 'Upgrade Required': 'bg-amber-50 text-amber-600 border-amber-100',
 'Inspect & Assess': 'bg-blue-50 text-blue-600 border-blue-100',
};

export function RewiringWhenNeeded() {
 return (
 <section className="bg-surface-container-low py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="max-w-2xl mb-6">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 When Rewiring Is Needed
 </p>
 <h2 className="text-primary mb-4">
 Signs Your Wiring Has Reached Its Limit
 </h2>
 <p className="text-gray-500 text-lg leading-relaxed">
 Older wiring systems weren&rsquo;t designed for modern electrical loads — and in
 many cases they&rsquo;re no longer insurable. Here&rsquo;s what warrants
 attention before it becomes an emergency.
 </p>
 </div>

 <div className="flex flex-wrap gap-3 mb-10">
 {(['Replace Now', 'Upgrade Required', 'Inspect & Assess'] as Urgency[]).map((u) => (
 <span key={u} className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${urgencyStyle[u]}`}>
 {u}
 </span>
 ))}
 <span className="text-xs text-gray-400 self-center ml-1">— priority level indicators</span>
 </div>

 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
 {triggers.map((trigger) => (
 <TriggerCard key={trigger.title} {...trigger} />
 ))}
 </div>
 </div>
 </section>
 );
}

function TriggerCard({ icon: Icon, urgency, title, description, detail }: Trigger) {
 return (
 <div className="group p-6 rounded-2xl bg-surface hover:border-secondary/30 hover:shadow-ambient transition-all duration-300 flex flex-col">
 <div className="flex items-start justify-between gap-3 mb-4">
 <div className="w-10 h-10 rounded-xl bg-secondary/10 group-hover:bg-secondary flex items-center justify-center transition-colors duration-300 shrink-0">
 <Icon className="w-5 h-5 text-secondary group-hover:text-white transition-colors duration-300"strokeWidth={1.75} />
 </div>
 <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border shrink-0 ${urgencyStyle[urgency]}`}>
 {urgency}
 </span>
 </div>

 <h3 className="text-primary font-bold text-base mb-2 leading-snug">{title}</h3>
 <p className="text-gray-500 text-sm leading-relaxed flex-1">{description}</p>

 <div className="mt-4 pt-4">
 <p className="text-gray-400 text-xs leading-snug italic">{detail}</p>
 </div>
 </div>
 );
}
