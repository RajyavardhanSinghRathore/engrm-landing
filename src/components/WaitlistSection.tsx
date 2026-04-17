"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function WaitlistSection() {
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".waitlist-heading", {
        opacity: 0, y: 60, duration: 1.4, ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
      gsap.from(".waitlist-form", {
        opacity: 0, y: 30, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".waitlist-form", start: "top 85%" },
      });
      gsap.from(".waitlist-stat", {
        opacity: 0, y: 20, duration: 0.7, stagger: 0.1, ease: "power2.out",
        scrollTrigger: { trigger: ".waitlist-stats", start: "top 85%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="waitlist" ref={sectionRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black py-32">
      {/* Full bg product image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/WhatsApp Image 2026-04-17 at 10.36.27 PM.jpeg"
          alt="NeuroVault"
          fill
          className="object-cover object-center opacity-15 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black" />
      </div>

      {/* Grid */}
      <div className="absolute inset-0 grid-pattern opacity-10 z-0" />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center flex flex-col items-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-3 glass rounded-full px-5 py-2.5 mb-12">
          <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
          <span className="font-mono text-[10px] text-teal/80 tracking-widest">500 UNITS — GEN 1 — Q3 2031</span>
        </div>

        {/* Heading */}
        <div className="waitlist-heading mb-4">
          <h2 className="font-syncopate font-bold text-5xl sm:text-6xl md:text-7xl text-white leading-[0.9] tracking-tight mb-6">
            REMEMBER<br />
            <span className="text-gradient-teal">EVERY THING.</span>
          </h2>
          <p className="font-sans font-light text-white/40 text-lg mb-16 max-w-lg mx-auto">
            Join the waitlist for the world&apos;s first neural memory wearable. 15,000+ humans. Only 500 Gen 1 units.
          </p>
        </div>

        {/* Form */}
        <form
          className="waitlist-form w-full max-w-xl flex flex-col sm:flex-row gap-0 mb-10"
          onSubmit={e => { e.preventDefault(); setSubmitted(true); }}
        >
          <input
            type="email"
            required
            placeholder="your@neural.link"
            className="flex-1 bg-white/5 border border-white/10 border-r-0 py-5 px-7 text-white font-mono text-sm placeholder:text-white/20 focus:outline-none focus:border-teal/50 transition-colors backdrop-blur-md hover-trigger"
          />
          <button
            type="submit"
            className={`px-10 py-5 font-syncopate font-bold text-[11px] tracking-widest transition-all duration-300 shrink-0 hover-trigger ${
              submitted
                ? "bg-teal-bright text-black"
                : "bg-teal text-black hover:bg-white"
            }`}
          >
            {submitted ? "SIGNAL SENT ✓" : "JOIN WAITLIST"}
          </button>
        </form>

        {/* Stats */}
        <div className="waitlist-stats flex flex-wrap justify-center gap-8 mb-20">
          {[
            { v: "15,000+", l: "Waitlisted" },
            { v: "500", l: "Gen 1 Units" },
            { v: "Q3 2031", l: "Ship Date" },
            { v: "Free", l: "To Join" },
          ].map(s => (
            <div key={s.l} className="waitlist-stat text-center">
              <div className="font-syncopate text-xl text-white font-bold">{s.v}</div>
              <div className="font-mono text-[9px] text-teal/50 tracking-widest mt-1 uppercase">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/5 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-syncopate text-teal font-bold tracking-widest text-sm">NEUROVAULT</span>
          <div className="flex gap-8 font-mono text-[9px] text-white/20 tracking-widest">
            {["PRIVACY", "TERMS", "NEURAL ETHICS", "RESEARCH"].map(l => (
              <Link key={l} href="#" className="hover:text-teal transition-colors hover-trigger">{l}</Link>
            ))}
          </div>
          <span className="font-mono text-[9px] text-white/20 tracking-widest">© 2031 NEUROVAULT LABS</span>
        </div>
      </footer>
    </section>
  );
}
