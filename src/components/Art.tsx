"use client";

import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import type { ArtName } from "@/content";

const INK = "#0C0C10";
const bouncy = { type: "spring", stiffness: 300, damping: 17 } as const;
const seen = { once: true, amount: 0.5 } as const;

function Frame({ fill, children }: { fill: string; children: ReactNode }) {
  return (
    <motion.svg
      viewBox="0 0 400 240"
      aria-hidden
      className="block w-full select-none"
      style={{ fontFamily: "inherit" }}
      initial="hidden"
      whileInView="show"
      viewport={seen}
    >
      <rect width="400" height="240" fill={fill} />
      {children}
    </motion.svg>
  );
}

/** The ticket sways. Hover and the stub tears off. */
function Ticket() {
  return (
    <Frame fill="#4326C9">
      <motion.g
        variants={{ hidden: { y: 200, rotate: 24 }, show: { y: 0, rotate: 0 } }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
      >
        <g transform="translate(70 62) rotate(-8 130 60)">
          <path d="M0 0H176V22a14 14 0 0 0 0 28V122H0Z" fill="#fff" />
          <text x="20" y="54" fontSize="38" fontWeight="700" letterSpacing="-2" fill={INK}>
            ELRON
          </text>
          <text x="20" y="82" fontSize="15" fill={INK}>
            Admit everyone
          </text>
          <text x="20" y="102" fontSize="15" fill={INK}>
            Price: free, for life
          </text>
          <g className="transition-transform duration-500 ease-soft group-hover:translate-x-5 group-hover:-translate-y-2 group-hover:rotate-12 [transform-box:fill-box] [transform-origin:0%_100%]">
            <path d="M184 0H262V122H184V50a14 14 0 0 1 0-28Z" fill="#FFC531" />
            <text transform="translate(232 100) rotate(-90)" fontSize="17" fontWeight="700" fill={INK}>
              ORGANISER
            </text>
          </g>
        </g>
      </motion.g>
    </Frame>
  );
}

// The people in the room: radius, then colour (red, violet, white, black)
const rows = [
  "7r5v9w5k5v8k7r8w5r7k8r7w8r8k8v7w7v",
  "8k8k8r7v9r9v7w8r5k5v8v8w7k9w9r7r9r",
  "7r5k7r7k8w8v5k8k8r5r8r7v5r7v8w8v7r",
  "5r5v7r8r5v7v7k5k5w7k9w8k5r9w9w7v9v",
  "5w9v7v7v7k5r8w7w9r7r5r5v5v9k9w7r8v",
  "8v7r8v9k8w5v7r5w9v9v7k7w5r5v9w5w7r",
  "9v5k5k9r7k8k5r8k5v9w8v7v9k5k8v9v5w",
  "8v9k7r7w7r9r8k7k8k5v9k7v8r7w5k8v8v",
  "9v7r8r7v5w7r8w8k5v7r8r7r5k5r5w7v5k",
  "7v7r9w9w8r7r9v9r8v9k8w9r9v5w5v8r5r",
];
const tones: Record<string, string> = { r: "#F4502E", v: "#5B3DF5", w: "#fff", k: INK };

/** People arrive a column at a time. Hover and a wave goes round the room. */
function Crowd() {
  return (
    <Frame fill="#FFC531">
      {Array.from({ length: 17 }, (_, x) => (
        <motion.g
          key={x}
          variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }}
          transition={{ ...bouncy, delay: x * 0.035 }}
        >
          <g className="crowd-column" style={{ animationDelay: `${x * 60}ms` }}>
            {rows.map((row, y) => (
              <circle key={y} cx={16 + x * 23} cy={16 + y * 23} r={row[x * 2]} fill={tones[row[x * 2 + 1]]} />
            ))}
          </g>
        </motion.g>
      ))}
    </Frame>
  );
}

const lines = [
  { x: 40, y: 34, w: 210, fill: "#fff", text: "So what annoys you?", from: "0% 100%" },
  { x: 196, y: 96, w: 164, fill: "#C9F5D8", text: "Honestly? A lot.", from: "100% 100%" },
  { x: 40, y: 158, w: 128, fill: "#fff", text: "Go on. x30", from: "0% 100%" },
];

/** The conversation happens in front of you. */
function Interviews() {
  return (
    <Frame fill="#0B7A43">
      {lines.map((l, i) => (
        <motion.g
          key={l.text}
          variants={{ hidden: { opacity: 0, scale: 0.4 }, show: { opacity: 1, scale: 1 } }}
          transition={{ ...bouncy, delay: 0.2 + i * 0.45 }}
          style={{ transformBox: "fill-box", transformOrigin: l.from }}
        >
          <g className="transition-transform duration-500 ease-soft group-hover:-translate-y-1.5" style={{ transitionDelay: `${i * 70}ms` }}>
            <rect x={l.x} y={l.y} width={l.w} height="46" rx="23" fill={l.fill} />
            <text x={l.x + 22} y={l.y + 29} fontSize="17" fill={INK}>
              {l.text}
            </text>
          </g>
        </motion.g>
      ))}
    </Frame>
  );
}

