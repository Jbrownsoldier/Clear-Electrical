import { Hexagon, CheckCircle2, Award, ArrowRight } from 'lucide-react';
import { SEO } from '../../components/SEO';
import { JsonLd } from '../../components/JsonLd';
import { breadcrumbSchema, webPageSchema } from '../../lib/schemas';
import { company } from '../../config/company';

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Clear Electrical Solutions | Calgary Electrician"
        description="Meet Brent Williams and learn how Clear Electrical Solutions grew in Calgary through clear communication, honest pricing, and master-certified electrical work."
        canonical="/about"
      />
      <JsonLd schema={webPageSchema({
        name: 'About Clear Electrical Solutions | Calgary Electrician',
        description:
          'Meet Brent Williams and learn how Clear Electrical Solutions grew in Calgary through clear communication, honest pricing, and master-certified electrical work.',
        path: '/about',
      })} />
      <JsonLd schema={breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ])} />
      <main className="pt-24 min-h-screen bg-primary">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-32 px-6 lg:px-8 border-b border-white/5">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover opacity-10"
              alt="Cinematic technical architecture grid"
              src="/hero-abstract-grid.png"
              loading="lazy"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/95 to-transparent"></div>
          </div>

          <div className="max-w-5xl mx-auto relative z-10text-center flex flex-col items-center">
            <Hexagon className="w-16 h-16 text-secondary mb-8 animate-[spin_10s_linear_infinite] opacity-80" />
            <h1 className="font-headline text-5xl md:text-7xl font-black text-white leading-none tracking-tighter mb-8 uppercase text-center">
              Meet <br/><span className="text-secondary bg-clip-text text-transparent bg-gradient-to-r from-secondary to-yellow-600">Clear Electrical.</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl max-w-2xl leading-relaxed text-center">
              Clear Electrical Solutions was built around clear communication, honest pricing, and electrical work that respects your home, budget, and schedule.
            </p>
          </div>
        </section>

        {/* Origin Story */}
        <section className="px-6 lg:px-8 py-24 bg-surface relative">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 flex justify-center lg:justify-start">
              <div className="relative w-full aspect-square max-w-[500px]">
                <div className="absolute inset-0 border-2 border-secondary/20 rounded-xl transform rotate-3 scale-105 transition-transform hover:rotate-6"></div>
                <img
                  src="/clear-about.webp"
                  alt="Clear Electrical community and company photo"
                  className="rounded-xl w-full h-full object-cover grayscale mix-blend-luminosity border border-white/10"
                  loading="lazy"
                />
                <div className="absolute bottom-4 left-4 bg-primary border text-white text-xs border-secondary/30 p-2 font-mono rounded">
                  CALGARY // SINCE 2010
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-headline text-3xl font-black text-white mb-6 uppercase tracking-tight">Our Story</h2>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Brent Williams did not set out to build a company. After a layoff, he took his master electrician course, started helping friends and family, and Clear Electrical Solutions grew by reputation from there.
              </p>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Today the company serves Calgary homeowners, businesses, and acreage properties with practical solutions, clean workmanship, and the kind of direct communication that keeps projects moving without surprises.
              </p>

              <ul className="space-y-4 font-headline uppercase tracking-widest text-sm font-bold">
                <li className="flex items-center gap-3 text-white">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  Master-certified and Blue Seal led
                </li>
                <li className="flex items-center gap-3 text-white">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  No subcontractors or vague quotes
                </li>
                <li className="flex items-center gap-3 text-white">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  Calgary-focused residential and commercial service
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Leadership / Authority */}
        <section className="px-6 lg:px-8 py-24 bg-primary relative overflow-hidden border-t border-white/5">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-[120%] bg-surface transform -skew-x-12 hidden lg:block border-l border-white/5"></div>

          <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row gap-16 items-center">

              <div className="flex-1 lg:pr-12">
                  <span className="text-secondary font-headline uppercase font-black tracking-widest text-sm mb-4 block">Owner &amp; Master Electrician</span>
                  <h2 className="font-headline text-4xl lg:text-5xl font-black text-white mb-6 uppercase tracking-tighter">Brent Williams</h2>
                  <div className="h-1 w-24 bg-secondary mb-8"></div>
                  <p className="text-lg text-slate-300 mb-8 italic border-l-4 border-white/10 pl-6 py-2">
                    "I still pick up the phone when you call. The goal is simple: make your electrical project easier, safer, and more straightforward from start to finish."
                  </p>
                  <div className="flex items-center gap-6">
                      <div className="bg-surface/50 border border-white/10 rounded-lg p-4 flex-1">
                          <Award className="w-6 h-6 text-secondary mb-2" />
                          <div className="font-headline font-bold text-white uppercase text-xs mb-1">Master Electrician</div>
                          <div className="text-slate-500 text-xs">{company.experience} in Calgary</div>
                      </div>
                  </div>
              </div>

              <div className="w-full lg:w-[400px] shrink-0">
                  <div className="bg-surface border border-secondary/30 p-8 rounded-xl shadow-[0_0_30px_rgba(255,184,0,0.05)] relative">
                      <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-secondary/50 rounded-tr-xl"></div>
                      <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-secondary/50 rounded-bl-xl"></div>

                      <h3 className="font-headline font-bold text-white text-xl mb-4 uppercase tracking-widest border-b border-white/10 pb-4">What Clients Count On</h3>
                      <ul className="space-y-4 font-mono text-sm text-slate-400">
                          <li className="flex justify-between items-center group">
                              <span>Clear Communication</span>
                              <span className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity">100%</span>
                          </li>
                          <li className="flex justify-between items-center group">
                              <span>Transparent Pricing</span>
                              <span className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity">100%</span>
                          </li>
                          <li className="flex justify-between items-center group">
                              <span>Clean Workmanship</span>
                              <span className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity">100%</span>
                          </li>
                          <li className="flex justify-between items-center group">
                              <span>Code-Compliant Solutions</span>
                              <span className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity">100%</span>
                          </li>
                      </ul>
                  </div>
              </div>

          </div>
        </section>

        {/* CTA */}
        <section className="bg-secondary/10 py-16 border-y border-secondary/20">
          <div className="max-w-4xl mx-auto text-center px-6">
              <h3 className="font-headline font-black text-2xl text-white uppercase tracking-widest mb-6">Ready To Talk About Your Project?</h3>
              <a href="/contact" className="inline-flex items-center gap-2 bg-secondary text-primary px-8 py-4 rounded text-xs font-headline font-black uppercase tracking-[0.2em] shadow-ambient hover:bg-white hover:text-black transition-colors">
                  Contact Clear Electrical
                  <ArrowRight className="w-4 h-4" />
              </a>
          </div>
        </section>

      </main>
    </>
  );
}
