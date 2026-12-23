"use client";

import { useEffect, useState } from "react";
import { site } from "@/content";

/** A live "right now" line with your city, local time and current focus. */
export function Signature() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: site.timeZone,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-3xl border border-line px-5 py-2.5 text-sm shadow-soft sm:rounded-full">
      <span aria-hidden className="relative flex size-2">
        <span className="ping-soft absolute inset-0 rounded-full bg-accent" />
        <span className="relative size-2 rounded-full bg-accent" />
      </span>
      <span>
        {site.city} <span className="tabular-nums">{time}</span>
      </span>
      <span aria-hidden className="hidden h-3 w-px bg-line sm:block" />
      <span className="w-full text-muted sm:w-auto">Now: {site.currentFocus}</span>
    </p>
  );
}
