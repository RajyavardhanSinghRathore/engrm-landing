"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

export default function RestoreSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Heading scrub slide
      gsap.fromTo(".restore-heading",
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 1.2, ease: "expo.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );

      // Counter
      ScrollTrigger.create({
        trigger: ".restore-counter",
        start: "top 70%",
        once: true,
        onEnter: () => {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: 847000,
            duration: 3,
            ease: "power3.out",
            onUpdate() {
              if (counterRef.current) {
                counterRef.current.textContent = Math.round(obj.val).toLocaleString();
              }
            },
          });
        },
      });

      // Timeline steps
      gsap.from(".restore-step", {
        opacity: 0, x: -30, duration: 0.8, stagger: 0.35, ease: "power2.out",
        scrollTrigger: { trigger: ".restore-timeline", start: "top 75%" },
      });

      // Image parallax
      gsap.fromTo(".restore-image",
        { scale: 1.1, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 1.5, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="restore" ref={sectionRef} className="relative py-32 md:py-40 bg-[#020205] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_60%_at_100%_50%,rgba(255,60,111,0.05),transparent)]" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-[10px] text-pink/50 tracking-[0.3em] uppercase">04 / Restore</span>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-pink/20 to-transparent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left */}
          <div className="space-y-12">
            <div className="restore-heading">
              <h2 className="font-syncopate font-bold text-5xl md:text-6xl lg:text-7xl leading-[0.92] text-white mb-6">
                WHAT WAS<br />
                <span className="text-pink" style={{ textShadow: "0 0 30px rgba(255,60,111,0.4)" }}>LOST.</span><br />
                FOUND.
              </h2>
              <p className="font-sans font-light text-white/50 text-lg leading-relaxed max-w-md">
                Neural pathfinding reconstructs degraded engram clusters. NeuroVault is the first device to receive FDA Breakthrough Device designation for memory restoration.
              </p>
            </div>

            {/* Counter */}
            <div className="restore-counter">
              <div className="font-syncopate text-6xl md:text-7xl font-bold text-white">
                <span ref={counterRef}>0</span>
                <span className="text-pink text-3xl ml-2">+</span>
              </div>
              <div className="font-mono text-[10px] text-white/30 tracking-[0.2em] mt-2 uppercase border-l-2 border-pink/50 pl-3">
                Memories restored · Phase III clinical trials
              </div>
            </div>

            {/* Timeline */}
            <div className="restore-timeline space-y-0 relative">
              <div className="absolute left-[7px] top-2 bottom-2 w-[1px] bg-white/5" />
              {[
                { title: "CONNECT", body: "Non-invasive temporal induction maps existing neural pathways in real-time.", color: "teal" },
                { title: "RECONSTRUCT", body: "Generative networks fill structural gaps and rebuild chronological sequence.", color: "violet" },
                { title: "RESTORE", body: "The complete memory is gently re-integrated into conscious awareness.", color: "pink" },
              ].map((step, i) => (
                <div key={i} className="restore-step relative pl-8 pb-10 last:pb-0">
                  <div className={`absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-${step.color} bg-black z-10 shadow-[0_0_10px] shadow-${step.color}/50`} />
                  <h4 className={`font-syncopate text-sm tracking-widest text-${step.color} mb-2`}>{step.title}</h4>
                  <p className="font-sans text-sm text-white/40 leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: product image */}
          <div className="restore-image relative rounded-2xl overflow-hidden aspect-[4/5] max-w-sm mx-auto lg:max-w-none">
            <Image
              src="/WhatsApp Image 2026-04-17 at 10.36.29 PM.jpeg"
              alt="NeuroVault restore mode"
              fill
              className="object-cover object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-pink/10 mix-blend-screen" />

            {/* Clinical badge */}
            <div className="absolute bottom-6 left-6 right-6 glass rounded-xl p-4">
              <div className="font-mono text-[9px] text-pink/70 tracking-widest mb-1">FDA DESIGNATION</div>
              <div className="font-syncopate text-white text-sm tracking-wide">BREAKTHROUGH DEVICE</div>
              <div className="font-mono text-[9px] text-white/30 mt-1">BDD-2029-NV-0141</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
