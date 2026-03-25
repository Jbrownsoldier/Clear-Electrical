import { ShieldCheck, Clock, User, FileText, Wrench, MessageSquare, ArrowRight } from 'lucide-react';

const reasons = [
 {
 icon: ShieldCheck,
 title: 'Master-Certified and Accountable',
 description:
"Clear Electrical is built around experienced, code-compliant electrical work led by Brent Williams. The company messaging is consistent across the site: no subcontractor runaround, just clear accountability for the finished result.",
 },
 {
 icon: Clock,
 title: 'We Work Around Your Business',
 description:
"Electrical work inside an operating business is disruptive by nature. We schedule around your hours — nights, weekends, phased sections — so your team keeps working and your customers don't notice.",
 },
 {
 icon: User,
 title: 'One Point of Contact',
 description:
"On commercial projects, communication breakdown is a common failure point. Clear Electrical keeps communication direct from quote through completion so decisions, updates, and next steps stay easy to follow.",
 },
 {
 icon: FileText,
 title: 'Transparent, Detailed Quoting',
 description:
"The Clear Electrical site consistently emphasizes honest pricing and no surprises. Commercial quotes are meant to be clear about what is included, what the job requires, and how the work will be staged.",
 },
 {
 icon: Wrench,
 title: 'Clean, Professional Work',
 description:
"Commercial spaces are working environments and customer-facing locations. We work neatly, protect finished surfaces, and leave the job site in better condition than we found it. Always.",
 },
 {
 icon: MessageSquare,
 title: 'Communication You Can Rely On',
 description:
 'Fast replies, direct updates, and straightforward recommendations are part of the company positioning. When something changes on site, the expectation is clear communication rather than guesswork.',
 },
];

export function CommercialWhyChoose() {
 return (
 <section className="bg-surface-container-low py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-20 items-start">
 <div className="lg:sticky lg:top-28">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 Why Clear Electrical
 </p>
 <h2 className="text-primary mb-5">
 What Separates Professional Commercial Electrical Work
 </h2>
 <p className="text-gray-500 text-base leading-relaxed mb-8">
 Commercial clients have different requirements than residential ones. Timelines
 are tighter, the cost of delays is real, and communication failures become
 project failures. Here&rsquo;s how we work.
 </p>

 <div className="bg-primary rounded-2xl p-7">
 <p className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-5">
 Every Commercial Project Includes
 </p>
 <ul className="space-y-3.5">
 {[
 'Direct communication from quote to close-out',
 'Permit and inspection coordination when required',
 'Detailed quote with clear scope',
 'No subcontractor runaround',
 'Site left clean and protected daily',
 'Code-compliant completion and documentation',
 'Commercial work planned around operations',
 ].map((item) => (
 <li key={item} className="flex items-center gap-3 text-gray-300 text-sm">
 <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0"/>
 {item}
 </li>
 ))}
 </ul>

 <div className="mt-7 pt-6">
 <button className="w-full inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 group text-sm">
 Request a Commercial Quote
 <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"/>
 </button>
 </div>
 </div>
 </div>

 <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
 {reasons.map((reason) => (
 <ReasonCard key={reason.title} {...reason} />
 ))}
 </div>
 </div>
 </div>
 </section>
 );
}

interface ReasonCardProps {
 icon: React.ElementType;
 title: string;
 description: string;
}

function ReasonCard({ icon: Icon, title, description }: ReasonCardProps) {
 return (
 <div className="group p-6 rounded-2xl bg-surface hover:border-secondary/30 hover:shadow-ambient transition-all duration-300">
 <div className="w-10 h-10 rounded-xl bg-secondary/10 group-hover:bg-secondary flex items-center justify-center transition-colors duration-300 mb-4">
 <Icon className="w-5 h-5 text-secondary group-hover:text-white transition-colors duration-300"strokeWidth={1.75} />
 </div>
 <h3 className="text-primary font-bold text-base mb-2 leading-snug">{title}</h3>
 <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
 </div>
 );
}