/** 62 climbs to 85 while you watch. */
function Score() {
  const after = useRef<SVGTextElement>(null);
  const inView = useInView(after, seen);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView || reduced || !after.current) return;
    const el = after.current;
    const run = animate(62, 85, {
      duration: 1.6,
      delay: 0.3,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    });
    return () => run.stop();
  }, [inView, reduced]);

  return (
    <Frame fill="#1F6BFF">
      <g fontWeight="700" letterSpacing="-5" fontSize="104">
        <text x="42" y="160" fill="#8DB5FF">
          62
        </text>
        <text ref={after} x="232" y="160" fill="#fff">
          85
        </text>
      </g>
      <motion.path
        d="M182 124H216M206 113L217 124L206 135"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{ hidden: { x: -24, opacity: 0 }, show: { x: 0, opacity: 1 } }}
        transition={{ ...bouncy, delay: 0.2 }}
        className="group-hover:animate-[nudge-x_0.8s_ease-in-out_infinite]"
      />
    </Frame>
  );
}

/** Twenty-one seats fill up. The black one is mine, and it gets up when you look at it. */
function Seats() {
  return (
    <Frame fill="#F4502E">
      {Array.from({ length: 21 }, (_, i) => {
        const mine = i === 12;
        return (
          <motion.g
            key={i}
            variants={{ hidden: { opacity: 0, scale: 0 }, show: { opacity: 1, scale: 1 } }}
            transition={{ ...bouncy, delay: mine ? 1.1 : ((i * 7) % 21) * 0.045 }}
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
          >
            <path
              transform={`translate(${29 + (i % 7) * 48} ${36 + Math.floor(i / 7) * 62})`}
              d="M5 22V8a8 8 0 0 1 8-8h14a8 8 0 0 1 8 8V22h5V36H0V22Z"
              fill={mine ? INK : "#fff"}
              className={mine ? "my-seat" : undefined}
            />
          </motion.g>
        );
      })}
    </Frame>
  );
}

/** Three rings of dancers. Hover and the music speeds up. */
function Garba() {
  return (
    <Frame fill="#FF7A1A">
      {[34, 66, 98].map((radius, ring) => (
        <motion.g
          key={radius}
          variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1 } }}
          transition={{ ...bouncy, delay: ring * 0.14 }}
          style={{ transformBox: "view-box", transformOrigin: "200px 120px" }}
        >
          <g className={ring % 2 ? "garba-ring garba-back" : "garba-ring"}>
            {Array.from({ length: 8 + ring * 6 }, (_, i, all = 8 + ring * 6) => {
              const a = (i / all) * Math.PI * 2;
              return (
                <circle
                  key={i}
                  cx={Math.round(200 + Math.cos(a) * radius * 1.5)}
                  cy={Math.round(120 + Math.sin(a) * radius)}
                  r={7 - ring * 0.6}
                  fill={["#fff", "#FFC531", "#7C3AED", "#FF5FA8"][(i + ring) % 4]}
                />
              );
            })}
          </g>
        </motion.g>
      ))}
      <g className="group-hover:animate-[beat_0.5s_ease-in-out_infinite] [transform-box:fill-box] [transform-origin:center]">
        <rect x="194" y="92" width="11" height="56" rx="5" fill="#0C0C10" transform="rotate(32 200 120)" />
        <rect x="194" y="92" width="11" height="56" rx="5" fill="#fff" transform="rotate(-32 200 120)" />
      </g>
    </Frame>
  );
}

const art: Record<ArtName, () => ReactNode> = {
  ticket: Ticket,
  crowd: Crowd,
  interviews: Interviews,
  score: Score,
  seats: Seats,
  garba: Garba,
};

/** One of the five drawings, in its soft frame. Put it inside a `group` for the hover. */
export function Art({ name, tint, large }: { name: ArtName; tint: string; large?: boolean }) {
  const Drawing = art[name];
  return (
    <div className={large ? "rounded-[1.75rem] p-2.5" : "rounded-[1.375rem] p-2"} style={{ background: tint }}>
      <div className={`overflow-hidden ${large ? "rounded-[1.2rem]" : "rounded-[0.95rem]"}`}>
        <Drawing />
      </div>
    </div>
  );
}
