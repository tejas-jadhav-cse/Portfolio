import type { CSSProperties, ReactNode } from "react";

type Props = { items: ReactNode[]; reverse?: boolean; secondsPerItem?: number; className?: string };

/**
 * Seamless loop: the track holds two identical halves and moves by exactly
 * -50%. Each item carries its own right margin, so the seam is invisible.
 */
export function Marquee({ items, reverse = false, secondsPerItem = 3.5, className = "py-4" }: Props) {
  // Repeat short lists so one half is always wider than the screen.
  const repeats = Math.max(1, Math.ceil(16 / items.length));
  const half = Array.from({ length: repeats }, () => items).flat();

  return (
    <div
      className={`marquee ${reverse ? "marquee-reverse" : ""} ${className}`}
      style={{ "--duration": `${half.length * secondsPerItem}s` } as CSSProperties}
    >
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="marquee-half flex shrink-0 items-center" aria-hidden={copy === 1}>
            {half.map((item, i) => (
              <li
                key={i}
                aria-hidden={i >= items.length}
                className={`mr-4 shrink-0 ${i >= items.length ? "marquee-repeat" : ""}`}
              >
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
