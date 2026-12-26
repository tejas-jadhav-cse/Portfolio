"use client";

import { useEffect, useState } from "react";

/**
 * Whether floating controls may show: past the first `from` pixels, not in the
 * last `until` pixels, and on phones only while scrolling back up.
 */
export function useScrollPlace(from: number, until = 0) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 767px)");
    let last = window.scrollY;
    let goingUp = false;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) {
        goingUp = y < last;
        last = y;
      }
      const left = document.documentElement.scrollHeight - window.innerHeight - y;
      setShown(y > from && left >= until && (!phone.matches || goingUp));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [from, until]);

  return shown;
}
