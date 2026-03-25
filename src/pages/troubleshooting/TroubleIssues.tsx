import { RefreshCw, PlugZap, Zap, Flame, Sparkles, ShieldOff, TrendingUp, Power, SunDim, Lightbulb, Volume2, Wrench } from 'lucide-react';

type Severity = 'Emergency' | 'Urgent' | 'Standard';

interface Issue {
 icon: React.ElementType;
 severity: Severity;
 title: string;
 description: string;
 possibleCauses: string[];
}

const issues: Issue[] = [
 {
 icon: Flame,
 severity: 'Emergency',
 title: 'Burning Smell or Sparking',
 description: 'Burning plastic, smoke, or visible sparks from an outlet or panel are immediate fire risk indicators.',
 possibleCauses: ['Arcing connection', 'Overloaded circuit', 'Faulty device or wiring'],
 },
 {
 icon: RefreshCw,
 severity: 'Urgent',
 title: 'Breaker Trips Repeatedly',
 description:"A breaker that keeps tripping isn't just inconvenient — it's your panel telling you there's a problem that needs resolving.",
 possibleCauses: ['Circuit overload', 'Short circuit', 'Ground fault', 'Failing breaker'],
 },
 {
 icon: Power,
 severity: 'Urgent',
 title: 'No Power to Outlet or Room',
 description: 'A dead outlet or an entire section of your home with no power can have several causes ranging from simple to serious.',
 possibleCauses: ['Tripped GFCI', 'Tripped breaker', 'Loose connection', 'Wiring fault'],
 },
 {
 icon: ShieldOff,
 severity: 'Urgent',
 title: 'GFCI Won\'t Reset',
 description: 'If a GFCI outlet trips and refuses to reset, the fault it detected may still be present — and restoring power without addressing it is unsafe.',
 possibleCauses: ['Active ground fault', 'Moisture intrusion', 'Faulty GFCI', 'Wiring issue downstream'],
 },
 {
 icon: Zap,
 severity: 'Standard',
 title: 'Flickering or Dimming Lights',
 description: 'Lights that flicker or dim when appliances run point to load distribution issues or loose connections in the circuit.',
 possibleCauses: ['Overloaded circuit', 'Loose neutral', 'Faulty fixture', 'Undersized wiring'],
 },
 {
 icon: SunDim,
 severity: 'Standard',
 title: 'Lights Dim Under Load',
 description: 'Lights that visibly dim the moment a refrigerator compressor or air conditioner starts indicate an inadequate circuit or low voltage condition.',
 possibleCauses: ['Shared circuit overload', 'Voltage drop', 'Aging panel connection'],
 },
 {
 icon: Sparkles,
 severity: 'Urgent',
 title: 'Outlets Warm or Discolored',
 description: 'Warm, discolored, or scorched outlets are signs of a connection that has already been overheating — not a future risk, an active one.',
 possibleCauses: ['Loose backstab connection', 'Overloaded circuit', 'Deteriorated wiring insulation'],
 },
 {
 icon: PlugZap,
 severity: 'Standard',
 title: 'Outlets Not Working',
 description: 'A dead outlet that has no obvious cause — no tripped breaker, no tripped GFCI — often points to a loose wiring connection that needs physical inspection.',
 possibleCauses: ['Backstab connection failure', 'Loose terminal screw', 'Broken outlet'],
 },
 {
 icon: TrendingUp,
 severity: 'Standard',
 title: 'Unexplained High Electrical Bill',
 description: 'A sudden spike in your electricity bill without a change in usage habits can indicate a wiring fault, a failing appliance, or a meter issue.',
 possibleCauses: ['Continuous arc fault', 'Failed appliance drawing load', 'Meter issue'],
 },
 {
 icon: Lightbulb,
 severity: 'Standard',
 title: 'Outdoor or Exterior Lights Not Working',
 description: 'Outdoor fixtures that stop working — especially after rain or seasonal temperature swings — often have moisture, GFCI, or wiring issues.',
 possibleCauses: ['GFCI trip', 'Moisture damage', 'Corroded connections'],
 },
 {
 icon: Volume2,
 severity: 'Urgent',
 title: 'Buzzing or Humming from Panel',
 description: 'An electrical panel should be silent. Any audible hum, buzz, or crackle from the panel is a sign of a loose connection, overloaded circuit, or failing breaker.',
 possibleCauses: ['Loose breaker', 'Overloaded circuit', 'Arcing connection'],
 },
 {
 icon: Wrench,
 severity: 'Standard',
 title: 'Aluminum Wiring Concerns',
 description:"Homes built between the mid-1960s and early 1980s may have aluminum branch circuit wiring that requires specialized attention to maintain safely.",
 possibleCauses: ['Connection oxidation', 'Incompatible devices', 'Code compliance issues'],
 },
];

const severityStyle: Record<Severity, string> = {
 Emergency: 'bg-red-50 text-red-600 border-red-100',
 Urgent: 'bg-amber-50 text-amber-600 border-amber-100',
 Standard: 'bg-blue-50 text-blue-600 border-blue-100',
};

export function TroubleIssues() {
 return (
 <section className="bg-surface-container-low py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="max-w-2xl mb-6">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 Common Issues
 </p>
 <h2 className="text-primary mb-4">
 Problems We Diagnose &amp; Fix
 </h2>
 <p className="text-gray-500 text-lg leading-relaxed">
 From flickering lights to sparking outlets, we handle the full range of residential
 and commercial electrical faults — with a structured diagnostic approach that
 finds the actual cause, not just the symptom.
 </p>
 </div>

 <div className="flex flex-wrap gap-3 mb-10">
 {(['Emergency', 'Urgent', 'Standard'] as Severity[]).map((s) => (
 <span key={s} className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${severityStyle[s]}`}>
 {s}
 </span>
 ))}
 <span className="text-xs text-gray-400 self-center ml-1">— priority level indicators</span>
 </div>

 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
 {issues.map((issue) => (
 <IssueCard key={issue.title} {...issue} />
 ))}
 </div>
 </div>
 </section>
 );
}

function IssueCard({ icon: Icon, severity, title, description, possibleCauses }: Issue) {
 return (
 <div className="group p-6 rounded-2xl bg-surface hover:border-secondary/30 hover:shadow-ambient transition-all duration-300">
 <div className="flex items-start justify-between gap-3 mb-4">
 <div className="w-10 h-10 rounded-xl bg-secondary/10 group-hover:bg-secondary flex items-center justify-center transition-colors duration-300 shrink-0">
 <Icon className="w-5 h-5 text-secondary group-hover:text-white transition-colors duration-300"strokeWidth={1.75} />
 </div>
 <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border shrink-0 ${severityStyle[severity]}`}>
 {severity}
 </span>
 </div>

 <h3 className="text-primary font-bold text-base mb-2 leading-snug">{title}</h3>
 <p className="text-gray-500 text-sm leading-relaxed mb-4">{description}</p>

 <div>
 <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">
 Possible Causes
 </p>
 <div className="flex flex-wrap gap-1.5">
 {possibleCauses.map((cause) => (
 <span
 key={cause}
 className="text-xs text-gray-600 bg-surface-container-low px-2.5 py-1 rounded-lg"
 >
 {cause}
 </span>
 ))}
 </div>
 </div>
 </div>
 );
}
