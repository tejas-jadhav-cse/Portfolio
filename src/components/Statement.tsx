"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Fragment, useRef } from "react";
import { Icon, isIcon, type IconName } from "./Icon";

type Part = { progress: MotionValue<number>; range: [number, number] };

function Word({ word, progress, range }: Part & { word: string }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span className="word transition-colors duration-300 hover:text-accent" style={{ opacity }}>
      {word}
    </motion.span>
  );
}

function Drawing({ name, progress, range }: Part & { name: IconName }) {
  const scale = useTransform(progress, range, [0, 1]);
  const rotate = useTransform(progress, range, [-60, 0]);
  return (
    <motion.span className="word mx-[0.06em] inline-block align-[-0.16em] hover:[&_.i-door]:scale-x-[0.45]" style={{ scale, rotate }}>
      <Icon name={name} className="size-[0.85em]" />
    </motion.span>
  );
}

/** A sentence that writes itself in as you scroll. {name} becomes a drawing. */
export function Statement({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.6"] });
  const parts = text.split(" ");

  return (
    <p ref={ref} className={`tracking-[-0.055em] ${className}`}>
      {parts.map((part, i) => {
        const range: [number, number] = [i / parts.length, Math.min(1, (i + 1.5) / parts.length)];
        const name = part.replace(/[{}]/g, "");
        return (
          <Fragment key={i}>
            {part.startsWith("{") && isIcon(name) ? (
              <Drawing name={name} progress={scrollYProgress} range={range} />
            ) : (
              <Word word={part} progress={scrollYProgress} range={range} />
            )}{" "}
          </Fragment>
        );
      })}
    </p>
  );
}
