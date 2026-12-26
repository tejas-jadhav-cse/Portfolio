"use client";

import { useState } from "react";
import { site } from "@/content";
import { DownloadButton } from "./DownloadButton";
import { Icon } from "./Icon";
import { PillButton } from "./PillButton";

/** Two ways in. The line underneath answers whichever one you look at. */
export function HeroActions() {
  const [resume, setResume] = useState(false);
  const swap = "col-start-1 row-start-1 flex items-center justify-center gap-2 transition-[opacity,translate] duration-300 ease-soft";

  return (
    <>
      <div className="listening-area flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <span data-el="button" data-cursor="Do it" className="inline-block">
          <PillButton>Interrupt me</PillButton>
        </span>
        <div
          onPointerEnter={() => setResume(true)}
          onPointerLeave={() => setResume(false)}
          onFocus={() => setResume(true)}
          onBlur={() => setResume(false)}
        >
          <DownloadButton />
        </div>
      </div>
      <div className="mt-4 grid text-muted">
        <p className={`${swap} ${resume ? "-translate-y-2 opacity-0" : ""}`}>
          <Icon name="headphones" className="size-5.5" />
          {site.interruptCaption}
        </p>
        <p aria-hidden={!resume} className={`${swap} ${resume ? "" : "translate-y-2 opacity-0"}`}>
          <Icon name="paper" className="size-5" />
          {site.downloadCaption}
        </p>
      </div>
    </>
  );
}
