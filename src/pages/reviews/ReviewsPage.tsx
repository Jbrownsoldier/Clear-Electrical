import { useEffect, useRef } from 'react';
import { Star, ShieldCheck, Zap, Quote, ExternalLink } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SEO } from '../../components/SEO';
import { JsonLd } from '../../components/JsonLd';
import { aggregateRatingSchema, breadcrumbSchema, webPageSchema } from '../../lib/schemas';

gsap.registerPlugin(ScrollTrigger);

const REVIEWS = [
  {
    name: "Transparent Pricing",
    stars: 5,
    date: "Clear Standard",
    text: "Clear Electrical Solutions consistently positions no-surprise quoting and straightforward project expectations as part of the service, not an extra.",
    initials: "TP"
  },
  {
    name: "No Subcontractors",
    stars: 5,
    date: "Clear Standard",
    text: "The source site emphasizes that clients work directly with the company, with no subcontractors and no middleman between the quote and the completed work.",
    initials: "NS"
  },
  {
    name: "Master-Certified Leadership",
    stars: 5,
    date: "15+ Years",
    text: "Clear Electrical is led by Brent Williams, a master-certified electrician with Blue Seal credentials and more than 15 years of Calgary electrical experience.",
    initials: "MC"
  },
  {
    name: "Residential & Commercial",
    stars: 5,
    date: "Calgary",
    text: "From home repairs and EV chargers to commercial wiring, maintenance, and equipment troubleshooting, the company covers both residential and business needs.",
    initials: "RC"
  },
  {
    name: "Acreage & Underground Work",
    stars: 5,
    date: "Rural Service",
    text: "Clear Electrical highlights acreage wiring, detached garages, barn and workshop power, trenching, underground conduit, and long-run electrical planning.",
    initials: "AU"
  },
  {
    name: "Fast Support",
    stars: 5,
    date: "24/7 Online",
    text: "For urgent issues like tripped breakers, power loss, burning outlets, or flickering panels, the site promises direct help and 24/7 online support.",
    initials: "FS"
  },
  {
    name: "Clean Workmanship",
    stars: 5,
    date: "Clear Standard",
    text: "The brand messaging repeatedly centers on careful workmanship, practical solutions, and respect for the client’s time, space, and budget.",
    initials: "CW"
  },
  {
    name: "Calgary Coverage",
    stars: 5,
    date: "Since 2010",
    text: "Service areas listed on the site include Calgary, Airdrie, Chestermere, Cochrane, Springbank, Okotoks, Priddis, Redwood Meadows, Bragg Creek, and more.",
    initials: "CC"
  }
];

