import Image from "next/image";
import type { CSSProperties } from "react";
import { site } from "@/content";
import { Marquee } from "./Marquee";

const tilts = [-4, 3, -2, 5, -5, 2];

/** A drifting row of instant photos that straighten up when you look at one. */
export function Moments() {
  const photos = site.moments.map((moment, i) => (
    <figure
      key={moment.caption + i}
      data-cursor="Hold still"
      style={{ "--tilt": `${tilts[i % tilts.length]}deg` } as CSSProperties}
      className="w-52 rotate-(--tilt) rounded-2xl border border-line bg-white p-3 shadow-soft transition-[rotate,translate,scale] duration-500 ease-soft hover:-translate-y-3 hover:scale-105 hover:rotate-0 sm:w-64"
    >
      <div
        className="relative aspect-square overflow-hidden rounded-xl"
        style={{ background: `color-mix(in srgb, ${moment.color} 14%, white)` }}
      >
        {moment.image ? (
          <Image src={moment.image} alt={moment.caption} fill sizes="256px" className="object-cover" />
        ) : (
          <span className="absolute inset-0 grid place-items-center p-4 text-center text-sm text-muted">
            Photo placeholder
          </span>
        )}
      </div>
      <figcaption className="truncate pt-3 text-center text-sm">{moment.caption}</figcaption>
    </figure>
  ));

  return <Marquee items={photos} reverse secondsPerItem={5} className="py-8" />;
}
