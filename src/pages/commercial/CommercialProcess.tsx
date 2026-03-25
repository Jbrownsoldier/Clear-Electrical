import { MapPin, FileText, CalendarCheck, Wrench, ClipboardCheck, FileCheck } from 'lucide-react';

const steps = [
 {
 number: '01',
 icon: MapPin,
 title: 'Site Assessment',
 description:
"We visit your space — no charge. We look at your existing electrical infrastructure, understand the project scope, identify any constraints (panel capacity, conduit routing, access), and note anything that affects the estimate.",
 detail: 'Usually 30–60 minutes on site',
 },
 {
 number: '02',
 icon: FileText,
 title: 'Detailed Quote',
 description:
"You receive a written, itemized quote within 24–48 hours of the site visit. Every line item is described clearly. Inclusions and exclusions are stated explicitly. If there are options or trade-offs, we explain them.",
 detail: 'Itemized & signed off before work starts',
 },
 {
 number: '03',
 icon: CalendarCheck,
 title: 'Scheduling & Permits',
 description:
"Once the quote is accepted, we coordinate the schedule around your operational needs — including after-hours or phased access if required. If permits or inspection coordination are needed, we map that out before mobilizing.",
 detail: 'Permits coordinated where required',
 },
 {
 number: '04',
 icon: Wrench,
 title: 'Execution',
 description:
"Work is carried out by our own licensed crew — not subcontracted. Daily progress updates keep your team informed. We protect finished surfaces, maintain access to your space where possible, and clean up every day.",
 detail: 'Licensed crew, not subcontractors',
 },
 {
 number: '05',
 icon: ClipboardCheck,
 title: 'Inspection & Commissioning',
 description:
"We coordinate the required inspection or commissioning step, address any follow-up items quickly, and make sure the completed work is operating the way it should before the project is closed out.",
 detail: 'Close-out support included',
 },
 {
 number: '06',
 icon: FileCheck,
 title: 'Handover & Documentation',
 description:
"Project close-out includes the relevant documentation, labelled circuits or panels where applicable, and a walkthrough with your team so you know exactly what was completed and how the system is set up.",
 detail: 'Complete documentation package',
 },
];

export function CommercialProcess() {
 return (
 <section className="bg-surface py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="text-center max-w-2xl mx-auto mb-16">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 How We Work
 </p>
 <h2 className="text-primary mb-4">
 A Process Built for Commercial Timelines
 </h2>
 <p className="text-gray-500 text-lg leading-relaxed">
 Commercial projects require more coordination than residential ones. Here is
 exactly what you can expect from the first call through final sign-off.
 </p>
 </div>

 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
 {steps.map((step) => (
 <ProcessCard key={step.number} {...step} />
 ))}
 </div>

 <div className="mt-12 p-6 md:p-8 bg-primary rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
 <div>
 <p className="text-white font-bold text-lg md:text-xl leading-snug mb-1">
 Ready to Get Started?
 </p>
 <p className="text-gray-400 text-sm md:text-base">
 Free site assessment for all commercial projects. No commitment required.
 </p>
 </div>
 <button className="shrink-0 inline-flex items-center gap-2 bg-secondary hover:bg-secondary text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 text-sm whitespace-nowrap">
 Book a Site Assessment
 </button>
 </div>
 </div>
 </section>
 );
}

interface ProcessCardProps {
 number: string;
 icon: React.ElementType;
 title: string;
 description: string;
 detail: string;
}

function ProcessCard({ number, icon: Icon, title, description, detail }: ProcessCardProps) {
 return (
 <div className="group p-6 rounded-2xl bg-surface-container-low hover:border-secondary/30 hover:shadow-ambient transition-all duration-300 flex flex-col">
 <div className="flex items-start justify-between gap-4 mb-5">
 <div className="w-10 h-10 rounded-xl bg-secondary/10 group-hover:bg-secondary flex items-center justify-center transition-colors duration-300 shrink-0">
 <Icon className="w-5 h-5 text-secondary group-hover:text-white transition-colors duration-300"strokeWidth={1.75} />
 </div>
 <span className="text-5xl font-black text-gray-100 leading-none select-none group-hover:text-secondary/20 transition-colors duration-300">
 {number}
 </span>
 </div>

 <h3 className="text-primary font-bold text-base mb-2 leading-snug">{title}</h3>
 <p className="text-gray-500 text-sm leading-relaxed flex-1">{description}</p>

 <div className="mt-4 pt-4">
 <p className="text-secondary text-xs font-semibold">{detail}</p>
 </div>
 </div>
 );
}
