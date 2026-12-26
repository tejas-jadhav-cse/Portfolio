"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/content";
import { NameTag } from "./RoleCursor";

type Box = { x: number; y: number; w: number; h: number };
type Pick = { box: Box; tag: string };

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const find = (name: string) =>
  [...document.querySelectorAll<HTMLElement>(`[data-el="${name}"]`)].find((el) => el.offsetParent || el.offsetWidth);

/** The outline, handles, size and guide lines you get when you pick something in a design tool. */
function Selection({ pick, live }: { pick: Pick; live?: boolean }) {
  const { x, y, w, h } = pick.box;
  const guide = live ? "border-[#FF5FA8]" : "border-[#FF5FA8]/50";
  return (
    <div className="board-pick">
      {[x, x + w].map((left, i) => (
        <span key={i} className={`absolute inset-y-0 border-l border-dashed ${guide}`} style={{ left }} />
      ))}
      {[y, y + h].map((top, i) => (
        <span key={i} className={`absolute inset-x-0 border-t border-dashed ${guide}`} style={{ top }} />
      ))}
      <span className={`absolute border-[1.5px] ${live ? "border-accent" : "border-[#FF5FA8]"}`} style={{ left: x, top: y, width: w, height: h }}>
        {live &&
          ["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-right-1 -bottom-1"].map((at) => (
            <i key={at} className={`absolute size-2 border-[1.5px] border-accent bg-white ${at}`} />
          ))}
        <b
          className={`absolute top-full left-1/2 mt-1.5 -translate-x-1/2 rounded px-1.5 py-0.5 text-xs font-medium tracking-normal whitespace-nowrap ${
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
 * The first screen is an open design file, and somebody left it slightly crooked
 * (the .uneven rules in globals.css). The Designer straightens it, piece by piece,
 * then rests. Visitors get the same guides on whatever they hover.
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
    const at = { x: 40, y: 260 };
    let run: ReturnType<typeof animate> | undefined;
    const watched = () => !document.hidden && window.scrollY < 60 && !document.querySelector("dialog[open]");
    const go = async (x: number, y: number, duration: number) => {
      run = animate(hand, { x, y }, { duration, ease: [0.45, 0, 0.15, 1] });
      await run;
      Object.assign(at, { x, y });
    };
    const corner = (p: Pick) => ({
      x: Math.min(p.box.x + p.box.w - 6, (board.current?.clientWidth ?? 0) - 110),
      y: p.box.y + p.box.h - 6,
    });

    (async () => {
      await wait(document.documentElement.dataset.intro === undefined ? 1300 : 2500);
      if (stopped) return;
      hand.style.opacity = "1";
      setSays(site.designer.arrives);
      await wait(900);
      for (const step of site.designer.fixes) {
        while (!stopped && !watched()) await wait(300);
        const el = find(step.on);
        const start = el && measure(el, step.note);
        if (stopped) return;
        if (!el || !start) continue;
        const from = corner(start);
        await go(from.x, from.y, 0.65);
        if (stopped) return;
        setPick(start);
        setSays(step.says);
        await wait(380);
        // Pull it straight. The crookedness lives in translate and rotate, so transform stays free
        const now = getComputedStyle(el);
        const fix = el.animate(
          [
            { translate: now.translate, rotate: now.rotate, scale: now.scale },
            { translate: "0px -5px", rotate: "0.5deg", scale: "1.02", offset: 0.7 },
            { translate: "0px 0px", rotate: "0deg", scale: "1" },
          ],
          { duration: 720, easing: "cubic-bezier(0.3, 0, 0.2, 1)", fill: "forwards" },
        );
        const follow = () => {
          if (stopped || fix.playState !== "running") return;
          const p = measure(el, step.note);
          setPick(p);
          if (p) {
            const c = corner(p);
            hand.style.transform = `translate(${c.x}px, ${c.y}px)`;
            Object.assign(at, c);
          }
          requestAnimationFrame(follow);
        };
        requestAnimationFrame(follow);
        await fix.finished.catch(() => {});
        if (stopped) return;
        el.classList.add("even");
        fix.cancel();
        setPick(measure(el));
        await wait(520);
        setPick(null);
      }
      if (stopped) return;
      // Everything is straight: step back and admire it
      board.current?.setAttribute("data-tidy", "");
      setSays(site.designer.done);
      const head = find("headline");
      const last = head && measure(head);
      if (last) await go(Math.min(last.box.x + last.box.w + 24, (board.current?.clientWidth ?? 0) - 120), Math.max(120, last.box.y + 30), 0.9);
      await wait(2600);
      if (!stopped) setSays("");
    })();

    // The menu follows people down the page, so it should not stay crooked
    const away = () => {
      if (window.scrollY < 60) return;
      setHover(null);
      find("tabs")?.classList.add("even");
    };
    window.addEventListener("scroll", away, { passive: true });
    return () => {
      stopped = true;
      run?.stop();
      window.removeEventListener("scroll", away);
    };
  }, [reduced]);

  return (
    <section
      ref={board}
      data-board
      onPointerOver={(event) => {
        if (event.pointerType !== "mouse" || reduced) return;
        const el = (event.target as Element).closest<HTMLElement>("[data-el]");
        setHover(el ? measure(el) : null);
      }}
      onPointerLeave={() => setHover(null)}
      className="relative isolate flex w-full grow flex-col items-center justify-center overflow-clip px-5 pt-26 pb-3 text-center sm:pt-32 sm:pb-10"
    >
      <div aria-hidden className={`canvas-dots board-dots pointer-events-none absolute inset-0 -z-10 transition-opacity duration-700 ${pick || hover ? "opacity-100" : "opacity-35"}`} />
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20">
        {hover && !pick && <Selection pick={hover} />}
        {pick && <Selection pick={pick} live />}
        <div ref={cursor} className="absolute top-0 left-0 opacity-0 transition-opacity duration-500" style={{ transform: "translate(40px, 260px)" }}>
          <NameTag fill="#5B3DF5" ink="#fff">
            Designer
            {says && <em className="block text-sm font-normal not-italic max-sm:hidden">{says}</em>}
          </NameTag>
        </div>
      </div>
    </section>
  );
}
