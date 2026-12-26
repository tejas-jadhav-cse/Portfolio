"use client";

import { useEffect, useState } from "react";
import { site } from "@/content";

/** A real deadline: how long until I start cooking, in Nashik time. */
export function DinnerClock() {
  const [text, setText] = useState("");
  const { hour, minute, before, during } = site.dinner;

  useEffect(() => {
    const tick = () => {
      const [h, m] = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timeZone })
        .format(new Date())
        .split(":")
        .map(Number);
      const left = hour * 60 + minute - (h * 60 + m);
      const spell = `${Math.floor(left / 60) ? `${Math.floor(left / 60)}h ` : ""}${left % 60}m`;
      setText(left > 0 ? before.replace("{time}", spell) : during);
    };
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, [hour, minute, before, during]);

  return <p className="mt-6 min-h-[1.4em] text-base text-muted tabular-nums">{text}</p>;
}
