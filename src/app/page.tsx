import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Art } from "@/components/Art";
import { Chat } from "@/components/Chat";
import { CountUp } from "@/components/CountUp";
import { DesignBoard } from "@/components/DesignBoard";
import { Eyebrow } from "@/components/Eyebrow";
import { Goodbye } from "@/components/Goodbye";
import { HeroActions } from "@/components/HeroActions";
import { HeroCursors } from "@/components/HeroCursors";
import { Hobbies } from "@/components/Hobbies";
import { Icon } from "@/components/Icon";
import { Kitchen } from "@/components/Kitchen";
import { Lab } from "@/components/Lab";
import { Marquee } from "@/components/Marquee";
import { NasaStory } from "@/components/NasaStory";
import { Photo } from "@/components/Photo";
import { PhotoStrip } from "@/components/PhotoStrip";
import { PillButton } from "@/components/PillButton";
import { ProjectDeck } from "@/components/ProjectDeck";
import { Reveal } from "@/components/Reveal";
import { RisingWords } from "@/components/RisingWords";
import { RoleCursor, type RoleName } from "@/components/RoleCursor";
import { Room } from "@/components/Room";
import { Statement } from "@/components/Statement";
import { site } from "@/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;
const wrap = "mx-auto max-w-[73.75rem] px-5 sm:px-7";

// Each place gets its own handwriting, as in the design
const hands = [
  "font-extrabold",
  "font-light tracking-[0.22em]",
  "font-semibold italic",
  "font-bold tracking-[-0.08em]",
  "font-light",
  "font-semibold tracking-[0.04em]",
];

const roles: { role: RoleName; at: string }[] = [
  { role: "Designer", at: "left-[4%] top-24" },
  { role: "Host", at: "left-[56%] top-26" },
  { role: "Closer", at: "left-0 top-[16.4rem]" },
  { role: "Cook", at: "left-1/2 top-[17rem]" },
];

function Caption({ text, className }: { text: string[]; className: string }) {
  return (
    <figcaption className={`mx-auto max-w-[17em] text-center text-xl leading-[1.28] tracking-[-0.04em] ${className}`}>
      {text[0]}
      <strong className="font-semibold">{text[1]}</strong>
      {text[2]}
    </figcaption>
  );
}

