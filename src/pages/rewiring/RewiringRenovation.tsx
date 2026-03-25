import { UtensilsCrossed, Bath, Layers, Building2, Car, Drill, Monitor, Palmtree } from 'lucide-react';

interface RenovationService {
 icon: React.ElementType;
 title: string;
 description: string;
 includes: string[];
}

const services: RenovationService[] = [
 {
 icon: UtensilsCrossed,
 title: 'Kitchen Renovations',
 description:
"Kitchens are the most electrically demanding rooms in any home. A renovation is the right time to get the circuits right — dedicated appliance circuits, under-cabinet lighting, and properly located GFCI protection.",
 includes: [
 'Dedicated appliance circuits',
 'Counter outlet spacing to code',
 'GFCI protection',
 'Under-cabinet lighting rough-in',
 'Range hood & exhaust wiring',
 ],
 },
 {
 icon: Bath,
 title: 'Bathroom Renovations',
 description:
 'Bathrooms need careful planning for GFCI protection, lighting placement, heated floors, and exhaust fans. We wire the room so the finished space is both practical and fully code-compliant.',
 includes: [
 'GFCI outlet installation',
 'Exhaust fan wiring & controls',
 'Heated floor wiring',
 'Vanity lighting circuits',
 'Dedicated circuit for steam shower',
 ],
 },
 {
 icon: Layers,
 title: 'Basement Finishing',
 description:
 'Finishing a basement is the right time to add circuits, lighting, smoke detection, and future-ready wiring before the walls are closed. We handle the rough-in cleanly and coordinate the scope with the rest of the project.',
 includes: [
 'Panel sub-feed if required',
 'Lighting & outlet rough-in',
 'Smoke & CO detector wiring',
 'In-floor heating wiring',
 'Home theatre or bar circuits',
 ],
 },
 {
 icon: Building2,
 title: 'Home Additions',
 description:
 'Adding square footage means adding new load. We assess the existing panel, plan the new circuits, and wire additions so they integrate cleanly with the rest of the home and leave room for future upgrades.',
 includes: [
 'Panel capacity assessment',
 'New circuit runs from panel',
 'Full room rough-in',
 'Exterior weatherproof outlets',
 'Permit and inspection coordination',
 ],
 },
 {
 icon: Car,
 title: 'Garage & Outbuilding Wiring',
 description:
 'Detached garages, shops, and outbuildings often need more than a basic light and receptacle. We plan lighting, sub-panels, 240V power, and EV-ready capacity around how you actually use the space.',
 includes: [
 '240V outlets for tools',
 'EV charger circuit',
 'Subpanel installation',
 'Overhead & task lighting',
 'Weatherproof outdoor outlets',
 ],
 },
 {
 icon: Palmtree,
 title: 'Acreage & Underground Power',
 description:
 'Acreage properties and long-run outdoor feeds need the right trenching plan, conductor sizing, and weatherproof equipment. We design underground power runs for reliability now and expansion later.',
 includes: [
 'Underground feed planning',
 'Outbuilding or barn power',
 'Long-run voltage drop review',
 'Weather-rated disconnects',
 'Future expansion capacity',
 ],
 },
 {
 icon: Monitor,
 title: 'New Home & Smart Planning',
 description:
 'New builds and major remodels are the best time to plan panel space, neutral conductors, dedicated appliance circuits, and smart-home readiness. We wire for present needs without boxing you in later.',
 includes: [
 'Dedicated appliance circuits',
 'Panel space planning',
 'Structured wiring options',
 'Switch box neutral planning',
 'Future-ready circuit layout',
 ],
 },
 {
 icon: Drill,
 title: 'Full House Rewiring',
 description:
 'When a home needs a full electrical reset, we coordinate the panel review, branch circuit replacement, device updates, and inspection path from start to finish.',
 includes: [
 'Panel upgrade to 200A',
 'All branch circuits replaced',
 'New outlets, switches, fixtures',
 'Smoke & CO detector system',
 'Permit and final inspection',
 ],
 },
];

export function RewiringRenovation() {
 return (
 <section className="bg-primary py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="max-w-2xl mb-14">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 Renovation Electrical
 </p>
 <h2 className="text-white mb-4">
 Every Renovation Is an Opportunity to Get the Electrical Right
 </h2>
 <p className="text-gray-400 text-lg leading-relaxed">
 When walls are open and trades are on site, the cost of upgrading your electrical
 is a fraction of what it takes later. We handle the full electrical scope of any
 renovation or wiring upgrade with a clean scope, clear communication, and proper
 project coordination.
 </p>
 </div>

 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
 {services.map((service) => (
 <RenovationCard key={service.title} {...service} />
 ))}
 </div>
 </div>
 </section>
 );
}

function RenovationCard({ icon: Icon, title, description, includes }: RenovationService) {
 return (
 <div className="group p-6 rounded-2xl bg-white/[0.02] hover:border-secondary/40 hover:bg-white/[0.05] transition-all duration-300 flex flex-col">
 <div className="w-10 h-10 rounded-xl bg-secondary/10 group-hover:bg-secondary flex items-center justify-center transition-colors duration-300 mb-4">
 <Icon className="w-5 h-5 text-secondary group-hover:text-white transition-colors duration-300"strokeWidth={1.75} />
 </div>

 <h3 className="text-white font-bold text-base mb-2 leading-snug">{title}</h3>
 <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-5">{description}</p>

 <div>
 <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3">
 Includes
 </p>
 <ul className="space-y-1.5">
 {includes.map((item) => (
 <li key={item} className="flex items-start gap-2 text-gray-400 text-xs">
 <span className="w-1 h-1 rounded-full bg-secondary mt-1.5 shrink-0"/>
 {item}
 </li>
 ))}
 </ul>
 </div>
 </div>
 );
}
