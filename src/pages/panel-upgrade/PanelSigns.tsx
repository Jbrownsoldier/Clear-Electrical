import { Zap, ThermometerSun, RefreshCw, PlugZap, Calendar, ShieldOff, Home, FileWarning } from 'lucide-react';

const signs = [
 {
 icon: RefreshCw,
 urgency: 'High',
 title: 'Breakers Trip Repeatedly',
 description:
"If you're resetting the same breaker more than once a month, it's a load problem — not a coincidence. Frequent tripping means your panel can't safely handle the demand being placed on it.",
 },
 {
 icon: Zap,
 urgency: 'High',
 title: 'Flickering or Dimming Lights',
 description:
 'Lights that dim when large appliances start up signal a panel struggling to distribute load evenly. Left unchecked, voltage fluctuations can damage electronics and appliances throughout your home.',
 },
 {
 icon: ThermometerSun,
 urgency: 'High',
 title: 'Warm Panel or Burning Smell',
 description:
"A panel that feels warm to the touch or carries any smell of burning plastic is a fire risk. Don't ignore it. This is one of the clearest signs that something has already failed internally.",
 },
 {
 icon: PlugZap,
 urgency: 'Medium',
 title: 'Adding EV Charging or Major Loads',
 description:
 'A Level 2 EV charger alone draws 30–50 amps of continuous load. Heat pumps, hot tubs, and kitchen renovations all require dedicated circuits your existing panel may not have room for.',
 },
 {
 icon: Calendar,
 urgency: 'Medium',
 title: 'Panel Is 25+ Years Old',
 description:
"Most electrical panels have a service life of 25 to 40 years. If yours predates 2000, it was never designed for today's electrical demands and may be approaching the end of its reliable service life.",
 },
 {
 icon: ShieldOff,
 urgency: 'High',
 title: 'Outdated or Undersized Equipment',
 description:
"If your panel is older, packed tight, or built for a much lighter electrical lifestyle, replacement can be the safest path before a larger failure happens.",
 },
 {
 icon: Home,
 urgency: 'Medium',
 title: 'Selling or Renovating Your Home',
 description:
"Home inspectors flag outdated panels on every report. A pre-listing panel upgrade removes a common buyer objection, eliminates negotiation leverage, and keeps your deal from falling through.",
 },
 {
 icon: FileWarning,
 urgency: 'Medium',
 title: 'Planning New Electrical Loads',
 description:
"When you are adding EV charging, hot tubs, HVAC equipment, shop tools, or a home addition, a panel upgrade often becomes part of the safest overall plan.",
 },
];

const urgencyStyle: Record<string, string> = {
 High: 'bg-red-50 text-red-600 border-red-100',
 Medium: 'bg-amber-50 text-amber-600 border-amber-100',
};

export function PanelSigns() {
 return (
 <section className="bg-primary py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="max-w-2xl mb-14">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 Warning Signs
 </p>
 <h2 className="text-white mb-4">
 8 Signs Your Panel Needs Upgrading
 </h2>
 <p className="text-gray-400 text-lg leading-relaxed">
 Most homeowners only discover a failing panel after something goes wrong.
 These are the warning signs to watch for before you reach that point.
 </p>
 </div>

 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
 {signs.map((sign) => (
 <SignCard key={sign.title} {...sign} />
 ))}
 </div>
 </div>
 </section>
 );
}

interface SignCardProps {
 icon: React.ElementType;
 urgency: string;
 title: string;
 description: string;
}

function SignCard({ icon: Icon, urgency, title, description }: SignCardProps) {
 return (
 <div className="group p-6 rounded-2xl bg-white/[0.02] hover:border-secondary/30 hover:bg-white/[0.05] transition-all duration-300">
 <div className="flex items-start justify-between gap-3 mb-4">
 <div className="w-10 h-10 rounded-xl bg-secondary/10 group-hover:bg-secondary flex items-center justify-center transition-colors duration-300 shrink-0">
 <Icon className="w-5 h-5 text-secondary group-hover:text-white transition-colors duration-300"strokeWidth={1.75} />
 </div>
 <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${urgencyStyle[urgency]}`}>
 {urgency}
 </span>
 </div>
 <h3 className="text-white font-bold text-sm mb-2 leading-snug">{title}</h3>
 <p className="text-gray-500 text-xs leading-relaxed">{description}</p>
 </div>
 );
}
