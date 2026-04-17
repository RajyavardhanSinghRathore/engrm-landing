"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function SectionDivider() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (lineRef.current) {
      const ctx = gsap.context(() => {
        gsap.to(lineRef.current, {
          scaleX: 1,
          scrollTrigger: {
            trigger: lineRef.current?.parentElement,
            start: "top 90%",
            end: "top 30%",
            scrub: true,
          },
        });
      });
      return () => ctx.revert();
    }
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-teal to-transparent origin-left scale-x-0 z-30 opacity-50 transition-all pointer-events-none" ref={lineRef}></div>
  );
}