export default function Home() {
  const { event, festival } = site.moments;

  return (
    <>
      {/* Hello */}
      <div className="flex min-h-[calc(100svh-7rem)] flex-col">
        <DesignBoard>
          <HeroCursors />
          <div data-el="badge" className="rise relative mb-6 sm:mb-8">
            <Eyebrow from="mic" to="pot">{`${site.name}, ${site.city}`}</Eyebrow>
          </div>
          <h1 data-el="headline" className="hero-title relative">
            {site.headline.map((row, i) => (
              <span key={row} className="block">
                <RisingWords text={row} start={0.08 + i * 0.16} />
              </span>
            ))}
          </h1>
          <p data-el="intro" className="rise relative mt-6 max-w-[31em] text-xl leading-[1.32] tracking-[-0.045em] sm:text-[1.375rem]" style={delay(0.45)}>
            {site.intro}
          </p>
          <div className="rise mt-7" style={delay(0.55)}>
            <HeroActions />
          </div>
          <Kitchen className="rise relative z-10 mt-5 w-22 xl:absolute xl:right-[8%] xl:bottom-[9%] xl:mt-0 xl:w-40" />
        </DesignBoard>
        <section aria-label="Places I have worked with" className="rise pb-3" style={delay(0.65)}>
          <Marquee
            items={site.places.map((place, i) => (
              <span key={place} className={`block pr-16 text-2xl whitespace-nowrap text-[#75757e] sm:text-[1.625rem] ${hands[i % hands.length]}`}>
                {place}
              </span>
            ))}
            secondsPerItem={4.2}
          />
        </section>
      </div>

      <section aria-label="Photos" className="rise" style={delay(0.75)}>
        <PhotoStrip />
      </section>

      {/* How I work, in one breath */}
      <section className={`${wrap} pt-32 text-center sm:pt-36`}>
        <Statement text={site.statement} className="text-[clamp(2rem,4.1vw,3.5rem)] leading-[1.13]" />
      </section>

      {/* Two rooms, four numbers */}
      <section aria-label="Events and numbers" className={`${wrap} grid items-start gap-x-12 gap-y-16 pt-28 md:grid-cols-2 lg:grid-cols-3`}>
        <figure>
          <Reveal>
            <Icon name="ticket" className="mx-auto size-14.5" />
            <Caption text={event.text} className="mt-3 mb-5.5" />
          </Reveal>
          <Photo src={event.image} alt={event.alt} tint="#EFEBFF" className="aspect-[1/1.05]" sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw" position="56% 50%" />
        </figure>
        <figure className="relative md:mt-26">
          <Icon name="star" className="float-b absolute -top-7 -right-4 z-10 size-17 lg:-right-6" />
          <Photo src={festival.image} alt={festival.alt} tint="#FFE9D6" className="aspect-[4/3]" sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw" />
          <Reveal>
            <Caption text={festival.text} className="mt-5.5" />
          </Reveal>
        </figure>
        <div className="mx-auto w-full max-w-sm text-center md:max-lg:col-span-2 lg:mt-37">
          <Eyebrow from="smile" to="coin">
            Counted twice
          </Eyebrow>
          <div className="relative mt-11 min-h-[20.5rem]">
            <dl className="grid grid-cols-2 gap-x-3 gap-y-[5.5rem]">
              {site.numbers.map((n) => (
                <div key={n.label} className="flex flex-col-reverse">
                  <dt className="mt-2 tracking-[-0.04em]">{n.label}</dt>
                  <dd className="text-[3.125rem] leading-none font-bold tracking-[-0.05em] tabular-nums">
                    {n.prefix}
                    <CountUp value={n.value} />
                    {n.suffix}
                  </dd>
                </div>
              ))}
            </dl>
            {roles.map(({ role, at }, i) => (
              <RoleCursor key={role} role={role} className={at} delay={0.2 + i * 0.15} />
            ))}
          </div>
        </div>
      </section>

      <NasaStory />

      {/* My favourite review */}
      <section className={`${wrap} pt-36 text-center`}>
        <Eyebrow as="h2" from="heart" to="laptop">
          My favourite review
        </Eyebrow>
        <div className="mt-9">
          <Chat />
        </div>
      </section>

      {/* Work */}
      <section className={`${wrap} pt-36 text-center`}>
        <Eyebrow as="h2" from="cursor" to="globe">
          Things that left my laptop
        </Eyebrow>
        <ul className="mt-9 grid gap-x-7 gap-y-12 md:grid-cols-3">
          {site.things.map(
            (thing, i) =>
              thing.short && (
                <li key={thing.id}>
                  <Reveal delay={(i % 3) * 0.08}>
                    <Link href={`/works#${thing.id}`} data-cursor="Ooh, tell me more" className="group block">
                      <div className="transition-transform duration-500 ease-soft group-hover:-translate-y-2">
                        <Art name={thing.art} tint={thing.tint} />
                      </div>
                      <h3 className="mt-6 text-[1.9375rem] leading-[1.08] tracking-[-0.055em] md:text-[1.6rem] lg:text-[1.9375rem]">
                        {thing.short.title}
                      </h3>
                      <p className="mx-auto mt-3.5 max-w-[22em] text-[#33333a]">{thing.short.text}</p>
                    </Link>
                  </Reveal>
                </li>
              ),
          )}
        </ul>
      </section>

      <section aria-labelledby="live-title" className="mx-auto max-w-[66rem] px-5 pt-32">
        <Reveal className="mb-10 text-center">
          <h2 id="live-title" className="title">
            Fresh out of the oven.
          </h2>
          <p className="mt-3 text-xl">All live. Open one before it gets cold.</p>
        </Reveal>
        <ProjectDeck projects={site.projects.filter((p) => p.featured)} />
        <div className="mt-4 text-center">
          <PillButton href="/works" variant="light">
            There’s more, obviously
          </PillButton>
        </div>
      </section>

      <div className="pt-24">
        <Lab />
      </div>

      <div className="pt-16">
        <Room />
      </div>

      {/* Off duty */}
      <section className={`${wrap} pt-32 text-center`}>
        <Eyebrow as="h2" from="cube" to="chocolate">
          When the laptop is shut
        </Eyebrow>
        <Hobbies />
      </section>

      <Goodbye page="home" />
    </>
  );
}
