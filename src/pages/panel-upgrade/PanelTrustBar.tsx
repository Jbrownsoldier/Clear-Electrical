import { ShieldCheck, BadgeCheck, Clock, FileCheck, CircuitBoard, MapPin } from 'lucide-react';

const items = [
 { icon: ShieldCheck, label: 'Master-Certified', microcopy: 'Blue Seal leadership' },
 { icon: BadgeCheck, label: 'Clean Workmanship', microcopy: 'No subcontractors' },
 { icon: Clock, label: '15+ Years Experience', microcopy: 'Serving since 2010' },
 { icon: FileCheck, label: 'Permits Coordinated', microcopy: 'Inspection-ready process' },
 { icon: CircuitBoard, label: 'Panel Capacity Planning', microcopy: 'Home and shop loads' },
 { icon: MapPin, label: 'Calgary Region', microcopy: 'City and acreage work' },
];

export function PanelTrustBar() {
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
