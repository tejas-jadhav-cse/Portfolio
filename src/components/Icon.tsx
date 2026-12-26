import type { ReactNode, SVGProps } from "react";

/* The small drawings from the design. Parts with a class name can move (see globals.css). */
const ink = "#17151C";
const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

const icons = {
  headphones: (
    <g className="i-headphones">
      <path d="M18 62V50a32 32 0 0 1 64 0V62" stroke={ink} strokeWidth="8" {...line} />
      <path d="M10 56h16v32H16q-6 0-6-6z" fill="#7C3AED" />
      <path d="M90 56H74v32H84q6 0 6-6z" fill="#7C3AED" />
    </g>
  ),
  laptop: (
    <>
      <path d="M18 18H82V66H18Z" fill="#2B2833" />
      <path className="i-screen" d="M24 24H76V60H24Z" fill="#7BE4FF" />
      <path d="M8 68H92L86 80H14Z" fill="#D9D6E0" />
    </>
  ),
  door: (
    <>
      <path d="M22 8H78V94H22Z" fill="#3A2A1A" />
      <g className="i-door">
        <path d="M22 8L62 18V100L22 94Z" fill="#FF7A1A" />
        <circle cx="54" cy="58" r="3.5" fill="#FFE9A8" />
      </g>
    </>
  ),
  mic: (
    <g transform="rotate(38 50 50)">
      <path d="M42 44H58L55 94H45Z" fill="#3A3644" />
      <path d="M32 26A18 18 0 0 1 68 26V34A18 18 0 0 1 32 34Z" fill="#FF5FA8" />
      <path d="M34 24H66M33 34H67M42 14V46M58 14V46" stroke={ink} strokeWidth="2" opacity=".45" {...line} />
      <path d="M34 44H66V51H34Z" fill="#FFC531" />
    </g>
  ),
  pot: (
    <>
      <path className="i-steam" d="M36 14q-6-6 0-12M52 12q-6-6 0-11M68 14q-6-6 0-12" stroke="#B9B4C2" strokeWidth="4" {...line} />
      <g className="i-lid">
        <path d="M22 44Q50 12 78 44Z" fill="#F4502E" />
        <circle cx="50" cy="26" r="5" fill="#FFC531" />
      </g>
      <path d="M14 48H86L79 82Q77 92 67 92H33Q23 92 21 82Z" fill="#FFB906" />
      <path d="M8 42H92V52H8Z" fill="#FFD75E" />
    </>
  ),
  ticket: (
    <g transform="rotate(-10 50 50)">
      <path d="M6 28H94V42A8 8 0 0 0 94 58V72H6V58A8 8 0 0 0 6 42Z" fill="#7C3AED" />
      <path d="M68 32V68" stroke="#fff" strokeWidth="3" strokeDasharray="1 8" {...line} />
      <path d="M37 36l4 9 10 1-8 6 3 10-9-5-9 5 3-10-8-6 10-1z" fill="#FFC531" />
    </g>
  ),
  star: <path className="i-spin" d="M50 4Q54 46 96 50Q54 54 50 96Q46 54 4 50Q46 46 50 4Z" fill="#FFC531" />,
  smile: (
    <>
      <circle cx="50" cy="50" r="43" fill="#FFC531" />
      <g className="i-blink">
        <ellipse cx="37" cy="40" rx="5" ry="8" fill={ink} />
        <ellipse cx="63" cy="40" rx="5" ry="8" fill={ink} />
      </g>
      <path d="M26 58Q50 86 74 58" stroke={ink} strokeWidth="5" {...line} />
    </>
  ),
  coin: (
    <g className="i-flip">
      <circle cx="50" cy="50" r="42" fill="#FFB906" />
      <circle cx="50" cy="50" r="33" fill="#FFD75E" />
      <path d="M36 32H64M36 45H64M38 32C60 30 60 56 38 56L58 74" stroke={ink} strokeWidth="6" {...line} />
    </g>
  ),
  heart: (
    <path className="i-beat" d="M50 88C10 58 8 34 22 22C34 12 46 20 50 32C54 20 66 12 78 22C92 34 90 58 50 88Z" fill="#FF5FA8" />
  ),
  cursor: <path d="M22 12L82 46L54 54L42 84Z" fill="#2F6BFF" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />,
  globe: (
    <>
      <circle cx="50" cy="50" r="42" fill="#3D8BFF" />
      <path d="M30 18Q44 14 54 22Q50 34 38 36Q34 46 24 44Q14 40 30 18Z" fill="#17C964" />
      <path d="M58 44Q74 40 82 52Q80 72 64 80Q54 72 58 44Z" fill="#17C964" />
      <path d="M34 62Q44 60 46 70Q42 80 34 78Z" fill="#17C964" />
    </>
  ),
  cube: (
    <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round">
      <path d="M50 6L74 18L36 38L12 26Z" fill="#FF5FA8" />
      <path d="M74 18L90 26L52 46L36 38Z" fill="#FFC531" />
      <path d="M12 26L36 38L36 62L12 50Z" fill="#2F6BFF" />
      <path d="M36 38L52 46L52 70L36 62Z" fill="#17C964" />
      <path d="M12 50L36 62L36 86L12 74Z" fill="#FF7A1A" />
      <path d="M36 62L52 70L52 94L36 86Z" fill="#fff" />
      <path d="M90 26L52 46L52 60L90 40Z" fill="#fff" />
      <path d="M90 40L52 60L52 94L90 74Z" fill="#F4502E" />
    </g>
  ),
  chocolate: (
    <g transform="rotate(-12 50 50)">
      <path d="M26 8H74V60H26Z" fill="#6B3A1E" />
      <path d="M50 8V52M26 26H74M26 43H74" stroke="#4A2612" strokeWidth="3" {...line} />
      <path d="M22 48L30 54L38 48L46 54L54 48L62 54L70 48L78 54V94H22Z" fill="#7C3AED" />
      <path d="M22 68H78V78H22Z" fill="#FFC531" />
    </g>
  ),
  rook: <path d="M24 12h13v11h7V12h12v11h7V12h13v24l-9 8v26l11 10v10H22V80l11-10V44l-9-8z" fill="#B79BFF" />,
  lock: (
    <>
      <path className="i-shackle" d="M32 46V32a18 18 0 0 1 36 0V46" stroke={ink} strokeWidth="9" {...line} />
      <path d="M20 44H80V90H20Z" fill="#2F6BFF" />
      <path d="M50 58a7 7 0 0 1 4 13l2 9H44l2-9a7 7 0 0 1 4-13z" fill="#fff" />
    </>
  ),
  carrom: (
    <>
      <rect x="8" y="8" width="84" height="84" rx="10" fill="#6B3A1E" />
      <rect x="17" y="17" width="66" height="66" rx="3" fill="#FFE2A8" />
      <circle cx="50" cy="50" r="17" stroke="#C98A3B" strokeWidth="2.5" fill="none" />
      <circle cx="43" cy="45" r="6.5" fill={ink} />
      <circle cx="57" cy="45" r="6.5" fill="#fff" stroke="#C98A3B" strokeWidth="1.5" />
      <circle cx="50" cy="57" r="6.5" fill="#F4502E" />
      <circle cx="22" cy="22" r="6" fill={ink} />
      <circle cx="78" cy="22" r="6" fill={ink} />
      <circle cx="22" cy="78" r="6" fill={ink} />
      <circle cx="78" cy="78" r="6" fill={ink} />
    </>
  ),
  rocket: (
    <g transform="rotate(40 50 50)">
      <path className="i-flame" d="M42 76Q50 100 58 76Z" fill="#FFC531" />
      <path d="M34 54L22 74L38 72ZM66 54L78 74L62 72Z" fill="#7C3AED" />
      <path d="M50 4Q72 26 66 76H34Q28 26 50 4Z" fill="#E9E6F2" />
      <path d="M50 4Q60 14 64 28H36Q40 14 50 4Z" fill="#F4502E" />
      <circle cx="50" cy="44" r="9" fill="#7BE4FF" stroke={ink} strokeWidth="4" />
    </g>
  ),
  ballot: (
    <>
      <path className="i-vote" d="M34 6H66V50H34Z" fill="#fff" stroke={ink} strokeWidth="4" strokeLinejoin="round" />
      <path className="i-vote" d="M42 26l6 6 11-12" stroke="#17C964" strokeWidth="6" {...line} />
      <path d="M10 44H90V92H10Z" fill="#7C3AED" />
      <path d="M26 44H74V52H26Z" fill={ink} />
      <path d="M36 72Q50 84 64 72" stroke="#fff" strokeWidth="5" {...line} />
    </>
  ),
  mail: (
    <>
      <rect x="8" y="20" width="84" height="60" rx="10" fill="#FFC531" />
      <path d="M14 30L50 56L86 30" stroke={ink} strokeWidth="6" {...line} />
    </>
  ),
  chat: (
    <>
      <path d="M50 10a40 38 0 1 1-18 72L12 90l6-20A40 38 0 0 1 50 10Z" fill="#17C964" />
      <path d="M34 42H66M34 56H56" stroke="#fff" strokeWidth="6" {...line} />
    </>
  ),
  calendar: (
    <>
      <rect x="12" y="16" width="76" height="74" rx="12" fill="#E9E6F2" />
      <path d="M12 28a12 12 0 0 1 12-12H76a12 12 0 0 1 12 12V40H12Z" fill="#F4502E" />
      <path d="M32 8V24M68 8V24" stroke={ink} strokeWidth="7" {...line} />
      <path d="M34 64l11 11 22-22" stroke={ink} strokeWidth="6" {...line} />
    </>
  ),
  paper: (
    <>
      <path d="M22 6H62L80 24V94H22Z" fill="#DDEBFF" />
      <path d="M62 6L80 24H62Z" fill="#2F6BFF" />
      <path d="M36 44H66M36 58H66M36 72H54" stroke="#2F6BFF" strokeWidth="6" {...line} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof icons;
export const isIcon = (name: string): name is IconName => name in icons;

export function Icon({ name, className = "size-7", ...rest }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={`shrink-0 overflow-visible ${className}`} {...rest}>
      {icons[name]}
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 12" width="18" aria-hidden className={`h-auto shrink-0 ${className}`} strokeWidth="1.5" stroke="currentColor" {...line}>
      <path d="M1 6H16M11.5 1.5L16 6L11.5 10.5" />
    </svg>
  );
}
