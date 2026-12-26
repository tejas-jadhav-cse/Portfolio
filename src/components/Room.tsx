"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { site } from "@/content";
import { interrupt } from "./Interrupt";

const tones = ["#F4502E", "#5B3DF5", "#FFC531", "#17C964", "#FF5FA8", "#3D8BFF"];
const INK = "#0C0C10";

/** Steady "random" numbers, so the room looks the same on every visit. */
function dice(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

type Crowd = {
  step: number;
  x: Float32Array; // where each person sits
  y: Float32Array;
  fromX: Float32Array; // where they came from
  fromY: Float32Array;
  wait: Float32Array;
  size: Float32Array;
  pushX: Float32Array; // how far the pointer has moved them
  pushY: Float32Array;
};

/** Seats everyone in a grid that fills the section but leaves room for the words. */
function seat(width: number, height: number, words: DOMRect | null, people: number): Crowd {
  // A soft, rounded clearing around the words
  const clear = words && {
    x: words.left + words.width / 2,
    y: words.top + words.height / 2,
    w: words.width / 2 + 44,
    h: words.height / 2 + 40,
  };
  const free = (x: number, y: number) => !clear || ((x - clear.x) / clear.w) ** 4 + ((y - clear.y) / clear.h) ** 4 > 1;
  const fill = (step: number) => {
    const spots: number[] = [];
    for (let y = step / 2, row = 0; y < height; y += step * 0.88, row++)
      for (let x = row % 2 ? step : step / 2; x < width; x += step)
        if (free(x, y)) spots.push(x, y);
    return spots;
  };
  // Find the spacing that seats exactly this many
  let low = 2;
  let high = 80;
  for (let i = 0; i < 26; i++) {
    const mid = (low + high) / 2;
    if (fill(mid).length / 2 >= people) low = mid;
    else high = mid;
  }
  const step = low;
  const spots = fill(step);
  const roll = dice(7);
  // A few seats too many? Leave empty ones here and there, not a gap in the last row
  while (spots.length / 2 > people) spots.splice(Math.floor((roll() * spots.length) / 2) * 2, 2);
  const make = () => new Float32Array(people);
  const crowd: Crowd = {
    step, x: make(), y: make(), fromX: make(), fromY: make(), wait: make(), size: make(), pushX: make(), pushY: make(),
  };
  for (let i = 0; i < people; i++) {
    crowd.x[i] = spots[i * 2] + (roll() - 0.5) * step * 0.12;
    crowd.y[i] = spots[i * 2 + 1] + (roll() - 0.5) * step * 0.12;
    const angle = roll() * Math.PI * 2;
    const far = Math.max(width, height) * (0.55 + roll() * 0.5);
    crowd.fromX[i] = width / 2 + Math.cos(angle) * far;
    crowd.fromY[i] = height / 2 + Math.sin(angle) * far;
    crowd.wait[i] = roll() * 0.45;
    crowd.size[i] = step * (0.2 + roll() * 0.2);
  }
  return crowd;
}

/**
 * One dot for each of the 4,000 people in SECT India. They walk in as you scroll
 * and make way for your pointer. The black one doesn't move: that's me.
 */
export function Room() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const me = useRef<HTMLButtonElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const wake = useRef<() => void>(() => {});
  const reduced = useReducedMotion();
  const [pokes, setPokes] = useState(0);
  const ripple = useRef(0); // when I was last poked
  const found = pokes > 0;
  const { people, title, text } = site.room;
  const line = site.room.found[Math.max(0, pokes - 1)];

  useEffect(() => {
    const area = section.current;
    const surface = canvas.current;
    const pen = surface?.getContext("2d");
    if (!area || !surface || !pen) return;

    let crowd: Crowd;
    let width = 0;
    let height = 0;
    let mine = 0;
    let frame = 0;
    let visible = false;

    const build = () => {
      const box = area.getBoundingClientRect();
      const w = words.current?.getBoundingClientRect();
      width = box.width;
      height = box.height;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      surface.width = width * scale;
      surface.height = height * scale;
      pen.setTransform(scale, 0, 0, scale, 0, 0);
      crowd = seat(width, height, w ? new DOMRect(w.left - box.left, w.top - box.top, w.width, w.height) : null, people);

      // I sit near the back, a little to the right, away from the edges
      let best = Infinity;
      for (let i = 0; i < people; i++) {
        const off = Math.hypot(crowd.x[i] - width * 0.8, crowd.y[i] - height * 0.8);
        if (off < best) [best, mine] = [off, i];
      }
      if (me.current) {
        me.current.style.left = `${crowd.x[mine]}px`;
        me.current.style.top = `${crowd.y[mine]}px`;
      }
    };

    const draw = () => {
      frame = 0;
      const box = area.getBoundingClientRect();
      // 0 when the section peeks in at the bottom, 1 once it fills the screen
      const arrived = reduced ? 1 : Math.min(1, Math.max(0, (window.innerHeight - box.top) / (window.innerHeight * 0.95)));
      const p = reduced ? null : pointer.current;
      const reach = Math.max(70, crowd.step * 7);
      const since = ripple.current ? (performance.now() - ripple.current) / 1000 : 9;
      let moving = since < 1.6;

      pen.clearRect(0, 0, width, height);
      for (let tone = 0; tone < tones.length; tone++) {
        pen.fillStyle = tones[tone];
        pen.beginPath();
        for (let i = tone; i < people; i += tones.length) {
          if (i === mine) continue;
          const t = Math.min(1, Math.max(0, (arrived - crowd.wait[i]) / 0.55));
          if (t === 0) continue;
          const ease = 1 - (1 - t) ** 3;
          let x = crowd.fromX[i] + (crowd.x[i] - crowd.fromX[i]) * ease;
          let y = crowd.fromY[i] + (crowd.y[i] - crowd.fromY[i]) * ease;

          let wantX = 0;
          let wantY = 0;
          if (p) {
            const dx = crowd.x[i] - p.x;
            const dy = crowd.y[i] - p.y;
            const far = Math.hypot(dx, dy);
            if (far < reach && far > 0) {
              const push = (1 - far / reach) ** 2 * reach * 0.5;
              wantX = (dx / far) * push;
              wantY = (dy / far) * push;
            }
          }
          // A poke sends a happy wave through the room
          if (since < 1.6) {
            const dx = crowd.x[i] - crowd.x[mine];
            const dy = crowd.y[i] - crowd.y[mine];
            const far = Math.hypot(dx, dy) || 1;
            const wave = Math.max(0, 1 - Math.abs(far - since * 900) / 110) * crowd.step * 1.1;
            wantX += (dx / far) * wave;
            wantY += (dy / far) * wave;
          }
          crowd.pushX[i] += (wantX - crowd.pushX[i]) * 0.16;
          crowd.pushY[i] += (wantY - crowd.pushY[i]) * 0.16;
          if (Math.abs(wantX - crowd.pushX[i]) + Math.abs(wantY - crowd.pushY[i]) > 0.05) moving = true;
          x += crowd.pushX[i];
          y += crowd.pushY[i];

          pen.moveTo(x + crowd.size[i], y);
          pen.arc(x, y, crowd.size[i], 0, 6.283);
        }
        pen.fill();
      }
      pen.fillStyle = INK;
      pen.globalAlpha = Math.max(0, (arrived - 0.75) * 4);
      pen.beginPath();
      pen.arc(crowd.x[mine], crowd.y[mine], crowd.step * 0.46, 0, 6.283);
      pen.fill();
      pen.globalAlpha = 1;

      if (moving) ask();
    };
    // Only draws when something changed and the room is on screen
    const ask = () => {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    };
    wake.current = ask;

    build();
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      ask();
    });
    watcher.observe(area);
    const resizer = new ResizeObserver(() => {
      if (Math.abs(area.clientWidth - width) < 1 && Math.abs(area.clientHeight - height) < 1) return;
      build();
      ask();
    });
    resizer.observe(area);
    document.fonts.ready.then(() => {
      build();
      ask();
    });
    window.addEventListener("scroll", ask, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      resizer.disconnect();
      window.removeEventListener("scroll", ask);
    };
  }, [people, reduced]);

  function move(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch" && event.type === "pointerleave") return;
    const box = event.currentTarget.getBoundingClientRect();
    pointer.current = event.type === "pointerleave" ? null : { x: event.clientX - box.left, y: event.clientY - box.top };
    wake.current();
  }

  return (
    <section
      ref={section}
      aria-labelledby="room-title"
      onPointerMove={move}
      onPointerDown={move}
      onPointerLeave={move}
      className="relative grid h-[92svh] min-h-[34rem] place-items-center overflow-clip text-center"
    >
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
      <div ref={words} className="pointer-events-none relative max-w-[19rem] sm:max-w-xl">
        <h2 id="room-title" className="title">
          {title[0]}
          <br />
          {title[1]}
        </h2>
        <p className="mx-auto mt-4 max-w-sm sm:text-xl">
          {text}
        </p>
      </div>
      <button
        ref={me}
        type="button"
        aria-label={found ? `Tejas, the black dot, says: ${line}` : "That’s me, the black dot. Poke me"}
        data-cursor={found ? "Again!" : "Boop"}
        onClick={() => {
          if (pokes >= site.room.found.length) {
            interrupt();
            return setPokes(0);
          }
          if (!reduced) ripple.current = performance.now();
          setPokes(pokes + 1);
          wake.current();
        }}
        className="group absolute grid size-14 -translate-1/2 place-items-center rounded-full"
      >
        {/* The dot grows a face */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden
          className={`size-14 transition-[scale] duration-500 ease-[cubic-bezier(0.3,1.6,0.5,1)] ${found ? "scale-100" : "scale-0 group-hover:scale-100 group-focus-visible:scale-100"}`}
        >
          <circle cx="50" cy="50" r="46" fill="#0C0C10" />
          <g className="i-blink" fill="#fff">
            <ellipse cx="35" cy="42" rx="6" ry="9" />
            <ellipse cx="65" cy="42" rx="6" ry="9" />
          </g>
          <path d={found ? "M32 60Q50 84 68 60" : "M40 64H60"} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
          <g className={`transition-opacity duration-500 ${found ? "opacity-100" : "opacity-0"}`} fill="#FF5FA8">
            <circle cx="21" cy="59" r="8" />
            <circle cx="79" cy="59" r="8" />
          </g>
        </svg>
        <span aria-hidden className={`absolute size-7 rounded-full border-2 border-ink ${found ? "hidden" : "ping-hint"}`} />
        <span
          key={pokes}
          aria-hidden
          className={`absolute right-1/2 bottom-[115%] rounded-3xl rounded-br-md bg-ink px-4 py-2.5 text-left text-base leading-snug text-white sm:right-0 ${
            found ? "pop w-56 max-sm:translate-x-14" : "w-max opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          }`}
        >
          {found ? line : site.room.hint}
        </span>
      </button>
    </section>
  );
}
