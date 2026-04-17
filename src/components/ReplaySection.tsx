"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

export default function ReplaySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Large heading scrub reveal
      gsap.fromTo(".replay-heading",
        { xPercent: -8, opacity: 0 },
        {
          xPercent: 0, opacity: 1, duration: 1.4, ease: "expo.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );

      // Data panels
      gsap.from(".replay-panel", {
        opacity: 0, y: 50, duration: 0.9, stagger: 0.2, ease: "power3.out",
        scrollTrigger: { trigger: ".replay-panels", start: "top 80%" },
      });

      // Product image reveal with a horizontal wipe
      gsap.fromTo(".replay-image-wrap",
        { clipPath: "inset(0 100% 0 0)", opacity: 1 },
        {
          clipPath: "inset(0 0% 0 0)", duration: 1.4, ease: "expo.inOut",
          scrollTrigger: { trigger: ".replay-image-wrap", start: "top 75%" },
        }
      );

      // Waveform bars grow on enter
      ScrollTrigger.create({
        trigger: ".replay-wave",
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.from(".wave-bar", {
            scaleY: 0,
            duration: 0.6,
            stagger: { each: 0.02, from: "center" },
            ease: "power2.out",
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const waveBars = Array.from({ length: 52 }, (_, i) => {
    const heights = [0.2, 0.3, 0.5, 0.8, 1, 0.7, 0.4, 0.6, 0.9, 1, 0.8, 0.5, 0.3, 0.4, 0.7, 1, 0.9, 0.6, 0.4, 0.2,
      0.3, 0.5, 0.9, 0.7, 0.4, 0.3, 0.6, 0.8, 0.5, 0.3, 0.2, 0.4, 0.6, 0.9, 0.7, 0.5, 0.3, 0.4, 0.8, 1, 0.7, 0.5,
      0.3, 0.2, 0.4, 0.6, 0.8, 0.6, 0.4, 0.3, 0.2, 0.1];
    return heights[i] || 0.3;
  });

  return (
    <section id="replay" ref={sectionRef} className="relative py-32 md:py-40 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_100%_50%,rgba(123,79,255,0.08),transparent)]" />
      <div className="absolute inset-0 grid-pattern opacity-15" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-[10px] text-violet/60 tracking-[0.3em] uppercase">03 / Replay</span>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-violet/30 to-transparent" />
        </div>

        {/* ── Giant heading ── */}
        <div className="overflow-hidden mb-16">
          <h2 className="replay-heading font-syncopate font-bold text-6xl md:text-8xl lg:text-[10vw] text-white leading-[0.9] tracking-tight">
            CLOSE<br />
            <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.2)", color: "transparent" }}>YOUR EYES.</span><br />
            <span className="text-gradient-teal">RELIVE.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-16 items-center">

          {/* Left: data panels */}
          <div className="replay-panels space-y-4 order-2 lg:order-1">
            <p className="replay-panel font-sans font-light text-white/50 text-lg leading-relaxed mb-8">
              Neural-fidelity recall reconstructs the complete sensory context of any archived moment — sight, sound, spatial awareness, and emotional resonance — delivered through gentle induction.
            </p>

            {[
              { label: "Visual Fidelity", val: "8K Neural", progress: 96 },
              { label: "Emotional Resonance", val: "98.2%", progress: 98 },
              { label: "Spatial Depth", val: "360° + 3D", progress: 87 },
            ].map(stat => (
              <div key={stat.label} className="replay-panel glass rounded-xl p-5">
                <div className="flex justify-between font-mono text-[10px] tracking-widest mb-3">
                  <span className="text-white/40 uppercase">{stat.label}</span>
                  <span className="text-teal">{stat.val}</span>
                </div>
                <div className="h-[2px] bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-violet to-teal rounded-full"
                    style={{ width: `${stat.progress}%`, boxShadow: "0 0 6px rgba(0,200,255,0.6)" }}
                  />
                </div>
              </div>
            ))}

            {/* Waveform */}
            <div className="replay-panel glass rounded-xl p-5">
              <div className="font-mono text-[10px] text-white/30 tracking-widest mb-4 uppercase">Neural Signal · Live</div>
              <div className="replay-wave flex items-center gap-[2px] h-12">
                {waveBars.map((h, i) => (
                  <div
                    key={i}
                    className="wave-bar flex-1 rounded-full origin-center"
                    style={{
                      height: `${h * 100}%`,
                      background: i < 26
                        ? `rgba(123,79,255,${0.4 + h * 0.6})`
                        : `rgba(0,200,255,${0.4 + h * 0.6})`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: product image */}
          <div className="order-1 lg:order-2 replay-image-wrap relative rounded-2xl overflow-hidden aspect-[3/4] max-w-md mx-auto lg:max-w-none">
            <Image
              src="/WhatsApp Image 2026-04-17 at 10.36.29 PM.jpeg"
              alt="NeuroVault worn — replay mode"
              fill
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-violet/15 to-transparent mix-blend-screen" />

            {/* HUD overlay */}
            <div className="absolute inset-4 border border-white/5 rounded-xl scanlines" />
            <div className="absolute top-6 left-6 font-mono text-[9px] text-violet/70 tracking-widest">
              REPLAY · MODE ACTIVE<br />
              <span className="text-white/20">MEM_ID: NV·2031·1204</span>
            </div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="font-mono text-[9px] text-white/40 tracking-widest mb-2">PLAYBACK POSITION</div>
              <div className="h-[1px] bg-white/10 rounded-full">
                <div className="h-full w-[38%] bg-gradient-to-r from-violet to-teal rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
