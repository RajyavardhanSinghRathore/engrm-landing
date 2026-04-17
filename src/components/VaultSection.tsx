"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

export default function VaultSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Heading word split reveal
      gsap.from(".vault-word", {
        opacity: 0, y: 100, duration: 1, stagger: 0.1, ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      // Right content
      gsap.from(".vault-right > *", {
        opacity: 0, x: 40, duration: 0.9, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".vault-right", start: "top 80%" },
      });

      // Product image parallax counterflow
      gsap.fromTo(".vault-product",
        { scale: 0.85, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 1.4, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
      gsap.to(".vault-product", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom", end: "bottom top",
          scrub: 2,
        },
      });

      // Security meter fill
      ScrollTrigger.create({
        trigger: ".vault-meter",
        start: "top 75%",
        once: true,
        onEnter: () => {
          gsap.to(".vault-meter-fill", {
            width: "99%",
            duration: 2.5,
            ease: "power2.inOut",
          });
          gsap.to(".vault-circle-fill", {
            strokeDashoffset: 0,
            duration: 2.2,
            ease: "power2.inOut",
          });
        },
      });

      // Stats counter
      ScrollTrigger.create({
        trigger: ".vault-stats",
        start: "top 80%",
        once: true,
        onEnter: () => {
          gsap.from(".vault-stat-item", {
            opacity: 0, y: 30, duration: 0.7, stagger: 0.12, ease: "power2.out",
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="vault" ref={sectionRef} className="relative py-32 md:py-40 bg-[#020205] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_0%_50%,rgba(0,200,255,0.05),transparent)]" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-[10px] text-teal/50 tracking-[0.3em] uppercase">02 / Vault</span>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-teal/20 to-transparent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — product + security panel */}
          <div className="relative">
            {/* Product */}
            <div className="vault-product relative">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <Image
                  src="/WhatsApp Image 2026-04-17 at 10.36.27 PM.jpeg"
                  alt="NeuroVault device close up"
                  fill
                  className="object-contain product-glow rounded-2xl"
                />
                {/* SVG encryption ring overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <svg width="320" height="320" className="absolute opacity-30">
                    <circle cx="160" cy="160" r="150" fill="none" stroke="rgba(0,200,255,0.15)" strokeWidth="1" />
                    <circle cx="160" cy="160" r="130" fill="none" stroke="rgba(0,200,255,0.1)" strokeWidth="1" strokeDasharray="4 8" />
                    <circle
                      cx="160" cy="160" r="150"
                      fill="none" stroke="rgba(0,200,255,0.5)" strokeWidth="1.5"
                      strokeDasharray="30 90" strokeLinecap="round"
                      className="vault-circle-fill"
                      style={{ strokeDashoffset: "1000", transform: "rotate(-90deg)", transformOrigin: "center" }}
                    />
                  </svg>
                </div>
              </div>

              {/* Floating encryption badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass rounded-full px-6 py-3 flex items-center gap-3 w-max">
                <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
                <span className="font-mono text-[10px] text-teal tracking-widest">END-TO-END ENCRYPTED</span>
              </div>
            </div>

            {/* Security meter */}
            <div className="vault-meter mt-10 glass rounded-xl p-5">
              <div className="flex justify-between font-mono text-[10px] text-white/40 tracking-widest mb-3">
                <span>SECURITY INTEGRITY</span>
                <span className="text-teal">99.9%</span>
              </div>
              <div className="h-[2px] bg-white/5 rounded-full overflow-hidden w-full">
                <div className="vault-meter-fill h-full bg-gradient-to-r from-violet via-teal to-teal-bright rounded-full w-0 shadow-[0_0_8px_rgba(0,200,255,0.8)]" />
              </div>
            </div>
          </div>

          {/* Right — info */}
          <div className="vault-right space-y-8">
            <div className="overflow-hidden">
              <h2 className="font-syncopate font-bold text-5xl md:text-6xl leading-[0.95] text-white">
                <span className="vault-word block">YOUR</span>
                <span className="vault-word block text-gradient-teal">MIND.</span>
                <span className="vault-word block">YOUR</span>
                <span className="vault-word block text-white/30">KEYS.</span>
              </h2>
            </div>

            <p className="font-sans font-light text-white/50 text-lg leading-relaxed max-w-md">
              Quantum-resistant asymmetric encryption. Your memories live on a distributed mesh. No central server. Not readable by anyone — including us.
            </p>

            {/* Feature list */}
            <div className="space-y-4">
              {[
                "256-bit AES-GCM neural encryption",
                "Zero-knowledge architecture by default",
                "Distributed across 1,024 quantum nodes",
                "Biometric-locked master key",
              ].map((feat, i) => (
                <div key={i} className="flex items-center gap-4 font-sans text-sm text-white/50">
                  <div className="w-5 h-5 rounded-full border border-teal/40 flex items-center justify-center shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal" />
                  </div>
                  {feat}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="vault-stats grid grid-cols-2 gap-4 pt-4">
              {[
                { v: "1,024", l: "Quantum Nodes" },
                { v: "∞", l: "Storage Capacity" },
                { v: "0", l: "Data Breaches" },
                { v: "100%", l: "User Ownership" },
              ].map(s => (
                <div key={s.l} className="vault-stat-item glass rounded-xl p-5">
                  <div className="font-syncopate text-2xl text-white font-bold mb-1">{s.v}</div>
                  <div className="font-mono text-[9px] text-teal/50 tracking-widest uppercase">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
