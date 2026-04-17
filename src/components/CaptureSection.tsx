"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

export default function CaptureSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Heading clip reveal
      gsap.fromTo(".cap-heading",
        { clipPath: "inset(0 100% 0 0)", opacity: 1 },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2, ease: "expo.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );

      // Subtitle + body text
      gsap.from(".cap-body > *", {
        opacity: 0, y: 40, duration: 0.9, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".cap-body", start: "top 80%" },
      });

      // Feature cards staggered reveal
      gsap.from(".cap-card", {
        opacity: 0, y: 60, duration: 0.9, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".cap-cards", start: "top 80%" },
      });

      // Product photo: scale + fade in on scroll
      gsap.fromTo(".cap-product",
        { scale: 0.9, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 1.4, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );

      // Product subtle floating parallax
      gsap.to(".cap-product", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="capture" ref={sectionRef} className="relative py-32 md:py-40 bg-black overflow-hidden">
      {/* Grid */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      {/* Glow blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-teal/4 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">

        {/* ── Section label ── */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-[10px] text-teal/50 tracking-[0.3em] uppercase">01 / Capture</span>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-teal/20 to-transparent" />
        </div>

        {/* ── Top: heading + product IMG ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          <div>
            <h2 className="cap-heading font-syncopate font-bold text-5xl md:text-6xl lg:text-7xl text-white leading-[0.95] mb-8">
              ALWAYS<br />
              <span className="text-gradient-teal">WATCHING.</span><br />
              NEVER<br />INTRUSIVE.
            </h2>
            <div className="cap-body space-y-6">
              <p className="font-sans font-light text-white/50 text-lg leading-relaxed max-w-md">
                NeuroVault&apos;s Temporal Arc captures neural signals at 0.3ms latency — completely passively. Worn flat against the temporal bone, invisible under hair.
              </p>
              <div className="flex items-center gap-3 text-teal font-mono text-xs tracking-widest">
                <div className="w-2 h-2 rounded-full bg-teal animate-pulse shadow-[0_0_8px_var(--color-teal)]" />
                ALWAYS-ON MODE · NO INTERACTION REQUIRED
              </div>
            </div>
          </div>

          {/* Product image with HUD frame */}
          <div className="relative cap-product flex items-center justify-center">
            <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden glass hud-corner hud-tl hud-tr hud-bl hud-br">
              <Image
                src="/WhatsApp Image 2026-04-17 at 10.36.29 PM.jpeg"
                alt="NeuroVault worn on temple"
                fill
                className="object-cover object-center"
              />
              {/* Overlay teal vignette */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal/10 via-transparent to-black/60" />

              {/* HUD labels */}
              <div className="absolute bottom-5 left-5 font-mono text-[9px] text-teal/70 tracking-widest">
                <span className="block">TEMPORAL ARC · v1.0</span>
                <span className="text-white/30">4.2g · Ti / Borosilicate</span>
              </div>
              <div className="absolute top-5 right-5 font-mono text-[9px] text-teal/50 tracking-widest text-right">
                <span className="text-teal blink">● </span>LIVE
              </div>
            </div>

            {/* Floating data badges */}
            <div className="absolute -left-4 top-1/3 glass rounded-lg px-4 py-3 hidden lg:block">
              <div className="font-mono text-[9px] text-teal/60 uppercase tracking-widest mb-1">Neural Signal</div>
              <div className="font-syncopate text-white text-lg">0.3<span className="text-teal text-xs">ms</span></div>
            </div>
            <div className="absolute -right-4 bottom-1/3 glass rounded-lg px-4 py-3 hidden lg:block">
              <div className="font-mono text-[9px] text-teal/60 uppercase tracking-widest mb-1">Encryption</div>
              <div className="font-syncopate text-white text-lg">256<span className="text-teal text-xs">-bit</span></div>
            </div>
          </div>
        </div>

        {/* ── Feature cards ── */}
        <div className="cap-cards grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              num: "01",
              title: "Passive Capture",
              body: "Neural signals mapped continuously with zero conscious input. Runs silently in the background.",
              color: "teal",
            },
            {
              num: "02",
              title: "Emotion Tagging",
              body: "Amygdala cross-reference assigns emotional frequency signatures to every captured moment.",
              color: "violet",
            },
            {
              num: "03",
              title: "Voice Layer",
              body: "Sub-vocal and peripheral audio fused with neural context. Every promise. Every laugh.",
              color: "pink",
            },
          ].map(c => (
            <div
              key={c.num}
              className={`cap-card group glass rounded-xl p-8 hover:border-${c.color}/30 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden hover-trigger`}
            >
              <div className={`absolute top-4 right-4 font-mono text-[48px] font-bold text-white/3 select-none leading-none group-hover:text-${c.color}/8 transition-colors`}>
                {c.num}
              </div>
              <div className={`w-1 h-8 bg-${c.color} mb-6 rounded-full shadow-[0_0_12px] shadow-${c.color}/50`} />
              <h3 className="font-syncopate text-white text-sm tracking-widest mb-3">{c.title}</h3>
              <p className="font-sans text-white/40 text-sm leading-relaxed font-light">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
