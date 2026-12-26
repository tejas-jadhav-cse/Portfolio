"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { site } from "@/content";

/** My factory settings. Some of them refuse to change. */
export function Settings() {
  const [on, setOn] = useState(site.settings.map((s) => s.on));
  const [reply, setReply] = useState("Go on, change something.");

  return (
    <div className="flex h-full flex-col rounded-[1.75rem] bg-[#EFEBFF] p-7 text-left">
      <h3 className="text-[1.75rem] tracking-[-0.055em]">Settings</h3>
      <ul className="mt-3">
        {site.settings.map((s, i) => (
          <li key={s.name}>
            <button
              type="button"
              role="switch"
              aria-checked={on[i]}
              onClick={() => {
                const flip = (v: boolean) => setOn((all) => all.map((old, j) => (j === i ? v : old)));
                flip(!on[i]);
                setReply(s.reply);
                // Stubborn ones go straight back
                if (s.stubborn && on[i] === s.on) setTimeout(() => flip(s.on), 700);
              }}
              className="flex min-h-11 w-full items-center justify-between gap-4"
            >
              {s.name}
              <span aria-hidden className={`flex h-7 w-12 items-center rounded-full p-1 transition-colors duration-300 ${on[i] ? "justify-end bg-[#FF5FA8]" : "justify-start bg-[#CFC8EA]"}`}>
                <motion.i layout transition={{ type: "spring", stiffness: 500, damping: 26 }} className="size-5 rounded-full bg-white" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-auto pt-3 text-[#4326C9]">
        {reply}
      </p>
    </div>
  );
}
