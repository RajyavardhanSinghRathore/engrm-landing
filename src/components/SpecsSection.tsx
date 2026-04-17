"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

const SPECS = [
  { label: "Form Factor", value: "Temporal Arc · Behind-Ear", accent: "teal" },
  { label: "Weight", value: "4.2g", note: "Titanium / Borosilicate" },
  { label: "Battery", value: "72 hr", note: "Continuous capture" },
  { label: "Neural Latency", value: "0.3ms", accent: "teal" },
  { label: "Connectivity", value: "Bluetooth 6.0 · Wi-Fi 7" },
  { label: "Security", value: "256-bit AES Neural", accent: "violet" },
  { label: "Storage", value: "∞", note: "Distributed quantum array" },
  { label: "Compatibility", value: "iOS · Android · BCI-OS" },
  { label: "Availability", value: "Q3 2031", note: "Waitlist Now Open", accent: "pink" },
];

export default function SpecsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Heading
      gsap.from(".specs-heading", {
        opacity: 0, y: 50, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      // Spec rows cascade
      gsap.from(".spec-row", {
        opacity: 0, x: -20, duration: 0.6, stagger: 0.07, ease: "power2.out",
        scrollTrigger: { trigger: ".specs-list", start: "top 80%" },
      });

      // Image
      gsap.fromTo(".specs-image",
        { clipPath: "inset(0 0 100% 0)", opacity: 1 },
        {
          clipPath: "inset(0 0 0% 0)", duration: 1.4, ease: "expo.inOut",
          scrollTrigger: { trigger: ".specs-image", start: "top 80%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="specs" ref={sectionRef} className="relative py-32 md:py-40 bg-[#020205] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_0%,rgba(0,200,255,0.04),transparent)]" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-[10px] text-teal/50 tracking-[0.3em] uppercase">06 / Specifications</span>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-teal/20 to-transparent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left: image */}
          <div className="specs-image relative aspect-square rounded-2xl overflow-hidden max-w-md mx-auto lg:max-w-none">
            <Image
              src="/WhatsApp Image 2026-04-17 at 10.36.27 PM.jpeg"
              alt="NeuroVault technical specifications"
              fill
              className="object-cover product-glow"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

            {/* Dimension markers */}
            <div className="absolute bottom-6 left-6 right-6 flex justify-between font-mono text-[9px] text-teal/60 tracking-widest">
              <span>W: 42mm</span>
              <span>H: 18mm</span>
              <span>D: 8mm</span>
            </div>
            {/* Corner marks */}
            <div className="absolute top-5 left-5 w-6 h-6 border-t border-l border-teal/30" />
            <div className="absolute top-5 right-5 w-6 h-6 border-t border-r border-teal/30" />
            <div className="absolute bottom-14 left-5 w-6 h-6 border-b border-l border-teal/30" />
            <div className="absolute bottom-14 right-5 w-6 h-6 border-b border-r border-teal/30" />
          </div>

          {/* Right: specs */}
          <div>
            <h2 className="specs-heading font-syncopate font-bold text-4xl md:text-5xl text-white leading-tight mb-12">
              DEVICE<br /><span className="text-gradient-teal">SCHEMA</span>
            </h2>

            <div className="specs-list space-y-0">
              {SPECS.map((spec, i) => (
                <div
                  key={i}
                  className="spec-row flex items-baseline justify-between py-4 border-b border-white/5 group hover:border-teal/20 transition-colors"
                >
                  <span className="font-mono text-[10px] text-white/30 tracking-widest uppercase">{spec.label}</span>
                  <div className="text-right">
                    <span className={`font-syncopate text-sm tracking-wide ${spec.accent ? `text-${spec.accent}` : "text-white"}`}>
                      {spec.value}
                    </span>
                    {spec.note && (
                      <span className="block font-mono text-[9px] text-white/20 mt-0.5 tracking-widest">{spec.note}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
