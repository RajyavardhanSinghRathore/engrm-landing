"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "CAPTURE", href: "#capture" },
  { label: "VAULT", href: "#vault" },
  { label: "REPLAY", href: "#replay" },
  { label: "RESTORE", href: "#restore" },
  { label: "SPECS", href: "#specs" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500`}>
      <div
        className={`max-w-7xl mx-auto px-6 py-4 flex items-center justify-between transition-all duration-500 ${
          scrolled ? "glass border-b border-white/5" : ""
        }`}
      >
        {/* Brand */}
        <Link
          href="#"
          className="font-syncopate font-bold text-sm tracking-[0.3em] text-white hover:text-teal transition-colors hover-trigger"
        >
          NEURO<span className="text-teal">VAULT</span>
        </Link>

        {/* Center links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <Link
              key={link.label}
              href={link.href}
              className="hover-trigger font-mono text-[10px] tracking-[0.2em] text-white/40 hover:text-teal px-5 py-2 transition-colors relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-5 right-5 h-[1px] bg-teal scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </Link>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <Link
            href="#waitlist"
            className="hover-trigger hidden sm:flex items-center gap-2 font-mono text-[10px] tracking-widest text-black bg-teal px-6 py-2.5 hover:bg-white transition-colors duration-300 group"
          >
            REQUEST ACCESS
            <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white hover-trigger p-1"
            aria-label="Toggle menu"
          >
            <div className="w-5 flex flex-col gap-[5px]">
              <span className={`block h-[1px] bg-current transition-all ${menuOpen ? "rotate-45 translate-y-[6px]" : ""}`} />
              <span className={`block h-[1px] bg-current transition-all ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-[1px] bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-[6px]" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass border-b border-white/5 px-6 py-6 flex flex-col gap-4">
          {NAV_LINKS.map(link => (
            <Link
              key={link.label}
              href={link.href}
              className="font-mono text-[11px] tracking-[0.2em] text-white/50 hover:text-teal transition-colors py-2 border-b border-white/5"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#waitlist"
            className="font-mono text-[11px] tracking-widest text-teal py-3 mt-2"
            onClick={() => setMenuOpen(false)}
          >
            REQUEST ACCESS →
          </Link>
        </div>
      )}
    </nav>
  );
}
