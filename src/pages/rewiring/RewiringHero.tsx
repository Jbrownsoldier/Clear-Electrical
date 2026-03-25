import { Phone, ShieldCheck, ClipboardList, Home, CheckCircle2, Award } from 'lucide-react';
import { Button } from '../../components/Button';
import { company } from '../../config/company';

const trustItems = [
 { icon: ShieldCheck, label: 'Master-Certified' },
 { icon: ClipboardList, label: 'Permits Handled' },
 { icon: Home, label: 'Older Homes & Renovations' },
 { icon: Award, label: '15+ Years Experience' },
];

export function RewiringHero() {
 return (
 <section className="relative min-h-screen bg-primary overflow-hidden">
 <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-container opacity-50"/>

 <div className="relative z-10 max-w-7xl mx-auto container-padding pt-24 md:pt-32 lg:pt-40 pb-16 md:pb-20">
 <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
 <div className="order-2 lg:order-1">
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm md:text-base mb-4">
 House Wiring &amp; Rewiring · Calgary
 </p>

 <h1 className="text-white mb-6">
 Rewiring and Renovation Wiring Planned the Right Way
 </h1>

 <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
 Older wiring, aluminum branch circuits, renovation rough-ins, garage feeds, and
 new home layouts all need a safe long-term plan. Clear Electrical wires homes
 for today&rsquo;s loads while keeping the work clean, code-compliant, and ready
 for future upgrades.
 </p>

 <div className="flex flex-col sm:flex-row gap-4 mb-10">
 <Button size="lg">Get a Free Quote</Button>
 <Button variant="outline"size="lg"icon={<Phone className="w-5 h-5"/>}>
 Call Now
 </Button>
 </div>

 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
 {trustItems.map((item) => (
 <div key={item.label} className="flex items-center gap-2">
 <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
 <item.icon className="w-4 h-4 text-secondary"/>
 </div>
 <span className="text-gray-300 text-sm font-medium">{item.label}</span>
 </div>
 ))}
 </div>
 </div>

 <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
 <RewiringHeroVisual />
 </div>
 </div>
 </div>
 </section>
 );
}

function RewiringHeroVisual() {
 const services = [
 { label: 'Whole-home rewiring', tag: 'Older homes' },
 { label: 'Aluminum wiring solutions', tag: 'Repair or replace' },
 { label: 'Renovation rough-ins', tag: 'Kitchen to full-home' },
 { label: 'Garage & outbuilding wiring', tag: 'Underground feeds' },
 ];

 return (
 <div className="relative w-full max-w-md lg:max-w-lg">
 <div className="absolute -top-4 -right-4 w-72 h-72 bg-secondary/5 rounded-3xl"/>
 <div className="absolute -bottom-4 -left-4 w-48 h-48 bg-secondary/10 rounded-2xl"/>

 <div className="relative bg-surface rounded-2xl shadow-ambient overflow-hidden">
 <div className="bg-primary p-6">
 <div className="flex items-center justify-between mb-4">
 <div className="flex items-center gap-3">
 <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
 <Home className="w-6 h-6 text-white"/>
 </div>
 <div>
 <p className="text-white font-semibold">Rewiring &amp; Renovations</p>
 <p className="text-gray-400 text-sm">{company.shortName}</p>
 </div>
 </div>
 <span className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500/15 rounded-full">
 <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/>
 <span className="text-green-400 text-xs font-semibold">Free Quotes</span>
 </span>
 </div>
 <div className="flex gap-2 flex-wrap">
 <span className="px-3 py-1 bg-secondary/20 text-secondary text-xs font-medium rounded-full">
 Residential
 </span>
 <span className="px-3 py-1 bg-secondary/20 text-secondary text-xs font-medium rounded-full">
 Renovations
 </span>
 <span className="px-3 py-1 bg-secondary/20 text-secondary text-xs font-medium rounded-full">
 Permit Ready
 </span>
 </div>
 </div>

 <div className="p-6 space-y-3">
 <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-3">
 What We Handle
 </p>
 {services.map((item) => (
 <div
 key={item.label}
 className="flex items-center justify-between gap-4 p-3 bg-surface-container-low rounded-xl"
 >
 <div className="flex items-center gap-3">
 <CheckCircle2 className="w-4 h-4 text-secondary shrink-0"strokeWidth={2} />
 <span className="text-gray-700 text-sm font-medium">{item.label}</span>
 </div>
 <span className="text-gray-400 text-xs whitespace-nowrap">{item.tag}</span>
 </div>
 ))}
 </div>

 <div className="px-6 pb-6">
 <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
 <div>
 <p className="text-gray-500 text-sm">Service Area</p>
 <p className="font-bold text-gray-900 text-xl mt-0.5">Calgary</p>
 </div>
 <div className="text-right">
 <p className="text-gray-500 text-sm">Experience</p>
 <p className="font-bold text-gray-900 text-xl mt-0.5">15+ Yrs</p>
 </div>
 </div>
 </div>
 </div>

 <div className="absolute -bottom-6 -right-6 bg-surface rounded-xl shadow-ambient p-4 hidden md:block">
 <div className="flex items-center gap-3">
 <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
 <ClipboardList className="w-5 h-5 text-secondary"/>
 </div>
 <div>
 <p className="font-semibold text-gray-900 text-sm">Permits Handled</p>
 <p className="text-gray-500 text-xs">We coordinate inspections</p>
 </div>
 </div>
 </div>
 </div>
 );
}
