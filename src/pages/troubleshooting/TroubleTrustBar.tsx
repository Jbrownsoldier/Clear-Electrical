import { Clock, ShieldCheck, BadgeCheck, Search, Building2, DollarSign } from 'lucide-react';

const items = [
 { icon: Clock, label: 'Same-Day Response', microcopy: 'Most calls booked today' },
 { icon: ShieldCheck, label: 'Master-Certified', microcopy: 'Blue Seal leadership' },
 { icon: BadgeCheck, label: 'Clean Workmanship', microcopy: 'No subcontractors' },
 { icon: Search, label: 'Root-Cause Diagnosis', microcopy: 'No guesswork, no repeat calls' },
 { icon: Building2, label: 'Residential & Commercial', microcopy: 'All property types' },
 { icon: DollarSign, label: 'Upfront Pricing', microcopy: 'Quote before we start' },
];

export function TroubleTrustBar() {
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
