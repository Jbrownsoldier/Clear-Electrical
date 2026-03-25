import { Moon, FileCheck, Gauge, ShieldCheck, Wrench, MapPin } from 'lucide-react';

const benefits = [
 {
 icon: Moon,
 title: 'Wake Up Fully Charged',
 description:
 'A dedicated home charger makes everyday charging easier and more reliable, so you can leave home with a full battery instead of relying on public charging stops.',
 },
 {
 icon: ShieldCheck,
 title: 'Panel Assessment Included',
 description:
 'Every install starts with a real load review so the charger fits your existing electrical system safely and future upgrades can be planned properly.',
 },
 {
 icon: FileCheck,
 title: 'Permits & Inspection Handled',
 description:
 'Clear Electrical Solutions presents permits and inspections as part of the job, which keeps the project organized and code-compliant from the start.',
 },
 {
 icon: Gauge,
 title: 'Code-Compliant Every Time',
 description:
 'The focus is on safe, code-compliant workmanship with no shortcuts, vague scope, or messy finish once the install is complete.',
 },
 {
 icon: Wrench,
 title: 'Basic to Advanced Setups',
 description:
 'Whether you want a straightforward charger install or a more advanced energy-management plan, the project can be sized around how you use the property.',
 },
 {
 icon: MapPin,
 title: 'Calgary, Garages & Acreages',
 description:
 'Service extends across Calgary and nearby communities, including detached garages, outbuildings, and acreage properties that need longer or more complex runs.',
 },
];

export function EVBenefits() {
 return (
 <section className="bg-surface py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="max-w-2xl mb-14">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 Why Choose Us
 </p>
 <h2 className="text-primary mb-4">
 Everything Included. No Surprises.
 </h2>
 <p className="text-gray-500 text-lg leading-relaxed">
 We handle the full installation process so you don't have to coordinate between
 site planning, permits, and the final charger setup on your own.
 </p>
 </div>

 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
 {benefits.map((benefit) => (
 <BenefitCard key={benefit.title} {...benefit} />
 ))}
 </div>
 </div>
 </section>
 );
}

interface BenefitCardProps {
 icon: React.ElementType;
 title: string;
 description: string;
}

function BenefitCard({ icon: Icon, title, description }: BenefitCardProps) {
 return (
 <div className="group p-7 rounded-2xl bg-surface-container-low hover:border-secondary/30 hover:bg-white hover:shadow-ambient transition-all duration-300">
 <div className="w-11 h-11 rounded-xl bg-secondary/10 flex items-center justify-center mb-5 group-hover:bg-secondary transition-colors duration-300">
 <Icon className="w-5 h-5 text-secondary group-hover:text-white transition-colors duration-300"strokeWidth={1.75} />
 </div>
 <h3 className="text-primary font-bold text-base mb-2 leading-snug">{title}</h3>
 <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
 </div>
 );
}
