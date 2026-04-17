"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // ── Entry timeline ──
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl
        .from(".hero-badge", { opacity: 0, y: -20, duration: 0.8 }, 0.2)
        .from(".hero-h1-line", { opacity: 0, y: 80, duration: 1.2, stagger: 0.1 }, 0.4)
        .from(".hero-sub", { opacity: 0, y: 30, duration: 1 }, 0.9)
        .from(".hero-cta-btn", { opacity: 0, y: 20, duration: 0.7, stagger: 0.12 }, 1.0)
        .from(".hero-stat", { opacity: 0, y: 12, duration: 0.6, stagger: 0.1 }, 1.1)
        .from(".hero-product", { opacity: 0, scale: 0.88, duration: 1.6, ease: "power3.out" }, 0.6);

      // ── Parallax on scroll ──
      gsap.to(".hero-product", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 1.2 },
      });
      gsap.to(".hero-text-layer", {
        yPercent: 10,
        opacity: 0.1,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "80% top", scrub: 1 },
      });
    }, heroRef);

    // ── Neural canvas ──
    const canvas = canvasRef.current;
    if (!canvas) return;
    const c = canvas.getContext("2d");
    if (!c) return;
    let id: number;
    let nodes: { x:number; y:number; vx:number; vy:number; r:number; color:string }[] = [];
    let mX = 0, mY = 0;
    const N = () => window.innerWidth < 768 ? 55 : 110;

    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
    const init = () => {
      nodes = Array.from({ length: N() }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 1.2 + 0.4,
        color: Math.random() < 0.07 ? "#7B4FFF" : "#00c8ff",
      }));
    };

    window.addEventListener("resize", () => { resize(); init(); });
    resize(); init();
    heroRef.current?.addEventListener("mousemove", (e: MouseEvent) => { mX = e.clientX; mY = e.clientY; });

    const draw = () => {
      c.clearRect(0, 0, canvas.width, canvas.height);
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
        const dx = mX - n.x, dy = mY - n.y, d = Math.hypot(dx, dy);
        if (d < 90) { n.x -= dx * 0.018; n.y -= dy * 0.018; }
        c.beginPath();
        c.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        c.fillStyle = n.color; c.fill();
      });
      nodes.forEach((a, i) => nodes.slice(i + 1).forEach(b => {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) {
          c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y);
          c.strokeStyle = `rgba(0,200,255,${(1 - d / 120) * 0.3})`;
          c.lineWidth = 0.4; c.stroke();
        }
      }));
      id = requestAnimationFrame(draw);
    };
    draw();

    ScrollTrigger.create({
      trigger: heroRef.current, start: "top top", end: "bottom top",
      onLeave: () => cancelAnimationFrame(id),
      onEnterBack: () => draw(),
    });

    return () => { ctx.revert(); cancelAnimationFrame(id); };
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative h-[100dvh] w-full overflow-hidden bg-black flex items-center"
    >
      {/* Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 opacity-60 mix-blend-screen pointer-events-none" />

      {/* Grid */}
      <div className="absolute inset-0 grid-pattern opacity-30 z-0" />

      {/* Gradient vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_50%,transparent_20%,black_80%)] z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black z-0" />

      {/* ── Product image — RIGHT behind text ── */}
      <div className="hero-product absolute right-0 top-0 h-full w-full md:w-[60%] flex items-center justify-end pr-0 z-10 pointer-events-none">
        <div className="relative w-full h-full">
          <Image
            src="/WhatsApp Image 2026-04-17 at 10.36.27 PM.jpeg"
            alt="NeuroVault Device"
            fill
            className="object-cover object-center product-glow-hero opacity-80"
            priority
          />
          {/* HUD overlay rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 rounded-full border border-teal/10 pulse-ring absolute" />
            <div className="w-80 h-80 rounded-full border border-teal/5 pulse-ring absolute" style={{ animationDelay: "0.7s" }} />
          </div>
          {/* HUD corner markers */}
          <div className="absolute top-10 left-10 w-8 h-8 border-t border-l border-teal/40" />
          <div className="absolute top-10 right-10 w-8 h-8 border-t border-r border-teal/40" />
          <div className="absolute bottom-10 left-10 w-8 h-8 border-b border-l border-teal/40" />
          <div className="absolute bottom-10 right-10 w-8 h-8 border-b border-r border-teal/40" />
          {/* Scan label */}
          <div className="absolute top-14 right-14 font-mono text-[9px] text-teal/60 tracking-widest hidden lg:block">
            NV·ARC·001<br />
            <span className="text-teal/30">[ SCANNING ]</span>
          </div>
        </div>
      </div>

      {/* ── Text layer ── */}
      <div className="hero-text-layer relative z-20 max-w-7xl mx-auto px-6 w-full flex flex-col justify-center mt-20">
        {/* Badge */}
        <div className="hero-badge inline-flex items-center gap-3 mb-10 w-max">
          <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse shadow-[0_0_8px_var(--color-teal)]" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-teal/80 uppercase">Neural Interface · Gen 1 · 2031</span>
        </div>

        {/* Heading */}
        <h1 className="font-syncopate font-bold leading-[0.95] tracking-tight mb-8 overflow-hidden">
          <div className="hero-h1-line block text-[14vw] md:text-[9vw] lg:text-[8vw] text-white">NEURO</div>
          <div className="hero-h1-line block text-[14vw] md:text-[9vw] lg:text-[8vw] text-gradient-teal">VAULT</div>
        </h1>

        {/* Sub */}
        <p className="hero-sub font-sans font-light text-base md:text-lg text-white/50 max-w-sm mb-12 leading-relaxed tracking-wide">
          Neural memory capture, encrypted and permanent. Worn invisibly. Recalled instantly.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <Link
            href="#waitlist"
            className="hero-cta-btn group relative overflow-hidden px-8 py-4 bg-teal text-black font-syncopate font-bold text-[11px] tracking-widest hover:shadow-[0_0_40px_rgba(0,200,255,0.4)] transition-shadow duration-300"
          >
            <span className="relative z-10">Request Access</span>
            <div className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300" />
          </Link>
          <Link
            href="#capture"
            className="hero-cta-btn px-8 py-4 border border-white/10 font-syncopate text-[11px] tracking-widest text-white/60 hover:border-teal/50 hover:text-white transition-all duration-300"
          >
            Explore Technology
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-8">
          {[
            { v: "0.3ms", l: "Latency" },
            { v: "256-bit", l: "Encryption" },
            { v: "72 hr", l: "Battery" },
            { v: "4.2g", l: "Weight" },
          ].map(s => (
            <div key={s.l} className="hero-stat">
              <div className="font-syncopate text-xl text-white font-bold">{s.v}</div>
              <div className="font-mono text-[9px] text-teal/60 tracking-widest mt-1 uppercase">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 opacity-40">
        <span className="font-mono text-[8px] tracking-[0.3em] text-teal">SCROLL</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-teal to-transparent overflow-hidden">
          <div className="w-full h-5 bg-teal translate-y-[-100%] animate-[slide-down_1.5s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
}
