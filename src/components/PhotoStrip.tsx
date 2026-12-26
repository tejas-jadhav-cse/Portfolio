import Image from "next/image";
import { site } from "@/content";
import { Icon } from "./Icon";
import { Marquee } from "./Marquee";

/**
 * Photos drifting past the bottom of the first screen, one up, one down.
 * A photo without an image is a soft placeholder that says what belongs there.
 */
export function PhotoStrip() {
  const photos = site.strip.map((photo, i) => (
    <figure
      key={photo.caption}
      data-cursor="Smile!"
      className={`strip-photo group relative h-48 overflow-hidden rounded-[1.375rem] sm:h-65 ${photo.wide ? "w-62 sm:w-84" : "w-36 sm:w-49"} ${
        i % 2 ? "mt-6 sm:mt-7.5" : "mb-6 sm:mb-7.5"
      }`}
      style={{ background: photo.tint }}
    >
      {photo.image ? (
        <Image
          src={photo.image}
          alt={photo.alt}
          fill
          sizes="336px"
          loading="eager"
          className="object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.07]"
          style={{ objectPosition: photo.position }}
        />
      ) : (
        <div className="grid size-full content-center justify-items-center gap-3 border-2 border-dashed border-ink/15 rounded-[1.375rem] p-4 text-center">
          <Icon name={photo.icon} className="size-12 transition-transform duration-500 ease-soft group-hover:scale-115 group-hover:-rotate-12" />
          <span className="text-base leading-tight text-ink/70">{photo.alt}</span>
        </div>
      )}
      <figcaption className="absolute inset-x-2.5 bottom-2.5 translate-y-3 rounded-2xl bg-white/92 px-3 py-2 text-center text-[0.95rem] leading-tight opacity-0 transition-[opacity,translate] duration-400 ease-soft group-hover:translate-y-0 group-hover:opacity-100">
        {photo.caption}
      </figcaption>
    </figure>
  ));

  return <Marquee items={photos} secondsPerItem={4.5} reverse className="photo-strip" />;
}
