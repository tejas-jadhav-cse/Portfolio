"use client";

import { useLenis } from "lenis/react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content";
import { Eyebrow } from "./Eyebrow";
import { setTool } from "./tool-store";

const stages = ["think", "design", "build"] as const;
const labels = { think: "Listen", design: "Draw", build: "Build" };
const tones = [
  { name: "Violet", value: "#5B3DF5" },
  { name: "Blue", value: "#1F6BFF" },
  { name: "Tomato", value: "#D93A19" },
  { name: "Green", value: "#0B7A43" },
];
// Must match the .lab-track media query in globals.css
const PINNED = "(min-width: 768px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

const layer = (on: boolean) =>
  `transition-[opacity,transform] duration-500 ease-soft ${on ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`;

/**
 * One small component, seen three ways. Scrolling (or the tabs) moves from a
 * rough sketch, to the finished design, to the code. The controls are real, and
 * the colour you pick re-themes the whole site, the way a design token should.
 */
export function Lab() {
  const track = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const [stage, setStage] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [radius, setRadius] = useState(24);
  const [shadow, setShadow] = useState(true);
  const [tone, setTone] = useState(site.accent);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const current = stages[stage];
  const { card } = site.process;

  useEffect(() => {
    const query = window.matchMedia(PINNED);
    const update = () => setPinned(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (pinned) setStage(Math.min(2, Math.max(0, Math.floor(p * 3))));
  });

  function choose(index: number) {
    const el = track.current;
    if (!pinned || !el) return setStage(index);
    // While pinned, the tabs scroll to the matching part of the section
    const top = el.getBoundingClientRect().top + window.scrollY;
    const target = top + ((index + 0.5) / 3) * (el.offsetHeight - window.innerHeight);
    if (lenis) lenis.scrollTo(target);
    else window.scrollTo({ top: target });
  }

  function pickTone(value: string) {
    setTone(value);
    document.documentElement.style.setProperty("--accent", value);
  }

  const initials = site.name.split(" ").map((w) => w[0]).join("");

  return (
    <section ref={track} aria-labelledby="lab-title" className="lab-track">
      <div className="lab-stage mx-auto flex max-w-5xl flex-col justify-center px-5 py-28">
        <div className="text-center">
          <div className="lab-eyebrow mb-5">
            <Eyebrow from="headphones" to="laptop">
              Listen, draw, build
            </Eyebrow>
          </div>
          <h2 id="lab-title" className="title">
            One card, three of my jobs.
          </h2>

          <div role="group" aria-label="Stage" className="mt-6 inline-flex rounded-full border border-line p-1">
            {stages.map((name, i) => (
              <button
                key={name}
                type="button"
                aria-pressed={stage === i}
                onClick={() => choose(i)}
                className="relative rounded-full px-5 py-2 text-base sm:px-7"
              >
                {stage === i && (
                  <motion.span
                    layoutId="lab-tab"
                    className="absolute inset-0 bg-ink"
                    style={{ borderRadius: 999 }}
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className={`relative transition-colors duration-300 ${stage === i ? "text-white" : ""}`}>
                  {labels[name]}
                </span>
              </button>
            ))}
          </div>

          <p className="mx-auto mt-4 min-h-12 max-w-xl text-muted">{site.process[current].line}</p>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {/* The canvas */}
          <div className="lab-canvas canvas-dots relative flex h-[24rem] flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-line">
            <div className="lab-specimen relative mb-10 h-60 w-60">
              {/* Sketch */}
              <div
                aria-hidden
                className={`absolute inset-0 flex -rotate-2 flex-col items-center gap-3 rounded-3xl border-2 border-dashed border-ink/30 bg-white p-6 ${layer(current === "think")}`}
              >
                <span className="size-12 rounded-full border-2 border-dashed border-ink/30" />
                <span className="h-4 w-28 rounded-full bg-ink/15" />
                <span className="h-2 w-40 rounded-full bg-ink/10" />
                <span className="h-2 w-32 rounded-full bg-ink/10" />
                <span className="mt-auto grid h-11 w-full place-items-center rounded-full border-2 border-dashed border-ink/40 text-sm text-muted">
                  one action
                </span>
              </div>

              {/* Designed and built */}
              <div
                className={`absolute inset-0 flex flex-col items-center border border-line bg-white p-6 text-center ${layer(current !== "think")} ${shadow ? "shadow-soft" : ""}`}
                style={{ borderRadius: radius }}
              >
                <span
                  className="grid size-12 place-items-center rounded-full text-base text-white transition-colors duration-500"
                  style={{ background: tone }}
                >
                  {initials.toUpperCase()}
                </span>
                <p className="mt-3 text-xl tracking-[-0.03em]">{card.title}</p>
                <p className="mt-1 text-sm text-muted">{card.text}</p>
                <span
                  className="mt-auto grid h-11 w-full place-items-center text-base text-white transition-colors duration-500"
                  style={{ background: tone, borderRadius: radius }}
                >
                  {card.button}
                </span>
              </div>

              {/* Design annotations */}
              <div aria-hidden className={`pointer-events-none absolute -inset-2 border border-accent ${layer(current === "design")}`}>
                {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-right-1 -bottom-1"].map((at) => (
                  <span key={at} className={`absolute size-2 border border-accent bg-white ${at}`} />
                ))}
                <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded bg-accent px-2 py-0.5 text-xs whitespace-nowrap text-white">
                  240 × 240 · r{radius}
                </span>
                <span className="absolute -top-7 left-0 text-xs whitespace-nowrap text-accent">DM Sans 20 · -0.03em</span>
                <span className="absolute inset-2 border-[24px] border-accent/10" />
                <span className="absolute top-3.5 left-1/2 -translate-x-1/2 text-[0.65rem] text-accent">24</span>
              </div>
            </div>

            <div
              className={`absolute inset-x-0 bottom-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-3 text-sm ${layer(current !== "think")}`}
              inert={current === "think"}
            >
              <span className="flex gap-1.5">
                {tones.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    aria-label={`${t.name} accent for the whole site`}
                    aria-pressed={tone === t.value}
                    onClick={() => pickTone(t.value)}
                    className={`size-6 rounded-full border-2 border-white transition-transform duration-200 hover:scale-125 ${tone === t.value ? "outline-2 outline-ink" : ""}`}
                    style={{ background: t.value }}
                  />
                ))}
              </span>
              <label className="flex items-center gap-2">
                Radius
                <input
                  type="range"
                  min={0}
                  max={32}
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="w-24 accent-ink"
                />
              </label>
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={shadow} onChange={(e) => setShadow(e.target.checked)} className="accent-ink" />
                Shadow
              </label>
            </div>
          </div>

          {/* The side panel changes with the stage */}
          <div className="relative min-h-[22rem] overflow-hidden md:min-h-0 rounded-[2rem] border border-line">
            {/* Think: the questions asked first */}
            <ul className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6" aria-hidden={current !== "think"}>
              {site.process.think.notes.map((note, i) => (
                <li
                  key={note}
                  className={`w-full max-w-64 rounded-2xl p-4 text-base shadow-soft ${layer(current === "think")}`}
                  style={{
                    background: ["#FFF4C2", "#DDF3E8", "#FBE3F0"][i % 3],
                    rotate: `${[-3, 2, -1.5][i % 3]}deg`,
                    transitionDelay: current === "think" ? `${i * 90}ms` : "0ms",
                  }}
                >
                  {note}
                </li>
              ))}
            </ul>

            {/* Design: the decisions as tokens */}
            <dl
              className={`absolute inset-0 flex flex-col justify-center gap-0 p-6 text-base sm:p-8 ${layer(current === "design")}`}
              aria-hidden={current !== "design"}
            >
              {[
                ["Accent", tone],
                ["Type", "DM Sans, 20 / 1.3"],
                ["Spacing", "8 · 12 · 24"],
                ["Radius", `${radius}px`],
                ["Elevation", shadow ? "soft" : "flat"],
              ].map(([term, value]) => (
                <div key={term} className="flex items-center justify-between gap-4 border-b border-line py-3 last:border-0">
                  <dt className="text-muted">{term}</dt>
                  <dd className="flex items-center gap-2 tabular-nums">
                    {term === "Accent" && <span className="size-4 rounded-full" style={{ background: tone }} />}
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Build: the same thing, as code that follows the controls */}
            <pre
              className={`lab-code absolute inset-0 flex flex-col justify-center overflow-x-auto p-6 font-mono text-[0.8rem] leading-6 sm:p-8 ${layer(current === "build")}`}
              aria-hidden={current !== "build"}
              data-lab-code
            >
              <code>
                <Line>:root {"{"}</Line>
                <Line indent={1}>
                  --accent: <Value v={tone} />;
                </Line>
                <Line>{"}"}</Line>
                <Line> </Line>
                <Line>
                  &lt;Card radius={"{"}
                  <Value v={radius} />
                  {"}"} shadow={"{"}
                  <Value v={String(shadow)} />
                  {"}"}&gt;
                </Line>
                <Line indent={1}>&lt;Avatar /&gt;</Line>
                <Line indent={1}>
                  &lt;h3&gt;{card.title}&lt;/h3&gt;
                </Line>
                <Line indent={1}>&lt;Button color=&quot;var(--accent)&quot;&gt;</Line>
                <Line indent={2}>{card.button}</Line>
                <Line indent={1}>&lt;/Button&gt;</Line>
                <Line>&lt;/Card&gt;</Line>
              </code>
            </pre>
          </div>
        </div>

        <p className="lab-extra mt-5 text-center">
          <button
            type="button"
            data-tool-ui
            onClick={() => setTool("inspect")}
            className="text-base underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
          >
            Now inspect this whole page the same way
          </button>
        </p>
      </div>
    </section>
  );
}

function Line({ children, indent = 0 }: { children: React.ReactNode; indent?: number }) {
  return (
    <span className="block whitespace-pre" style={{ paddingLeft: `${indent * 2}ch` }}>
      {children}
    </span>
  );
}

/** A value in the code that flashes when a control changes it. */
function Value({ v }: { v: string | number }) {
  return (
    <span key={v} className="flash rounded px-0.5 text-accent">
      {v}
    </span>
  );
}
