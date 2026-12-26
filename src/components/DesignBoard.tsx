"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/content";

type Box = { x: number; y: number; w: number; h: number };
type Pick = { box: Box; tag: string };

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const find = (name: string) =>
  [...document.querySelectorAll<HTMLElement>(`[data-el="${name}"]`)].find((el) => el.offsetParent || el.offsetWidth);

/** The outline, handles, size and guide lines you get when you pick something in a design tool. */
function Selection({ pick, live }: { pick: Pick; live?: boolean }) {
  const { x, y, w, h } = pick.box;
  const tone = live ? "border-accent" : "border-[#FF5FA8]";
  const guide = live ? "border-[#FF5FA8]" : "border-[#FF5FA8]/50";
  return (
    <div className="board-pick">
      {[x, x + w].map((left) => (
        <span key={`v${left}`} className={`absolute inset-y-0 border-l border-dashed ${guide}`} style={{ left }} />
      ))}
      {[y, y + h].map((top) => (
        <span key={`h${top}`} className={`absolute inset-x-0 border-t border-dashed ${guide}`} style={{ top }} />
      ))}
      <span className={`absolute border-[1.5px] ${tone}`} style={{ left: x, top: y, width: w, height: h }}>
        {live &&
          ["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-right-1 -bottom-1"].map((at) => (
            <i key={at} className={`absolute size-2 border-[1.5px] border-accent bg-white ${at}`} />
          ))}
        <b
          className={`absolute top-full left-1/2 mt-1.5 -translate-x-1/2 px-1.5 py-0.5 text-xs font-medium tracking-normal whitespace-nowrap ${
            live ? "bg-accent text-white" : "bg-[#FF5FA8] text-ink"
          }`}
        >
          {pick.tag}
        </b>
      </span>
    </div>
  );
}

/**
 * The first screen is an open design file. The Designer picks things up, nudges
 * them and puts them back, while visitors get the same guides on whatever they hover.
 */
export function DesignBoard({ children }: { children: ReactNode }) {
  const board = useRef<HTMLElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [pick, setPick] = useState<Pick | null>(null);
  const [hover, setHover] = useState<Pick | null>(null);
  const [says, setSays] = useState("");

  const measure = (el: HTMLElement, note?: string): Pick | null => {
    if (!board.current) return null;
    const b = board.current.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return {
      box: { x: r.left - b.left - 6, y: r.top - b.top - 4, w: r.width + 12, h: r.height + 8 },
      tag: note ?? `${Math.round(r.width)} × ${Math.round(r.height)}`,
    };
  };

  useEffect(() => {
    const hand = cursor.current;
    if (reduced || !hand) return;
    let stopped = false;
    const running = new Set<{ stop: () => void }>();
    const at = { x: 40, y: 260 };
    // Only works while the first screen is what people are looking at
    const watched = () => !document.hidden && window.scrollY < 60 && !document.querySelector("dialog[open]");

    const go = async (x: number, y: number, duration = 0.9) => {
      const run = animate(hand, { x, y }, { duration, ease: [0.45, 0, 0.15, 1] });
      running.add(run);
      await run;
      running.delete(run);
      Object.assign(at, { x, y });
    };

    (async () => {
      await wait(document.documentElement.dataset.intro === undefined ? 1500 : 2700);
      hand.style.opacity = "1";
      for (let i = 0; !stopped; i = (i + 1) % site.designer.length) {
        while (!stopped && !watched()) await wait(400);
        const step = site.designer[i];
        const el = find(step.on);
        const start = el && measure(el);
        if (stopped) return;
        if (!el || !start) {
          await wait(300);
          continue;
        }
        const { x, y, w, h } = start.box;
        const room = (board.current?.clientWidth ?? 0) - 110;
        await go(Math.min(x + w - 6, room), y + h - 6);
        if (stopped) return;
        if (!watched()) continue;
        setPick(start);
        setSays(step.says);
        await wait(650);

        // Take it for a little walk, then let it snap home
        const [dx, dy, scale] = step.move;
        const pull = animate(el, { x: dx, y: dy, scale }, { duration: 0.75, ease: [0.3, 0, 0.2, 1], onUpdate: () => !stopped && setPick(measure(el, step.note)) });
        running.add(pull);
        await Promise.all([pull, go(Math.min(at.x + dx + (w * (scale - 1)) / 2, room + 20), at.y + dy + (h * (scale - 1)) / 2, 0.75)]);
        running.delete(pull);
        await wait(550);
        const home = animate(el, { x: 0, y: 0, scale: 1 }, { type: "spring", stiffness: 320, damping: 20, onUpdate: () => !stopped && setPick(measure(el)) });
        running.add(home);
        await Promise.all([home, go(at.x - dx - (w * (scale - 1)) / 2, at.y - dy - (h * (scale - 1)) / 2, 0.4)]);
        running.delete(home);
        el.style.transform = "";
        if (stopped) return;
        await wait(900);
        setPick(null);
        setSays("");
        await wait(500);
      }
    })();

    const away = () => window.scrollY > 60 && (setPick(null), setSays(""), setHover(null));
    window.addEventListener("scroll", away, { passive: true });
    return () => {
      stopped = true;
      running.forEach((r) => r.stop());
      site.designer.forEach((s) => find(s.on)?.style.removeProperty("transform"));
      window.removeEventListener("scroll", away);
    };
  }, [reduced]);

  return (
    <section
      ref={board}
      onPointerOver={(event) => {
        if (event.pointerType !== "mouse" || reduced) return;
        const el = (event.target as Element).closest<HTMLElement>("[data-el]");
        setHover(el ? measure(el) : null);
      }}
      onPointerLeave={() => setHover(null)}
      className="relative isolate flex w-full grow flex-col items-center justify-center overflow-clip px-5 pt-26 pb-3 sm:pt-32 sm:pb-10 text-center"
    >
      <div aria-hidden className={`canvas-dots board-dots pointer-events-none absolute inset-0 -z-10 transition-opacity duration-700 ${pick || hover ? "opacity-100" : "opacity-35"}`} />
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20">
        {hover && !pick && <Selection pick={hover} />}
        {pick && <Selection pick={pick} live />}
        <div ref={cursor} className="absolute top-0 left-0 flex items-start opacity-0 transition-opacity duration-500" style={{ transform: "translate(40px, 260px)" }}>
          <svg viewBox="0 0 100 100" className="size-6.5 shrink-0">
            <path d="M22 12L82 46L54 54L42 84Z" fill="#5B3DF5" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
          </svg>
          <span className="mt-5 bg-[#5B3DF5] px-2.5 py-1 text-left text-base font-medium whitespace-nowrap text-white">
            Designer
            {says && <em className="block text-sm font-normal not-italic max-sm:hidden">{says}</em>}
          </span>
        </div>
      </div>
    </section>
  );
}
