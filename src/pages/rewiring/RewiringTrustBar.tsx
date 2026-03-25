import { ShieldCheck, BadgeCheck, Home, ClipboardList, Wrench, Star } from 'lucide-react';

const items = [
 { icon: ShieldCheck, label: 'Master-Certified', microcopy: 'Blue Seal leadership' },
 { icon: BadgeCheck, label: 'Fully Insured', microcopy: 'Professional, documented work' },
 { icon: Home, label: 'Older Homes Specialist', microcopy: 'Renovations and rewires' },
 { icon: ClipboardList, label: 'Permit Handling', microcopy: 'We coordinate permits and inspections' },
 { icon: Wrench, label: 'Code-Compliant Work', microcopy: 'Built for safe long-term use' },
 { icon: Star, label: '15+ Years Experience', microcopy: 'Calgary and nearby communities' },
];

export function RewiringTrustBar() {
 return (
 <section className="bg-surface">
 <div className="max-w-7xl mx-auto container-padding py-10 md:py-12">
 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
 {items.map((item, index) => (
 <div
 key={item.label}
 className={`
 flex flex-col items-center text-center gap-3
 ${index < items.length - 1 ? '' : ''}
 lg:px-4
 `}
 >
 <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
 <item.icon className="w-5 h-5 text-secondary"strokeWidth={1.75} />
 </div>
 <div>
 <p className="font-semibold text-gray-900 text-sm leading-snug">{item.label}</p>
 <p className="text-gray-500 text-xs mt-0.5 leading-snug">{item.microcopy}</p>
 </div>
 </div>
 ))}
 </div>
 </div>
 </section>
 );
}
