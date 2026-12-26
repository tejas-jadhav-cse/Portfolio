"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { site } from "@/content";

/** Every skill, coloured by which part of me uses it. Pick a part to light it up. */
export function SkillBoard() {
  const [part, setPart] = useState<string | null>(null);

  return (
    <>
      <div role="group" aria-label="Show skills by part" className="mt-8 flex flex-wrap justify-center gap-2">
        {site.skills.map((group) => {
          const on = part === group.part;
          return (
            <button
              key={group.part}
              type="button"
              aria-pressed={on}
              onClick={() => setPart(on ? null : group.part)}
              className={`flex min-h-11 items-center gap-2.5 rounded-full border px-4 transition-[background-color,color,scale] duration-300 hover:scale-105 active:scale-95 ${
                on ? "border-ink bg-ink text-white" : "border-line bg-white"
              }`}
            >
              <span aria-hidden className="size-3 rounded-full" style={{ background: group.ink }} />
              {group.part}
            </button>
          );
        })}
      </div>
      <motion.ul
        className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2 sm:gap-2.5"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        transition={{ staggerChildren: 0.018 }}
      >
        {site.skills.flatMap((group) =>
          group.items.map((item) => (
            <motion.li
              key={item}
              data-reveal
              variants={{ hidden: { opacity: 0, scale: 0.5 }, show: { opacity: 1, scale: 1 } }}
              transition={{ type: "spring", stiffness: 380, damping: 20 }}
            >
              <span
                className={`block rounded-[0.875rem] px-4 py-2 font-medium transition-[opacity,scale] duration-400 ease-soft ${
                  part && part !== group.part ? "scale-90 opacity-20" : ""
                }`}
                style={{ background: group.color, color: group.ink }}
              >
                {item}
              </span>
            </motion.li>
          )),
        )}
      </motion.ul>
    </>
  );
}
