/**
 * Hero.tsx — Premium Pinned Video Hero Section
 *
 * Scroll timeline (desktop ≥ 768 px):
 *   0 % – 20 % : Headline + CTA fully opaque, pinned.
 *  20 % – 60 % : Headline scales to 1.05 and fades out.
 *  60 % – 85 % : Secondary (sub) text fades in from below.
 *  85 % – 100 %: Section unpins; next section slides up naturally.
 *
 * Mobile (< 768 px): No pinning, no scroll animations — static hero.
 *
 * Video asset: /public/electric-video.mp4
 */

import { useEffect, useRef } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useQuoteModal } from '../context/QuoteContext';
import { company } from '../config/company';

// Register the plugin once at module level
gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const { openQuoteModal } = useQuoteModal();

  /* ── Refs ─────────────────────────────────────────────────────────── */
  const sectionRef  = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const subTextRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /**
       * gsap.matchMedia() keeps desktop animations completely separate
       * from mobile. On screens < 768 px the ScrollTrigger is never created.
       */
      const mm = gsap.matchMedia();

      // ── DESKTOP (≥ 768 px) ──────────────────────────────────────────
      mm.add('(min-width: 768px)', () => {
        const section  = sectionRef.current!;
        const headline = headlineRef.current!;
        const cta      = ctaRef.current!;
        const sub      = subTextRef.current!;

        // Ensure sub-text starts hidden & slightly below its final position
        gsap.set(sub, { autoAlpha: 0, y: 40 });

        // Master timeline — total scroll distance = 150 vh
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',       // pin begins when section hits viewport top
            end: '+=150%',          // scroll distance to travel through the timeline
            pin: true,              // keep the section fixed to the viewport
            scrub: 1.2,             // smooth lag between scroll position and animation
            anticipatePin: 1,       // avoids the brief jump on pin start
          },
        });

        /**
         * Segment 0 % – 20 %: static hold (headline + CTA fully visible).
         * We add an empty label so the timeline is at position 0 to 0.2.
         */
        tl.addLabel('hold-start', 0)
          .addLabel('hold-end', 0.2);

        /**
         * Segment 20 % – 60 %: Headline scales up and fades out.
         * CTA fades out at the same rate.
         */
        tl.to(
          headline,
          { scale: 1.05, autoAlpha: 0, ease: 'power2.inOut' },
          0.2           // start at 20 % of total normalized duration
        )
          .to(cta, { autoAlpha: 0, ease: 'power2.inOut' }, 0.2)
          .addLabel('headline-gone', 0.6);

        /**
         * Segment 60 % – 85 %: Sub-text fades in from below.
         */
        tl.to(
          sub,
          { autoAlpha: 1, y: 0, ease: 'power3.out' },
          0.6
        )
          .addLabel('sub-visible', 0.85);

        /**
         * Segment 85 % – 100 %: Timeline ends; ScrollTrigger unpins and
         * the next page section slides up naturally (no extra animation needed).
         */
      });

      // ── MOBILE (< 768 px) ───────────────────────────────────────────
      mm.add('(max-width: 767px)', () => {
        // Reset any inline styles set by GSAP so everything is statically visible
        gsap.set([headlineRef.current, ctaRef.current, subTextRef.current], {
          clearProps: 'all',
        });
      });
    }, sectionRef); // scoped context

    return () => ctx.revert(); // clean up on unmount
  }, []);

  /* ── Render ─────────────────────────────────────────────────────────── */
  return (
    /**
     * The outer <section> is what GSAP pins.
     * h-screen gives it a full-viewport height so the video fills the display.
     * overflow-hidden clips the video and gradient neatly.
     */
    <section
      ref={sectionRef}
      className="hero-video-section relative w-full h-screen overflow-hidden"
    >
      {/* ── Background video ─────────────────────────────────────────── */}
      <video
        className="hero-video-bg"
        src="/electric-video.mp4"
        poster="/hero-poster.png"
        autoPlay
        muted
        playsInline
        loop
        preload="auto"
        aria-hidden="true"
      />

      {/* ── Gradient overlay — ensures text readability over the video ── */}
      <div className="hero-video-overlay" aria-hidden="true" />

      {/* ── Decorative ambient grid (consistent with site design) ──────── */}
      <div className="absolute inset-0 grid-pulse pointer-events-none opacity-30" />

      {/* ── Content container ─────────────────────────────────────────── */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6 md:px-12 text-center">

        {/* ── Badge ────────────────────────────────────────────────────── */}
        <span className="text-[#f97316] font-headline font-bold tracking-[0.2em] uppercase text-xs md:text-sm mb-6 bg-[#f97316]/10 px-4 py-1.5 rounded-full border border-[#f97316]/20 inline-block">
          Calgary Electrician · Residential &amp; Commercial
        </span>

        {/* ── Headline (fades out on scroll) ───────────────────────────── */}
        <div ref={headlineRef} className="will-change-transform will-change-opacity">
          <h1 className="hero-headline">
            Calgary Electrical Work That{' '}
            <span className="text-[#f97316]">Shows Up</span>{' '}
            <span className="text-[#f97316]">And Does It Right.</span>
          </h1>
        </div>

        {/* ── CTA buttons (fades out with headline) ────────────────────── */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-4 items-center mt-10 will-change-opacity"
        >
          <button
            onClick={openQuoteModal}
            className="hero-cta-primary btn-magnetic"
            aria-label="Get a free electrical quote"
          >
            <span>GET A FREE QUOTE</span>
            <ArrowRight className="w-5 h-5 flex-shrink-0" />
          </button>

          <a
            href={company.phoneHref}
            className="hero-cta-secondary"
            aria-label={`Call ${company.name}`}
          >
            <Phone className="w-4 h-4 flex-shrink-0" />
            <span>{company.phoneDisplay}</span>
          </a>
        </div>

        {/* ── Sub-text (fades IN once headline fades out) ───────────────── */}
        <div
          ref={subTextRef}
          className="max-w-3xl mt-0 will-change-opacity"
          /**
           * On desktop, GSAP sets autoAlpha:0 in the useEffect before first paint.
           * On mobile, it's visible by default (GSAP clears inline styles).
           * The inline style below acts as a server-side / pre-JS fallback
           * only for desktop; matchMedia handles mobile correctly after hydration.
           */
        >
          <p className="hero-sub-text">
            {company.shortName} is based in Calgary and led by a master-certified electrician
            with 15+ years of experience. From repairs and panel upgrades to EV chargers,
            commercial work, acreage wiring, and underground runs, every project starts with
            clear communication and honest pricing.
          </p>

          {/* Hide second CTA on mobile per user request to keep only one 'top' button */}
          <button
            onClick={openQuoteModal}
            className="hidden md:flex hero-cta-primary btn-magnetic mt-8"
            aria-label="Get a free electrical quote"
          >
            <span>GET A FREE QUOTE</span>
            <ArrowRight className="w-5 h-5 flex-shrink-0" />
          </button>
        </div>
      </div>

      {/* ── Bottom fade into next section ────────────────────────────── */}
      <div
        className="absolute bottom-0 left-0 w-full h-32 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(10,25,47,0.85) 100%)',
        }}
        aria-hidden="true"
      />

      {/* ── Scroll nudge indicator (desktop) ─────────────────────────── */}
      <div className="hero-scroll-indicator" aria-hidden="true">
        <div className="hero-scroll-pill" />
      </div>
    </section>
  );
}
