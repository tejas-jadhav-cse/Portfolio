import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CountUp } from "@/components/CountUp";
import { DownloadButton } from "@/components/DownloadButton";
import { Lab } from "@/components/Lab";
import { Marquee } from "@/components/Marquee";
import { Moments } from "@/components/Moments";
import { Orbit } from "@/components/Orbit";
import { PillButton } from "@/components/PillButton";
import { ProjectDeck } from "@/components/ProjectDeck";
import { ReadingText } from "@/components/ReadingText";
import { Reveal } from "@/components/Reveal";
import { RisingWords } from "@/components/RisingWords";
import { Signature } from "@/components/Signature";
import { StickerBoard } from "@/components/StickerBoard";
import { site } from "@/content";
import { emailHref, whatsappHref } from "@/lib/links";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

export default function Home() {
  const featured = site.projects.filter((p) => p.featured).slice(0, 3);
  const whatsapp = whatsappHref();

  return (
    <>
      {/* Hero */}
      <section
        data-cursor={`Hi, I’m ${site.name}`}
        className="flex min-h-[88svh] flex-col items-center justify-center px-5 pt-28 pb-10 text-center"
      >
        <div className="rise mb-10">
          <Signature />
        </div>
        <h1 className="display max-w-3xl">
          <RisingWords text={site.headline} start={0.08} />
        </h1>
        <p className="rise mt-7 max-w-xl text-lg text-muted sm:text-xl" style={delay(0.4)}>
          {site.intro}
        </p>
        <div className="rise mt-7" style={delay(0.5)}>
          <DownloadButton />
        </div>
      </section>

      {/* Skills, then photos drifting the other way */}
      <section aria-label="Skills and tools" className="rise" style={delay(0.6)}>
        <Marquee
          items={site.skills.map((skill) => (
            <span key={skill} className="block rounded-full border border-line px-6 py-3 text-base whitespace-nowrap">
              {skill}
            </span>
          ))}
        />
      </section>
      <section aria-label="Moments" className="mt-6">
        <Moments />
      </section>

      {/* About */}
      <section className="mx-auto flex min-h-[80svh] max-w-3xl flex-col items-center justify-center px-5 py-32 text-center">
        <ReadingText
          text={site.about}
          className="text-[clamp(1.625rem,1.3rem+1.4vw,2.5rem)] leading-[1.2] tracking-[-0.03em]"
        />
        <Reveal className="mt-10">
          <PillButton href="/about" variant="light">
            More about me
          </PillButton>
        </Reveal>
      </section>

      <Lab />

      {/* Numbers, with stickers to play with */}
      <section aria-label="In numbers" className="mx-auto max-w-5xl px-5 py-24">
        <StickerBoard stickers={site.skills}>
          <dl className="mx-auto grid max-w-4xl gap-16 text-center sm:grid-cols-3 sm:gap-6">
            {site.numbers.map((n, i) => (
              <Reveal key={n.label} delay={i * 0.1} className="flex flex-col-reverse items-center gap-3">
                <dt className="text-base text-muted">{n.label}</dt>
                <dd className="text-7xl tracking-[-0.05em] tabular-nums sm:text-8xl">
                  {n.value === null ? (
                    <span className="text-ink/20" title="Add your real number in src/content.ts">
                      [#]
                    </span>
                  ) : (
                    <CountUp value={n.value} />
                  )}
                  <span className="text-accent">{n.suffix}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </StickerBoard>
      </section>

      {/* Featured work */}
      <section aria-labelledby="work-title" className="mx-auto max-w-5xl px-5 py-32">
        <Reveal className="mb-14 text-center">
          <h2 id="work-title" className="title">
            Selected work
          </h2>
          <p className="mt-4 text-muted">A few things I have made.</p>
        </Reveal>

        <ProjectDeck projects={featured} />

        <Reveal className="mt-6 text-center">
          <Link
            href="/works"
            className="inline-block rounded-full border border-line px-6 py-3 text-base transition-transform duration-300 hover:scale-[1.04]"
          >
            View all work
          </Link>
        </Reveal>
      </section>

      {/* Contact */}
      <section
        aria-labelledby="contact-title"
        className="flex flex-col items-center justify-center px-5 py-32 text-center"
      >
        <Reveal className="-mx-5 self-stretch">
          <Orbit />
        </Reveal>
        <Reveal className="mt-10">
          <h2 id="contact-title" className="display">
            Let’s talk.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-muted">
            Have a role, a project or a question? Email me or send a message on WhatsApp.
          </p>
        </Reveal>
        <Reveal delay={0.12} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <PillButton href={emailHref} cursor="Say hi">
            Email me
          </PillButton>
          <PillButton href={whatsapp} variant="light" external cursor="Say hi">
            WhatsApp
          </PillButton>
        </Reveal>
        {(!emailHref || !whatsapp) && (
          <p className="mt-5 text-sm text-muted">
            [Placeholder] Add your email and WhatsApp number in src/content.ts to switch these on.
          </p>
        )}
      </section>
    </>
  );
}
