import {
 Building2,
 ShoppingBag,
 Sun,
 Zap,
 AlertTriangle,
 Network,
 Car,
 Power,
 Lamp,
 UtensilsCrossed,
 Thermometer,
 ClipboardList,
} from 'lucide-react';

interface Service {
 icon: React.ElementType;
 title: string;
 description: string;
 tags: string[];
}

const services: Service[] = [
 {
 icon: Building2,
 title: 'Commercial Electrical Wiring',
 description:
"From tenant improvements to retrofit work, Clear Electrical handles new circuits, distribution updates, rough-ins, and clean commercial wiring installs built for reliable day-to-day operation.",
 tags: ['Tenant improvements', 'Retrofits', 'Code-compliant installs'],
 },
 {
 icon: ShoppingBag,
 title: 'Retail & Restaurant Electrical',
 description:
 'Retail spaces and restaurants need coordinated power, lighting, signage, and equipment circuits that fit opening schedules and ongoing service demands.',
 tags: ['POS circuits', 'Signage', 'Commercial kitchens'],
 },
 {
 icon: Zap,
 title: 'Service Upgrades & Distribution',
 description:
 'When a building needs more capacity, we handle panel upgrades, sub-panels, distribution changes, and service-related electrical work that supports current and future loads.',
 tags: ['Panel upgrades', 'Sub-panels', 'Load planning'],
 },
 {
 icon: AlertTriangle,
 title: 'Equipment Troubleshooting',
 description:
 'Power issues, nuisance trips, intermittent equipment faults, and shutdown problems need methodical troubleshooting. We diagnose the actual cause and recommend the cleanest fix.',
 tags: ['Fault finding', 'Power issues', 'Equipment support'],
 },
 {
 icon: Sun,
 title: 'Commercial Lighting Installation',
 description:
 'Interior lighting, exterior lighting, and lighting control upgrades that improve visibility, presentation, efficiency, and long-term reliability for commercial spaces.',
 tags: ['LED upgrades', 'Controls', 'Interior and exterior'],
 },
 {
 icon: Network,
 title: 'Commercial Electrical Maintenance',
 description:
 'Regular maintenance helps catch loose connections, overloaded circuits, worn devices, and aging equipment before they turn into costly downtime or emergency calls.',
 tags: ['Preventive service', 'Repairs', 'Ongoing support'],
 },
 {
 icon: Car,
 title: 'Exhaust Fan Installation',
 description:
 'Commercial and industrial exhaust systems need dependable power, proper disconnects, and clean control wiring. We install and service exhaust fan electrical scope for working spaces.',
 tags: ['Fan power', 'Disconnects', 'Control wiring'],
 },
 {
 icon: Power,
 title: 'Transformer & Backup Power',
 description:
 'Backup power and transformer work for facilities that need dependable continuity, cleaner distribution, or a better plan for critical loads.',
 tags: ['Backup power', 'Transformers', 'Critical loads'],
 },
 {
 icon: Lamp,
 title: 'Outdoor & Site Lighting',
 description:
 'Parking lot, exterior, security, and site lighting installations that improve safety, visibility, and nighttime usability across your property.',
 tags: ['Parking lots', 'Security lighting', 'Site lighting'],
 },
 {
 icon: UtensilsCrossed,
 title: 'Office & Tenant Improvements',
 description:
 'Office refreshes and tenant improvements often need new receptacles, workstation power, lighting changes, and updated panel layouts that match the new floor plan.',
 tags: ['Office circuits', 'Renovations', 'Layout changes'],
 },
 {
 icon: Thermometer,
 title: 'Warehouse & Shop Power',
 description:
 'Warehouses, bays, and shop spaces often need dedicated circuits, heavier equipment feeds, lighting upgrades, and cleaner power distribution for daily operations.',
 tags: ['Shop power', 'Dedicated feeds', 'Operational upgrades'],
 },
 {
 icon: ClipboardList,
 title: 'Inspection-Ready Repairs',
 description:
 'When a property has flagged deficiencies or needs corrective electrical work, we assess the issues, complete the repairs, and help move the site toward inspection-ready close-out.',
 tags: ['Deficiency repairs', 'Corrective work', 'Documented scope'],
 },
];

export function CommercialServices() {
 return (
 <section className="bg-primary py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="max-w-2xl mb-14">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 Commercial Services
 </p>
 <h2 className="text-white mb-4">
 The Full Range of Commercial Electrical Work
 </h2>
 <p className="text-gray-400 text-lg leading-relaxed">
 From single-trade fit-outs to full service entrance upgrades, we work across
 offices, retail spaces, shops, warehouses, and light industrial properties across
 Calgary with clear scopes, clean workmanship, and dependable follow-through.
 </p>
 </div>

 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
 {services.map((service) => (
 <ServiceCard key={service.title} {...service} />
 ))}
 </div>
 </div>
 </section>
 );
}

function ServiceCard({ icon: Icon, title, description, tags }: Service) {
 return (
 <div className="group p-6 rounded-2xl bg-white/[0.02] hover:border-secondary/40 hover:bg-white/[0.05] transition-all duration-300 flex flex-col">
 <div className="w-10 h-10 rounded-xl bg-secondary/10 group-hover:bg-secondary flex items-center justify-center transition-colors duration-300 mb-4">
 <Icon className="w-5 h-5 text-secondary group-hover:text-white transition-colors duration-300"strokeWidth={1.75} />
 </div>

 <h3 className="text-white font-bold text-base mb-2 leading-snug">{title}</h3>
 <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-5">{description}</p>

 <div className="flex flex-wrap gap-2">
 {tags.map((tag) => (
 <span key={tag} className="px-2.5 py-1 bg-white/[0.05] text-gray-400 text-xs rounded-lg">
 {tag}
 </span>
 ))}
 </div>
 </div>
 );
}
