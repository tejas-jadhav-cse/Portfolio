import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { site } from "@/content";

const initials = site.name
  .replace(/[[\]]/g, "")
  .split(/\s+/)
  .map((word) => word[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

/** You in the middle, your skills circling around. Pauses on hover. */
export function Orbit() {
  const hasPhoto = existsSync(path.join(process.cwd(), "public", site.photo));
  const chips = site.skills.slice(0, 6);

  return (
    <div aria-hidden className="w-full overflow-clip">
      <div className="orbit relative mx-auto size-[21rem] sm:size-[26rem]">
        <span className="absolute inset-12 rounded-full border border-line" />
        <span className="absolute inset-[6.5rem] rounded-full border border-dashed border-line" />

        <div className="orbit-spin absolute inset-0">
          {chips.map((chip, i) => {
            const angle = (360 / chips.length) * i;
            return (
              <div key={chip} className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
                <div className="absolute top-12 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div style={{ transform: `rotate(${-angle}deg)` }}>
                    <span className="orbit-counter block rounded-full border border-line bg-white px-4 py-2 text-sm whitespace-nowrap shadow-soft">
                      {chip}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="absolute top-1/2 left-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center overflow-hidden rounded-full bg-ink text-2xl text-white shadow-soft">
          {hasPhoto ? <Image src={site.photo} alt="" fill sizes="96px" className="object-cover" /> : initials}
        </div>
      </div>
    </div>
  );
}
