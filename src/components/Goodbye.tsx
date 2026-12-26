"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import { site } from "@/content";
import { emailHref } from "@/lib/links";
import { DinnerClock } from "./DinnerClock";
import { PillButton } from "./PillButton";
import { Reveal } from "./Reveal";
import { Face, Thinker } from "./Stickers";

const tags = [
  { text: "Figma", at: "left-[5%] top-[16%]", tilt: -7, bg: "#EFEBFF", ink: "#4326C9" },
  { text: "Python", at: "left-[15%] top-[58%]", tilt: 5, bg: "#DDF7E5", ink: "#0B6B31" },
  { text: "React", at: "right-[14%] top-[20%]", tilt: 6, bg: "#DDEBFF", ink: "#1348B8" },
  { text: "MySQL", at: "right-[4%] top-[46%]", tilt: -5, bg: "#FFE9D6", ink: "#9A3D00" },
  { text: "a good stove", at: "right-[9%] top-[76%]", tilt: -9, bg: "#FFF1C2", ink: "#6B4B00" },
];

/** The end of every page. Look at a button and the headphones come off. */
export function Goodbye({ page }: { page: keyof typeof site.goodbye }) {
  const area = useRef<HTMLElement>(null);
  const { title, text } = site.goodbye[page];

  return (
    <section
      ref={area}
      aria-labelledby="goodbye-title"
      className="listening-area relative mx-auto flex max-w-[73.75rem] flex-col items-center px-5 pt-40 pb-14 text-center"
    >
      {/* Tools, and one stove. Pick them up and throw them. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 inset-y-8 hidden md:block">
        {tags.map((tag, i) => (
          <motion.span
            key={tag.text}
            drag
            dragConstraints={area}
            dragElastic={0.2}
            dragTransition={{ power: 0.2, timeConstant: 220 }}
            data-sticker
            data-cursor="Wheee"
            className={`pointer-events-auto absolute cursor-grab select-none active:cursor-grabbing ${tag.at}`}
            initial={{ opacity: 0, scale: 0.4, rotate: tag.tilt * 4 }}
            whileInView={{ opacity: 1, scale: 1, rotate: tag.tilt }}
            whileHover={{ scale: 1.1 }}
            whileDrag={{ scale: 1.2, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 240, damping: 16, delay: 0.1 + i * 0.07 }}
          >
            <span className={`${i % 2 ? "float-b" : "float-a"} block rounded-[0.875rem] px-4.5 py-2.5 font-semibold`} style={{ background: tag.bg, color: tag.ink }}>
              {tag.text}
            </span>
          </motion.span>
        ))}
      </div>

      <Reveal className="relative">{page === "about" ? <Thinker /> : <Face />}</Reveal>
      <Reveal delay={0.08}>
        <h2 id="goodbye-title" className="mt-7 text-[clamp(2.625rem,5.2vw,4.125rem)] leading-[1.04] tracking-[-0.055em]">
          {title.map((row) => (
            <span key={row} className="block">
              {row}
            </span>
          ))}
        </h2>
        <p className="mt-5 text-xl sm:text-[1.3125rem]">{text}</p>
      </Reveal>
      <Reveal delay={0.16} className="relative mt-7 flex flex-wrap justify-center gap-3.5">
        <PillButton href={emailHref} arrow="none">
          Email me
        </PillButton>
        <PillButton href={site.calendar} variant="light" arrow="none" external>
          Pick a time
        </PillButton>
      </Reveal>
      <DinnerClock />
    </section>
  );
}
