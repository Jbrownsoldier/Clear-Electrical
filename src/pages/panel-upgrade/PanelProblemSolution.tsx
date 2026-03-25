import { AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';

const problems = [
"Breakers that trip repeatedly under normal household loads",
"An aging 60-amp or 100-amp panel that can't keep up with today's demand",
"No capacity to add EV charging, a hot tub, HVAC equipment, or a home addition",
"Flickering lights, warm outlets, or a faint burning smell near the panel",
"A property upgrade plan that keeps running into electrical limits",
];

const solutions = [
"A new 200-amp panel with room for modern circuits and future expansion",
"Clean, labeled breaker slots that meet current code requirements",
"Full replacement of outdated or overloaded equipment with modern gear",
"Capacity for EV chargers, major appliances, and home additions",
"Permits and inspections coordinated as part of the project",
"A clearer path for future upgrades and safer day-to-day use",
];

export function PanelProblemSolution() {
 return (
 <section className="bg-surface-container-low py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="max-w-2xl mb-14">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 The Problem & The Fix
 </p>
 <h2 className="text-primary mb-4">
 Your Panel Is the Heart of Your Home&rsquo;s Electrical System
 </h2>
 <p className="text-gray-500 text-lg leading-relaxed">
 Most panels installed before 2000 were never designed for how we use electricity
 today. A single electric vehicle, sauna, heat pump, or kitchen renovation can push an
 older panel well beyond its safe operating limits.
 </p>
 </div>

 <div className="grid md:grid-cols-2 gap-6 md:gap-8">
 <ProblemCard />
 <SolutionCard />
 </div>

 <div className="mt-8 p-6 md:p-8 bg-amber-50 border border-amber-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-5">
 <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
 <AlertTriangle className="w-5 h-5 text-amber-600"strokeWidth={1.75} />
 </div>
 <div className="flex-1">
 <p className="font-semibold text-amber-900 mb-1">Older panel with no room to grow?</p>
 <p className="text-amber-800 text-sm leading-relaxed">
 If your panel is constantly at capacity, warm under load, or creating problems every time you add equipment, it is time for a proper assessment and a real upgrade plan.
 </p>
 </div>
 <button className="inline-flex items-center gap-2 text-amber-700 font-semibold text-sm shrink-0 hover:text-amber-900 transition-colors group">
 Get a Quote
 <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"/>
 </button>
 </div>
 </div>
 </section>
 );
}

function ProblemCard() {
 return (
 <div className="bg-surface rounded-2xl shadow-ambient p-8">
 <div className="flex items-center gap-3 mb-6">
 <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
 <AlertTriangle className="w-5 h-5 text-red-500"strokeWidth={1.75} />
 </div>
 <div>
 <p className="font-bold text-primary text-base leading-snug">The Problem</p>
 <p className="text-gray-500 text-xs">Signs your panel is failing you</p>
 </div>
 </div>
 <ul className="space-y-3.5">
 {problems.map((item) => (
 <li key={item} className="flex items-start gap-3 text-gray-600 text-sm leading-relaxed">
 <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0 mt-2"/>
 {item}
 </li>
 ))}
 </ul>
 </div>
 );
}

function SolutionCard() {
 return (
 <div className="bg-primary rounded-2xl shadow-ambient p-8">
 <div className="flex items-center gap-3 mb-6">
 <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
 <CheckCircle2 className="w-5 h-5 text-secondary"strokeWidth={1.75} />
 </div>
 <div>
 <p className="font-bold text-white text-base leading-snug">The Solution</p>
 <p className="text-gray-400 text-xs">What a panel upgrade delivers</p>
 </div>
 </div>
 <ul className="space-y-3.5">
 {solutions.map((item) => (
 <li key={item} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
 <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5"strokeWidth={2} />
 {item}
 </li>
 ))}
 </ul>
 </div>
 );
}
