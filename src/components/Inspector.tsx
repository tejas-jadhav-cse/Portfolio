"use client";

import { useEffect, useState } from "react";
import { useTool } from "./tool-store";

type Info = {
  box: { top: number; left: number; width: number; height: number };
  tag: string;
  rows: [string, string][];
  colour: string;
  classes: string;
};

/** Turns any CSS colour, including color-mix results, into a hex code. */
function toHex(value: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return value;
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
  if (!a) return "none";
  return "#" + [r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("").toUpperCase();
}

function read(element: Element): Info {
  const style = getComputedStyle(element);
  const rect = element.getBoundingClientRect();
  const size = parseFloat(style.fontSize);
  const tracking = style.letterSpacing === "normal" ? 0 : parseFloat(style.letterSpacing) / size;
  const line = style.lineHeight === "normal" ? "auto" : (parseFloat(style.lineHeight) / size).toFixed(2);
  const radius = parseFloat(style.borderTopLeftRadius);
  return {
    box: { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
    tag: element.tagName.toLowerCase(),
    rows: [
      ["Size", `${Math.round(rect.width)} × ${Math.round(rect.height)}`],
      ["Font", style.fontFamily.split(",")[0].replace(/["']/g, "")],
      ["Type", `${Math.round(size)}px / ${line} / ${tracking.toFixed(3)}em`],
      ["Fill", toHex(style.backgroundColor)],
      ["Radius", radius > 999 ? "pill" : `${Math.round(radius || 0)}px`],
      ["Padding", `${style.paddingTop} ${style.paddingLeft}`],
    ],
    colour: toHex(style.color),
    classes: element.getAttribute("class") ?? "",
  };
}

/** Design-tool view of the live page: every value is read from the real elements. */
export function Inspector() {
  const tool = useTool();
  const [info, setInfo] = useState<Info | null>(null);

  useEffect(() => {
    if (tool !== "inspect") return;
    let selected: Element | null = null;
    let frame = 0;
    const ours = (t: EventTarget | null) => !(t instanceof Element) || t.closest("[data-tool-ui]");
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => selected && setInfo(read(selected)));
    };
    const select = (target: EventTarget | null) => {
      if (ours(target)) return;
      let element = target as Element;
      // Treat an icon as one thing, not as its individual paths
      element = element.closest("svg") ?? element;
      selected = element;
      update();
    };
    const onMove = (event: PointerEvent) => event.pointerType === "mouse" && select(event.target);
    // Clicking selects instead of following the link
    const onClick = (event: MouseEvent) => {
      if (ours(event.target)) return;
      event.preventDefault();
      event.stopPropagation();
      select(event.target);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("click", onClick, true);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      setInfo(null);
    };
  }, [tool]);

  if (tool !== "inspect") return null;

  return (
    <div data-tool-ui>
      {/* Layout grid */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-30 mx-auto grid max-w-6xl grid-cols-4 gap-4 px-5 sm:grid-cols-12 sm:px-8">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className={`h-full bg-accent/[0.045] ${i > 3 ? "hidden sm:block" : ""}`} />
        ))}
      </div>

      {info && (
        <>
          <div
            aria-hidden
            data-inspect-box
            className="pointer-events-none fixed z-[44] border border-accent bg-accent/5"
            style={info.box}
          >
            {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-right-1 -bottom-1"].map((at) => (
              <span key={at} className={`absolute size-2 border border-accent bg-white ${at}`} />
            ))}
            <span className="absolute -top-6 left-0 rounded bg-accent px-2 py-0.5 text-xs whitespace-nowrap text-white">
              {info.tag}
            </span>
          </div>

          <aside
            aria-label="Inspector"
            data-inspect-panel
            className="fixed inset-x-3 bottom-20 z-[46] rounded-3xl border border-line bg-white p-4 text-xs shadow-soft sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-72"
          >
            <p className="mb-2 flex justify-between text-sm">
              <span>&lt;{info.tag}&gt;</span>
              <span className="flex items-center gap-1.5 tabular-nums">
                <span className="size-3 rounded-full border border-line" style={{ background: info.colour }} />
                {info.colour}
              </span>
            </p>
            <dl className="grid grid-cols-[4.5rem_1fr] gap-y-1">
              {info.rows.map(([term, value]) => (
                <div key={term} className="contents">
                  <dt className="text-muted">{term}</dt>
                  <dd className="truncate tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            {info.classes && (
              <p className="mt-2 line-clamp-3 rounded-xl bg-[#f6f6f8] p-2 font-mono break-all">{info.classes}</p>
            )}
          </aside>
        </>
      )}
    </div>
  );
}
