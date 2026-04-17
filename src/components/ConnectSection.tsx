"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

// Ticker data
const TICKER_ITEMS = [
  "NEURAL CAPTURE", "MEMORY VAULT", "REPLAY ENGINE", "RESTORE PROTOCOL",
  "EMPATHY MODE", "ECHO SHARE", "LEGACY ARCHIVE", "TEMPORAL ARC",
  "NEURAL CAPTURE", "MEMORY VAULT", "REPLAY ENGINE", "RESTORE PROTOCOL",
];

export default function ConnectSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".connect-heading", {
        opacity: 0, y: 60, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
      gsap.from(".connect-card", {
        opacity: 0, y: 50, scale: 0.96, duration: 0.9, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".connect-grid", start: "top 80%" },
      });
      gsap.from(".connect-image", {
        opacity: 0, scale: 0.9, duration: 1.4, ease: "power3.out",
        scrollTrigger: { trigger: ".connect-image", start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="connect" ref={sectionRef} className="relative py-32 md:py-40 bg-black overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-15" />

      {/* Ticker strip */}
      <div className="absolute top-0 left-0 w-full overflow-hidden py-3 border-y border-white/5 bg-black/50 z-10">
        <div className="ticker-track flex gap-12 w-max">
          {TICKER_ITEMS.map((item, i) => (
            <span key={i} className="font-mono text-[10px] tracking-[0.25em] text-white/20 uppercase shrink-0">
              {item}
              <span className="text-teal mx-6">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-16">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-[10px] text-teal/50 tracking-[0.3em] uppercase">05 / Connect</span>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-teal/20 to-transparent" />
        </div>

        {/* Heading */}
        <div className="connect-heading mb-16 max-w-2xl">
          <h2 className="font-syncopate font-bold text-5xl md:text-6xl leading-[0.92] text-white mb-6">
            SHARE THE<br />
            <span className="text-gradient-teal">EXPERIENCE.</span>
          </h2>
          <p className="font-sans font-light text-white/40 text-lg leading-relaxed">
            Memory is not singular. NeuroVault lets you bridge your inner world with others — with precision and consent.
          </p>
        </div>

        {/* Grid: 3 cards + 1 image */}
        <div className="connect-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {[
            {
              id: "echo",
              title: "ECHO",
              badge: "P2P Encrypted",
              body: "Send a compressed memory packet as an encrypted signal. The recipient doesn't just see what you saw — they feel an emotional resonance of that exact moment.",
              accent: "teal",
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
                </svg>
              ),
            },
            {
              id: "legacy",
              title: "LEGACY",
              badge: "Time-locked",
              body: "Archive your defining moments in an immutable vault. Configure unlock dates for future generations — your story told in its truest form.",
              accent: "violet",
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
            },
            {
              id: "empathy",
              title: "EMPATHY",
              badge: "Beta · Clinical",
              body: "Grant a therapist or trusted partner access to your emotional gradient archive. The ultimate bridge in psychological understanding.",
              accent: "pink",
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              ),
            },
          ].map(card => (
            <div
              key={card.id}
              className={`connect-card group glass rounded-2xl p-8 hover:border-${card.accent}/30 hover:-translate-y-3 transition-all duration-500 relative overflow-hidden hover-trigger`}
            >
              <div className={`absolute -right-12 -top-12 w-32 h-32 rounded-full bg-${card.accent}/5 blur-2xl group-hover:bg-${card.accent}/12 transition-colors duration-500`} />

              <div className={`w-12 h-12 rounded-xl border border-${card.accent}/30 flex items-center justify-center text-${card.accent} mb-8 group-hover:border-${card.accent}/60 transition-colors`}>
                {card.icon}
              </div>

              <div className="flex items-start justify-between mb-4">
                <h3 className="font-syncopate text-white text-base tracking-widest">{card.title}</h3>
                <span className={`font-mono text-[8px] border border-${card.accent}/30 text-${card.accent}/70 px-2 py-1 rounded tracking-widest shrink-0 ml-2`}>
                  {card.badge}
                </span>
              </div>

              <p className="font-sans text-sm text-white/40 leading-relaxed font-light group-hover:text-white/60 transition-colors">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        {/* Full-width product image banner */}
        <div className="connect-image relative w-full aspect-[21/6] rounded-2xl overflow-hidden">
          <Image
            src="/WhatsApp Image 2026-04-17 at 10.36.27 PM.jpeg"
            alt="NeuroVault device"
            fill
            className="object-cover object-center scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-black" />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-syncopate text-2xl md:text-4xl text-white/80 tracking-[0.3em] text-center">
              DESIGNED TO DISAPPEAR.<br />
              <span className="text-teal">BUILT TO LAST FOREVER.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
