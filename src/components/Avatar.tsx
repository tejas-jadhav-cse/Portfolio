"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Me. The eyes follow the pointer, and the headphones come off when somebody
 * is about to talk (see .phones in globals.css).
 */
export function Avatar({ className = "size-31" }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const eyes = useRef<SVGGElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const look = (event: PointerEvent) => {
      const box = svg.current?.getBoundingClientRect();
      if (!box || !eyes.current || box.bottom < 0 || box.top > innerHeight) return;
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const far = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, far / 160) * 3;
      eyes.current.style.transform = `translate(${(dx / far) * reach}px, ${(dy / far) * reach}px)`;
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, [reduced]);

  return (
    <span aria-hidden className={`avatar relative flex items-end justify-center rounded-full bg-[#f1f1f4] ${className}`}>
      <svg ref={svg} viewBox="-7.4 7.2 114.8 114.8" className="size-full overflow-visible" style={{ clipPath: "inset(-40% 0 0 0 round 0 0 50% 50%)" }}>
        <path d="M8 122C8 96 28 88 50 88S92 96 92 122Z" fill="#7C3AED" />
        <path d="M40 70H60V90Q50 100 40 90Z" fill="#B3764A" />
        <path d="M36 90Q50 106 64 90L70 96Q50 118 30 96Z" fill="#7C3AED" />
        <circle cx="25" cy="54" r="6" fill="#C98A5B" />
        <circle cx="75" cy="54" r="6" fill="#C98A5B" />
        <path d="M26 44C26 24 38 16 50 16S74 24 74 44V55C74 71 62 82 50 82S26 71 26 55Z" fill="#C98A5B" />
        <path d="M22 48C16 30 22 17 31 14L28 5L42 10L47 1L56 9L69 3L68 13C80 17 84 32 78 48C75 44 74 37 70 33C60 37 44 35 36 28C31 33 28 40 22 48Z" fill="#1B1822" />
        <g className="brows" fill="none" stroke="#1B1822" strokeWidth="3" strokeLinecap="round">
          <path d="M34 45Q39 42 44 45M56 45Q61 42 66 45" />
        </g>
        <g ref={eyes} className="eyes">
          <g className="i-blink">
            <ellipse cx="39" cy="53" rx="2.8" ry="4" fill="#17151C" />
            <ellipse cx="61" cy="53" rx="2.8" ry="4" fill="#17151C" />
          </g>
        </g>
        <path d="M49 57Q53 62 48 63" fill="none" stroke="#9A5F38" strokeWidth="2.4" strokeLinecap="round" />
        <path className="mouth" d="M41 69Q51 76 60 67" fill="none" stroke="#17151C" strokeWidth="3" strokeLinecap="round" />
        <g className="phones">
          <path d="M19 52V44C19 20 32 7 50 7S81 20 81 44V52" fill="none" stroke="#FFC531" strokeWidth="6" strokeLinecap="round" />
          <rect x="12" y="44" width="13" height="23" rx="6" fill="#F4502E" />
          <rect x="75" y="44" width="13" height="23" rx="6" fill="#F4502E" />
        </g>
      </svg>
    </span>
  );
}
