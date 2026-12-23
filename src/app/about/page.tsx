import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { PillButton } from "@/components/PillButton";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, ${site.role} in ${site.city}: skills, experience and education.`,
  alternates: { canonical: "/about" },
};

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 sm:py-28">
      <Reveal>
        <h2 className="title mb-12 text-center">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}

export default function About() {
  const hasPhoto = existsSync(path.join(process.cwd(), "public", site.photo));

  return (
    <>
      <section className="flex flex-col items-center px-5 pt-32 pb-12 text-center sm:pt-40">
        <div className="rise relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[2rem] border border-line shadow-soft">
          {hasPhoto ? (
            <Image
              src={site.photo}
              alt={`Portrait of ${site.name}`}
              fill
              sizes="320px"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          ) : (
            <div className="grid size-full place-items-center bg-[#f7f7f9] p-6 text-sm text-muted">
              <span className="rounded-full border border-dashed border-ink/30 px-4 py-2">
                Photo placeholder
              </span>
            </div>
          )}
        </div>
        <h1 className="display rise mt-10" style={delay(0.08)}>
          {site.name}
        </h1>
        <p className="rise mt-5 text-muted sm:text-xl" style={delay(0.16)}>
          {site.role} · {site.city}
        </p>
      </section>

      <Section title="My story">
        <div className="mx-auto max-w-xl space-y-6 text-center text-lg sm:text-xl">
          {site.story.map((paragraph) => (
            <Reveal key={paragraph}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title="Skills and tools">
        <Reveal>
          <ul className="flex flex-wrap justify-center gap-3">
            {site.skills.map((skill) => (
              <li key={skill} className="rounded-full border border-line px-5 py-2.5 text-base">
                {skill}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section title="Experience">
        <ol className="border-t border-line">
          {site.experience.map((job) => (
            <li key={`${job.role}-${job.company}-${job.period}`} className="border-b border-line">
              <Reveal className="grid gap-2 py-8 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <p className="text-base text-muted">{job.period}</p>
                <div>
                  <h3 className="text-2xl tracking-[-0.03em]">{job.role}</h3>
                  <p className="text-base text-muted">{job.company}</p>
                  <p className="mt-3">{job.summary}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Education">
        <ol className="border-t border-line">
          {site.education.map((item) => (
            <li key={`${item.course}-${item.school}`} className="border-b border-line">
              <Reveal className="grid gap-2 py-8 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <p className="text-base text-muted">{item.period}</p>
                <div>
                  <h3 className="text-2xl tracking-[-0.03em]">{item.course}</h3>
                  <p className="text-base text-muted">{item.school}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Reveal className="flex flex-wrap justify-center gap-3 px-5 pt-8 pb-32">
        <PillButton href={site.cv} download arrow="down">
          Download me
        </PillButton>
        <PillButton href="/contact" variant="light">
          Get in touch
        </PillButton>
      </Reveal>
    </>
  );
}