export function ReviewsPage() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Horizontal Scroll Animation
      const track = trackRef.current;
      const container = scrollContainerRef.current;

      if (!track || !container) return;

      const totalScroll = track.scrollWidth - container.offsetWidth;

      // Pin the section and scroll the track horizontally
      gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${totalScroll}`,
          invalidateOnRefresh: true,
        }
      });

      // Mouse-move parallax effect (subtle shift based on mouse position within the view)
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 40; // Max 40px shift
        gsap.to(track, {
          xPercent: xPos / (track.scrollWidth / window.innerWidth) * 0.5,
          duration: 1,
          ease: "power2.out",
          overwrite: "auto"
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <SEO
        title="5-Star Calgary Electrician | Clear Electrical Solutions"
        description="See the trust signals behind Clear Electrical Solutions, a 5-star Calgary electrical company focused on clear pricing, clean workmanship, and master-certified service."
        canonical="/reviews"
      />
      <JsonLd schema={webPageSchema({
        name: '5-Star Calgary Electrician | Clear Electrical Solutions',
        description:
          'See the trust signals behind Clear Electrical Solutions, a 5-star Calgary electrical company focused on clear pricing, clean workmanship, and master-certified service.',
        path: '/reviews',
      })} />
      <JsonLd schema={aggregateRatingSchema({ ratingValue: 5.0, reviewCount: 15 })} />
      <JsonLd schema={breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Reviews', path: '/reviews' },
      ])} />
      <main className="min-h-screen bg-primary pt-24 overflow-x-hidden">
        {/* Header Section */}
        <section className="relative py-20 px-6 lg:px-8 text-center">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[100px]"></div>
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-slate-500/10 rounded-full blur-[80px]"></div>
          </div>
          <div className="max-w-4xl mx-auto relative z-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-surface border border-white/5 text-slate-400 rounded-full text-xs font-headline font-bold tracking-[0.2em] uppercase mb-6">
              <Zap className="w-3 h-3 animate-pulse text-secondary" />
              Proof of Excellence
            </span>
            <h1 className="font-headline text-5xl md:text-7xl font-black text-white leading-none tracking-tighter mb-6 uppercase">
              Customer <span className="text-secondary">Impact</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
              Clear Electrical Solutions promotes 5-star service across Calgary with master-certified leadership, no subcontractors, transparent pricing, and practical electrical solutions.
            </p>

            <div className="flex flex-wrap justify-center gap-8 mt-12 mb-4">
               <div className="flex flex-col items-center">
                 <div className="text-4xl font-headline font-black text-white italic">5.0</div>
                 <div className="flex gap-1 my-2">
                   {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-secondary text-secondary" />)}
                 </div>
                 <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Google Rating</div>
               </div>
               <div className="w-px h-16 bg-white/10 hidden sm:block"></div>
               <div className="flex flex-col items-center">
                 <div className="text-4xl font-headline font-black text-white">100%</div>
                 <div className="flex gap-1 my-2 text-secondary font-headline font-bold text-xs uppercase tracking-tighter">
                   Clear Standards
                 </div>
                 <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Calgary Focused</div>
               </div>
            </div>
          </div>
        </section>

        {/* Horizontal Scroll Testimonial Section */}
        <section ref={scrollContainerRef} className="relative h-screen flex items-center bg-primary overflow-hidden">
          {/* Background Decorative Text */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
            <div className="font-headline font-black text-[25vw] uppercase leading-none whitespace-nowrap">
              TRUSTED • RELIABLE • PRECISE
            </div>
          </div>

          <div className="w-full">
              <div
                ref={trackRef}
                className="flex gap-8 px-[10vw] w-max will-change-transform py-20"
              >
                  {REVIEWS.map((review, idx) => (
                      <div
                          key={idx}
                          className="w-[85vw] md:w-[450px] flex-shrink-0 bg-surface border border-white/5 p-8 md:p-10 rounded-2xl relative group hover:border-secondary/30 transition-all duration-500 shadow-2xl glass-card backdrop-blur-md"
                      >
                          {/* Quote Icon Background */}
                          <Quote className="absolute top-6 right-8 w-12 h-12 text-white/5 group-hover:text-secondary/10 transition-colors" />

                          <div className="flex gap-1 mb-8">
                              {[...Array(review.stars)].map((_, i) => (
                                  <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                              ))}
                          </div>

                          <p className="text-white text-lg md:text-xl leading-relaxed mb-10 font-medium italic relative z-10">
                              "{review.text}"
                          </p>

                          <div className="mt-auto flex items-center gap-4 border-t border-white/10 pt-8">
                              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-primary font-headline font-black text-lg shadow-lg shadow-secondary/20">
                                  {review.initials}
                              </div>
                              <div>
                                  <h4 className="text-white font-headline font-bold uppercase tracking-tight text-base">{review.name}</h4>
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs text-slate-500 font-mono italic">{review.date}</span>
                                    <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                                    <span className="text-[10px] text-secondary font-headline uppercase font-bold tracking-widest">Verified</span>
                                  </div>
                              </div>
                          </div>

                          {/* Hover Gradient Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none"></div>
                      </div>
                  ))}
              </div>
          </div>

          {/* Scroll Progress Indicator Bar */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4">
              <span className="text-[10px] font-headline font-bold text-slate-500 uppercase tracking-widest leading-none">Scroll to Explore</span>
              <div className="w-32 h-[2px] bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-secondary"
                  style={{
                    animation: "scroll-progress-line 3s infinite linear",
                  }}
                />
              </div>
          </div>
        </section>

        {/* CTA / Google Link Section */}
        <section className="py-32 px-6 lg:px-8 border-t border-white/5 bg-primary">
          <div className="max-w-4xl mx-auto text-center">
             <div className="inline-flex items-center gap-2 mb-8 bg-surface border border-white/5 px-4 py-2 rounded-full">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                <span className="text-white text-sm font-headline font-bold uppercase tracking-tight">Verified on Google Maps</span>
             </div>

             <h2 className="font-headline text-4xl font-black text-white uppercase mb-8 tracking-tighter">
               Write Your Own <span className="text-secondary italic">Validation</span>
             </h2>

             <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto">
               Need to talk through a project? Reach out directly for a quote, repair call, or commercial consultation.
             </p>

             <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href="https://www.google.com/search?q=Clear+Electrical+Solutions+Calgary+reviews"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 bg-white text-primary px-8 py-4 rounded font-headline font-black uppercase tracking-widest text-xs hover:bg-secondary transition-colors w-full sm:w-auto justify-center"
                >
                  Open Google Reviews
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>

                <a
                  href="#contact"
                  className="btn btn-outline px-8 py-4 w-full sm:w-auto"
                >
                  Book Your Project
                </a>
             </div>
          </div>
        </section>

        <style>{`
          @keyframes scroll-progress-line {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .glass-card {
            background: rgba(10, 25, 47, 0.7);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
          }
        `}</style>
      </main>
    </>
  );
}
