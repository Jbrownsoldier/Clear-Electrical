import { ShieldCheck, Clock, Award, MessageSquare, Zap, MapPin } from 'lucide-react';

const differentiators = [
 {
 icon: ShieldCheck,
 text: 'Master-certified leadership with a panel-upgrade process that stays organized from assessment to final close-out',
 },
 {
 icon: Clock,
 text: '15+ years of Calgary electrical experience across homes, shops, and acreage properties',
 },
 {
 icon: Award,
 text: 'Panels are sized around real electrical demand, not guesswork, so today’s upgrade supports tomorrow’s loads',
 },
 {
 icon: MessageSquare,
 text: 'Transparent quoting, no hidden fees, and a clear timeline communicated before work begins',
 },
 {
 icon: Zap,
 text:"Power is restored the same day in virtually every residential upgrade — we don't leave you in the dark overnight",
 },
 {
 icon: MapPin,
 text: 'Serving Calgary and surrounding communities with residential and commercial upgrade work',
 },
];

const stats = [
 { value: '100A+', label: 'Upgrade Paths' },
 { value: '15+', label: 'Years Experience' },
 { value: 'Same Day', label: 'Power Restored' },
 { value: 'Clear', label: 'Up-Front Quotes' },
];

export function PanelTrust() {
 return (
 <section className="bg-surface py-20 md:py-28">
 <div className="max-w-7xl mx-auto container-padding">
 <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
 <div>
 <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
 Why Choose Clear Electrical
 </p>
 <h2 className="text-primary mb-5">
 Calgary Panel Upgrades With A Clear Process
 </h2>
 <p className="text-gray-500 text-lg leading-relaxed mb-10">
 Panel upgrades aren&rsquo;t a job for the lowest bidder. They require licensed
 electricians, quality materials, and a process that handles permits and
 inspections properly — every time.
 </p>

 <ul className="space-y-5">
 {differentiators.map((item) => (
 <li key={item.text} className="flex items-start gap-4">
 <div className="w-9 h-9 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
 <item.icon className="w-4 h-4 text-secondary"strokeWidth={1.75} />
 </div>
 <span className="text-gray-700 text-base leading-relaxed">{item.text}</span>
 </li>
 ))}
 </ul>
 </div>

 <div className="relative">
 <div className="absolute -top-6 -right-6 w-64 h-64 bg-secondary/5 rounded-3xl -z-10 hidden lg:block"/>
 <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-secondary/8 rounded-2xl -z-10 hidden lg:block"/>

 <div className="bg-primary rounded-3xl p-8 md:p-10 shadow-ambient">
 <div className="flex items-center gap-3 mb-8">
 <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center shrink-0">
 <Zap className="w-5 h-5 text-white"/>
 </div>
 <div>
 <p className="text-white font-semibold text-base">Clear Electrical Solutions</p>
 <p className="text-gray-400 text-sm">Calgary Region — Since 2010</p>
 </div>
 </div>

 <div className="grid grid-cols-2 gap-4 mb-8">
 {stats.map((stat) => (
 <div
 key={stat.label}
 className="bg-primary-container border border-white/10 rounded-2xl p-5 hover:border-secondary/40 transition-colors duration-200"
 >
 <p className="text-white font-bold text-2xl tracking-tight leading-none mb-1.5">
 {stat.value}
 </p>
 <p className="text-gray-400 text-sm leading-snug">{stat.label}</p>
 </div>
 ))}
 </div>

 <div className="pt-7 space-y-3 mb-8">
 {[
 'Capacity planned around real future loads',
 'Permits and inspections coordinated',
 'Guaranteed code-compliant work',
 'Power restored the same day on standard upgrades',
 ].map((point) => (
 <div key={point} className="flex items-center gap-3">
 <ShieldCheck className="w-4 h-4 text-secondary shrink-0"strokeWidth={2} />
 <span className="text-gray-300 text-sm">{point}</span>
 </div>
 ))}
 </div>

 <button className="w-full bg-secondary hover:bg-secondary text-white font-semibold rounded-xl py-3.5 px-6 transition-colors duration-200 text-sm tracking-wide">
 Get a Free Quote Today
 </button>
 </div>
 </div>
 </div>
 </div>
 </section>
 );
}
