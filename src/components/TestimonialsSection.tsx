"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const TESTIMONIALS = [
  {
    quote: "I replayed the last moments with my father — the warmth of the room, the exact weight of his words. NeuroVault gave me something science fiction promised for decades.",
    author: "Ananya S.",
    role: "Beta Tester · Mumbai",
    accent: "teal",
  },
  {
    quote: "As a cognitive researcher, this is the most significant device I have ever held. It fundamentally redefines how we approach trauma recovery.",
    author: "Dr. J. Park",
    role: "Neuroscientist · MIT",
    accent: "violet",
  },
  {
    quote: "Every fleeting moment now feels permanent. I live differently knowing I'm not losing anything.",
    author: "Lucas M.",
    role: "Early Access · Tokyo",
    accent: "pink",
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".testi-heading", {
        opacity: 0, y: 50, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });
      gsap.from(".testi-card", {
        opacity: 0, y: 60, duration: 0.9, stagger: 0.2, ease: "power3.out",
        scrollTrigger: { trigger: ".testi-grid", start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(123,79,255,0.05),transparent)]" />
      <div className="absolute inset-0 grid-pattern opacity-10" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-[10px] text-violet/50 tracking-[0.3em] uppercase">07 / Voices</span>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-violet/20 to-transparent" />
        </div>

        <div className="testi-heading mb-16">
          <h2 className="font-syncopate font-bold text-5xl md:text-6xl text-white leading-[0.92]">
            THOSE WHO<br /><span className="text-gradient-teal">REMEMBER.</span>
          </h2>
        </div>

        <div className="testi-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className={`testi-card group glass rounded-2xl p-8 md:p-10 relative overflow-hidden hover:border-${t.accent}/30 hover:-translate-y-2 transition-all duration-500 hover-trigger ${i === 1 ? "md:-translate-y-6" : ""}`}
            >
              <div className={`absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-${t.accent}/50 to-transparent`} />
              <div className={`text-6xl font-serif text-${t.accent}/15 leading-none mb-6 group-hover:text-${t.accent}/30 transition-colors`}>&ldquo;</div>
              <p className="font-sans font-light text-white/60 text-base md:text-lg leading-relaxed mb-8 italic">
                {t.quote}
              </p>
              <div className="mt-auto">
                <div className={`w-8 h-[1px] bg-${t.accent} mb-3`} />
                <div className="font-syncopate text-white text-xs tracking-widest">{t.author}</div>
                <div className="font-mono text-[9px] text-white/30 tracking-widest mt-1">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
