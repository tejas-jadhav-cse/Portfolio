import { site } from "@/content";
import { Eyebrow } from "./Eyebrow";
import { JudgeBadge } from "./JudgeBadge";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

/** NASA Space Apps 2025: no laptop this time, just a badge. */
export function NasaStory() {
  const { title, beats, room, last, photo } = site.nasa;

  return (
    <section aria-labelledby="nasa-title" className="mx-auto max-w-[73.75rem] px-5 pt-36 sm:px-7">
      <div className="text-center">
        <Eyebrow from="rocket" to="star">
          NASA Space Apps, 2025
        </Eyebrow>
        <h2 id="nasa-title" className="display mt-7">
          {title.map((row) => (
            <span key={row} className="block">
              {row}
            </span>
          ))}
        </h2>
      </div>

      <div className="mt-14 grid items-center gap-x-14 gap-y-12 md:grid-cols-[18rem_1fr] lg:grid-cols-[22rem_1fr]">
        <JudgeBadge />
        <ol className="space-y-6">
          {beats.map((beat, i) => (
            <li key={beat.text}>
              <Reveal delay={i * 0.06}>
                <p className="text-muted">{beat.when}</p>
                <p className="mt-1 text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.16] tracking-[-0.055em]">{beat.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-[1.55fr_1fr]">
        <Photo src={photo.image} alt={photo.alt} tint="#DDEBFF" className="aspect-[16/10] md:aspect-auto md:min-h-88" sizes="(min-width: 768px) 680px, 100vw" position="40% 50%" />
        <Reveal className="grid content-between gap-8 rounded-[1.375rem] bg-[#FFF1C2] p-7 sm:p-8">
          <ul className="space-y-3 text-xl leading-snug">
            {room.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="text-[2rem] leading-[1.05] tracking-[-0.055em]">{last}</p>
        </Reveal>
      </div>
    </section>
  );
}
