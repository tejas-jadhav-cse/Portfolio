"use client";

import { useState } from "react";
import { site } from "@/content";

/** The Cook, where the Cook should be. Poke the pot to look inside. */
export function Kitchen({ className = "" }: { className?: string }) {
  const [line, setLine] = useState(0);
  const lines = site.kitchen;

  return (
    <button
      type="button"
      aria-label={`The Cook at the stove says: ${lines[line]}`}
      data-cursor="Smells good?"
      onClick={() => setLine((n) => (n + 1) % lines.length)}
      className={`kitchen group ${className}`}
    >
      <span
        key={line}
        aria-hidden
        className="pop absolute right-[62%] bottom-[82%] w-max max-w-44 rounded-2xl rounded-br-sm bg-[#FFE1DA] px-3 py-1.5 text-left text-[0.95rem] leading-tight max-lg:hidden"
      >
        {lines[line]}
      </span>
      <svg viewBox="0 0 200 190" aria-hidden className="w-full overflow-visible">
        <path className="i-steam" d="M78 38q-9-9 0-19M100 34q-9-9 0-18M122 38q-9-9 0-19" fill="none" stroke="#C9C5D2" strokeWidth="5" strokeLinecap="round" />
        <g className="lid">
          <path d="M58 72Q100 30 142 72Z" fill="#F4502E" />
          <circle cx="100" cy="48" r="7" fill="#FFC531" />
        </g>
        <g className="simmer">
          <path d="M48 76H152L144 118Q142 128 130 128H70Q58 128 56 118Z" fill="#FFB906" />
          <path d="M40 70H160V82H40Z" fill="#FFD75E" />
          <g fill="#17151C">
            <ellipse cx="87" cy="100" rx="3.5" ry="5" />
            <ellipse cx="113" cy="100" rx="3.5" ry="5" />
          </g>
          <path d="M94 108Q100 114 106 108" fill="none" stroke="#17151C" strokeWidth="3" strokeLinecap="round" />
          <circle cx="78" cy="108" r="5" fill="#FF8FA0" opacity=".7" />
          <circle cx="122" cy="108" r="5" fill="#FF8FA0" opacity=".7" />
        </g>
        <g className="flames" fill="#3D8BFF">
          <path d="M76 142Q70 134 78 127Q86 134 80 142Z" />
          <path d="M97 142Q91 132 100 125Q109 132 103 142Z" />
          <path d="M120 142Q114 134 122 127Q130 134 124 142Z" />
        </g>
        <rect x="22" y="142" width="156" height="44" rx="12" fill="#2B2833" />
        <rect x="22" y="142" width="156" height="10" rx="5" fill="#45404F" />
        <circle cx="52" cy="169" r="8" fill="#FF5FA8" />
        <circle cx="76" cy="169" r="8" fill="#FFC531" />
        <rect x="112" y="161" width="48" height="15" rx="4" fill="#7BE4FF" />
      </svg>
      <span aria-hidden className="cook absolute top-[4%] left-[66%] flex items-start">
        <svg viewBox="0 0 100 100" className="size-6.5 shrink-0">
          <path d="M22 12L82 46L54 54L42 84Z" fill="#F4502E" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
        </svg>
        <span className="mt-5 bg-[#F4502E] px-2.5 py-1 text-base font-medium">Cook</span>
      </span>
    </button>
  );
}
