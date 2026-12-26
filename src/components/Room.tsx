"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { site } from "@/content";
import { INTERRUPT_CLOSED, interrupt } from "./Interrupt";

const tones = ["#F4502E", "#5B3DF5", "#FFC531", "#17C964", "#FF5FA8", "#3D8BFF"];
const INK = "#0C0C10";

/** Steady "random" numbers, so the room looks the same on every visit. */
function dice(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

type Clear = { x: number; y: number; w: number; h: number; top: number };

type Crowd = {
  clear: Clear | null; // the space around the words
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
    top: words.top,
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
    clear,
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

type Walk = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  goal: { x: number; y: number } | null;
  mode: "wander" | "knock" | "enter" | "rest" | "leave";
  stops: number;
  knocks: number;
  until: number; // resting until
  squash: number; // 1 right after a bump, fading to 0
  last: number;
};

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
  const [walking, setWalking] = useState(false);
  const [say, setSay] = useState("");
  const leaving = useRef(false); // the card is open because of the last poke
  const walk = useRef<Walk | null>(null);
  const found = pokes > 0 || walking;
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
    let lastThumb = 0;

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

    const quote = (text: string, ms = 2300) => {
      setSay(text);
      clearTimeout(hush);
      hush = setTimeout(() => setSay(""), ms);
    };
    let hush: ReturnType<typeof setTimeout>;

    /** One step of the walk: wander, knock on the box with the words, get in, rest, leave. */
    const stroll = (w: Walk) => {
      const now = performance.now();
      const dt = Math.min(0.04, (now - w.last) / 1000);
      w.last = now;
      const c = crowd.clear;
      const lines = site.room;
      const small = width < 700;
      const edge = small ? 34 : 60;

      if (w.mode === "rest") {
        if (now > w.until) {
          w.mode = "leave";
          w.goal = { x: width * 0.5, y: Math.max(110, (c ? c.y - c.h : height * 0.3) - 90) };
          quote(lines.outside[Math.floor(w.knocks / 4) % lines.outside.length]);
        }
      } else if (!w.goal) {
        if (w.mode === "wander" && w.stops % 2 === 1 && c) {
          w.mode = w.knocks % 4 === 3 ? "enter" : "knock";
          if (w.mode === "enter") quote(lines.knock[3]);
          w.goal = w.mode === "enter" ? { x: c.x, y: c.top - 16 } : { x: c.x, y: c.y };
        } else {
          w.mode = "wander";
          w.goal = { x: edge + Math.random() * (width - edge * 2), y: 110 + Math.random() * (height - 190) };
        }
      }

      if (w.goal && w.mode !== "rest") {
        const dx = w.goal.x - w.x;
        const dy = w.goal.y - w.y;
        const far = Math.hypot(dx, dy) || 1;
        const pace = (small ? 105 : 185) * Math.min(1, far / 60 + 0.25);
        w.vx += ((dx / far) * pace + Math.sin(now / 260) * 26 - w.vx) * 0.07;
        w.vy += ((dy / far) * pace + Math.cos(now / 310) * 26 - w.vy) * 0.07;
        w.x += w.vx * dt;
        w.y += w.vy * dt;

        const inside = c ? ((w.x - c.x) / c.w) ** 4 + ((w.y - c.y) / c.h) ** 4 : 9;
        if (c && inside < 1 && (w.mode === "knock" || w.mode === "wander")) {
          // Boing. Slide back out along the way in
          const k = 1.02 / inside ** 0.25;
          w.x = c.x + (w.x - c.x) * k;
          w.y = c.y + (w.y - c.y) * k;
          if (w.mode === "knock") {
            w.squash = 1;
            quote(lines.knock[w.knocks % 4]);
            w.knocks++;
            w.vx *= -1.5;
            w.vy *= -1.5;
            w.mode = "wander";
            w.stops++;
          }
          w.goal = null;
        } else if (far < 16) {
          if (w.mode === "enter") {
            w.mode = "rest";
            w.until = now + 3600;
            w.knocks++;
            w.squash = 1;
            quote(lines.inside, 3400);
          } else {
            w.mode = "wander";
            w.stops++;
          }
          w.goal = null;
        }
      }
      w.squash *= 0.93;
      w.x = Math.max(edge, Math.min(width - edge, w.x));
      w.y = Math.max(90, Math.min(height - 50, w.y));

      const el = me.current;
      const face = el?.querySelector("svg");
      if (!el || !face) return;
      el.style.transform = `translate3d(${w.x - crowd.x[mine]}px, ${w.y - crowd.y[mine]}px, 0)`;
      const hop = w.mode === "rest" ? Math.abs(Math.sin(now / 240)) * -7 : 0;
      face.style.transform = `translateY(${hop}px) rotate(${w.vx * 0.09}deg) scale(${1 + w.squash * 0.28}, ${1 - w.squash * 0.28})`;
      // Keep the speech bubble on screen
      const half = 118;
      const shift = Math.max(0, half + 8 - w.x) + Math.min(0, width - half - 8 - w.x);
      el.style.setProperty("--shift", `${shift}px`);
    };

    const setOff = () => {
      if (!leaving.current) return;
      leaving.current = false;
      if (reduced) return;
      walk.current = {
        x: crowd.x[mine], y: crowd.y[mine], vx: 0, vy: 0, goal: null, mode: "wander", stops: 0, knocks: 0, until: 0, squash: 1, last: performance.now(),
      };
      setWalking(true);
      quote(site.room.free, 2600);
      ask();
    };
    window.addEventListener(INTERRUPT_CLOSED, setOff);

    const draw = () => {
      frame = 0;
      const box = area.getBoundingClientRect();
      // 0 when the section peeks in at the bottom, 1 once it fills the screen
      const arrived = reduced ? 1 : Math.min(1, Math.max(0, (window.innerHeight - box.top) / (window.innerHeight * 0.95)));
      const w = walk.current;
      if (w) stroll(w);
      const mx = w ? w.x : crowd.x[mine];
      const my = w ? w.y : crowd.y[mine];
      const reach = Math.max(70, crowd.step * 7);
      // Everybody makes way for the visitor, for me when I walk about, and for the scroll thumb.
      // Each one is a line from y to y2, so the tall thumb clears a tall space
      const pushers: { x: number; y: number; y2: number; reach: number }[] = [];
      if (pointer.current && !reduced) pushers.push({ ...pointer.current, y2: pointer.current.y, reach });
      if (w) pushers.push({ x: mx, y: my, y2: my, reach });
      const thumb = document.querySelector(".scroll-thumb")?.getBoundingClientRect();
      const thumbTop = thumb?.height ? thumb.top - box.top : null; // no height on touch screens
      if (thumb && thumbTop !== null) pushers.push({ x: width - 11, y: thumbTop + 6, y2: thumbTop + thumb.height - 6, reach: 30 }); // just enough to clear it
      const thumbMoved = thumbTop !== null && Math.abs(thumbTop - lastThumb) > 0.2;
      lastThumb = thumbTop ?? 0;
      const since = ripple.current ? (performance.now() - ripple.current) / 1000 : 9;
      let moving = since < 1.6 || !!w || thumbMoved;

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
          for (const p of pushers) {
            const dx = crowd.x[i] - p.x;
            const dy = crowd.y[i] - Math.max(p.y, Math.min(p.y2, crowd.y[i]));
            const far = Math.hypot(dx, dy);
            if (far < p.reach && far > 0) {
              const push = (1 - far / p.reach) ** 2 * p.reach * 0.5;
              wantX += (dx / far) * push;
              wantY += (dy / far) * push;
            }
          }
          // A poke sends a happy wave through the room
          if (since < 1.6) {
            const dx = crowd.x[i] - mx;
            const dy = crowd.y[i] - my;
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
      pen.arc(mx, my, crowd.step * 0.46, 0, 6.283);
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
      clearTimeout(hush);
      window.removeEventListener(INTERRUPT_CLOSED, setOff);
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
        aria-label={walking ? "Tejas, the black dot, out for a walk. Poke me" : found ? `Tejas, the black dot, says: ${line}` : "That’s me, the black dot. Poke me"}
        data-cursor={found ? "Again!" : "Boop"}
        onClick={() => {
          if (walking) {
            const { pokes: replies } = site.room;
            if (walk.current) walk.current.squash = 1;
            ripple.current = performance.now();
            return setSay(replies[Math.floor(Math.random() * replies.length)]);
          }
          if (pokes >= site.room.found.length) {
            leaving.current = true;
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
        {walking ? (
          say && (
            <span
              key={say}
              aria-hidden
              style={{ translate: "calc(-50% + var(--shift, 0px)) 0" }}
              className="pop absolute bottom-[108%] left-1/2 w-max max-w-56 rounded-3xl bg-ink px-4 py-2 text-center text-base leading-snug text-white"
            >
              {say}
            </span>
          )
        ) : (
          <span
            key={pokes}
            aria-hidden
            className={`absolute right-1/2 bottom-[115%] rounded-3xl rounded-br-md bg-ink px-4 py-2.5 text-left text-base leading-snug text-white sm:right-0 ${
              found ? "pop w-56 max-sm:translate-x-14" : "w-max opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
            }`}
          >
            {found ? line : site.room.hint}
          </span>
        )}
      </button>
    </section>
  );
}
