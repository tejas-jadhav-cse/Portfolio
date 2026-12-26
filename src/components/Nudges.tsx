"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content";
import { Icon } from "./Icon";
import { InterruptButton } from "./Interrupt";

/**
 * Small push notifications, one per stretch of page and never twice in a visit.
 * Closing one stops the rest: a joke should know when to leave.
 * Never on phones, where they would cover the page.
 */
export function Nudges() {
  const pathname = usePathname();
  const [shown, setShown] = useState<number | null>(null);
  const [held, setHeld] = useState(false);
  const list = site.nudges;

  useEffect(() => {
    setShown(null);
    const wide = window.matchMedia("(min-width: 48rem)");
    const onScroll = () => {
      if (!wide.matches) return;
      const seen = new Set<string>(sessionStorage.getItem("nudges")?.split(",") ?? []);
      if (seen.has("off") || document.querySelector("dialog[open]") || document.documentElement.dataset.tool === "note") return;
      const at = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const next = list.findIndex((n, i) => n.page === pathname && at > n.at && at < n.at + 0.12 && !seen.has(String(i)));
      if (next < 0) return;
      seen.add(String(next));
      sessionStorage.setItem("nudges", [...seen].join());
      setShown(next);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, list]);

  useEffect(() => {
    if (shown === null || held) return;
    const id = setTimeout(() => setShown(null), 5500);
    return () => clearTimeout(id);
  }, [shown, held]);

  const nudge = shown === null ? null : list[shown];

  return (
    <div role="status" data-tool-ui className="pointer-events-none fixed top-24 right-6 z-[44] flex justify-center max-md:hidden">
      <AnimatePresence>
        {nudge && (
          <motion.div
            key={shown}
            initial={{ opacity: 0, y: -40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            onPointerEnter={() => setHeld(true)}
            onPointerLeave={() => setHeld(false)}
            className="group pointer-events-auto flex w-full max-w-88 items-center gap-3.5 rounded-3xl border border-line bg-white p-3 text-left shadow-soft"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl" style={{ background: nudge.tint }}>
              <Icon name={nudge.icon} className="size-8" />
            </span>
            <InterruptButton className="min-w-0 grow">
              <strong className="block leading-tight font-semibold">{nudge.title}</strong>
              <span className="mt-0.5 block text-base leading-snug text-[#33333a]">{nudge.text}</span>
            </InterruptButton>
            <button
              type="button"
              aria-label="Close and stop these notifications"
              onClick={() => {
                sessionStorage.setItem("nudges", `${sessionStorage.getItem("nudges") ?? ""},off`);
                setShown(null);
              }}
              className="grid size-10 shrink-0 place-items-center self-start rounded-full text-muted hover:text-ink"
            >
              <svg viewBox="0 0 16 16" aria-hidden className="size-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
