import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { CountUp } from "@/components/CountUp";
import { DownloadButton } from "@/components/DownloadButton";
import { Eyebrow } from "@/components/Eyebrow";
import { Goodbye } from "@/components/Goodbye";
import { Arrow, Icon } from "@/components/Icon";
import { Months } from "@/components/Months";
import { Photo } from "@/components/Photo";
import { RabbitHoles } from "@/components/RabbitHoles";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Settings } from "@/components/Settings";
import { SkillBoard } from "@/components/SkillBoard";
import { Statement } from "@/components/Statement";
import { site } from "@/content";
import { aboutSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: site.seo.about.title },
  description: site.seo.about.description,
  alternates: { canonical: "/about" },
};

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;
const wrap = "mx-auto max-w-[73.75rem] px-5 sm:px-7";

/** Turns **bold** into bold */
const rich = (text: string) =>
  text.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold">
        {part}
      </strong>
    ) : (
      part
    ),
  );

export default function About() {
  const { education, school, paper } = site;

  return (
    <>
      <JsonLd graph={aboutSchema} />
      <section className={`${wrap} pt-32 text-center sm:pt-36`}>
        <div className="rise mx-auto size-62.5 overflow-hidden rounded-full bg-[#4b63f0]">
          <Image
            src={site.photo}
            alt={`${site.name}, drawn as a cartoon with glasses, a beard and a big smile`}
            width={640}
            height={640}
            priority
            className="size-full"
          />
        </div>
        <h1 className="mt-7 text-[clamp(2.875rem,5.4vw,4.375rem)] leading-none tracking-[-0.055em]">
          <RisingName />
        </h1>
        <p className="rise mt-2.5 text-[1.3125rem] tracking-[-0.04em] text-muted" style={delay(0.2)}>
          {site.tagline}
        </p>
        <p className="rise mx-auto mt-5 max-w-[34em] text-xl leading-[1.38] tracking-[-0.04em]" style={delay(0.22)}>
          {site.bio}
        </p>
        <ul className="mt-7 flex flex-wrap justify-center gap-2.5">
          {site.hats.map((hat, i) => (
            <li
              key={hat.label}
              className="rise group flex items-center gap-2.5 rounded-full border border-line px-4.5 py-2.5 tracking-[-0.04em]"
              style={delay(0.25 + i * 0.06)}
            >
              <Icon name={hat.icon} className="size-6 transition-transform duration-500 ease-soft group-hover:scale-125 group-hover:-rotate-12" />
              {hat.label}
            </li>
          ))}
        </ul>
        <div className="rise mt-7 flex justify-center" style={delay(0.6)}>
          <DownloadButton dark />
        </div>
        <Statement text={site.story} className="mx-auto mt-24 max-w-[26em] text-[clamp(1.75rem,3.2vw,2.625rem)] leading-[1.18]" />
      </section>

      <section className={`${wrap} pt-32 text-center`}>
        <Eyebrow as="h2" from="rook" to="globe">
          Still a student, officially
        </Eyebrow>
        <div className="mt-11 grid items-center gap-x-18 gap-y-11 text-left md:grid-cols-[minmax(0,25rem)_1fr]">
          <Photo src={education.image} alt={education.alt} tint="#DDEBFF" className="aspect-[4/5]" sizes="(min-width: 768px) 400px, 100vw" position="22% 50%" />
          <Reveal>
            <h3 className="text-[2.5rem] leading-[1.08] tracking-[-0.055em]">{education.school}</h3>
            <p className="mt-2 text-xl tracking-[-0.04em]">
              {education.course}
              <br />
              {education.period}
            </p>
            <dl className="mt-7 flex gap-16">
              {education.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd className="text-[4.125rem] leading-none font-bold tracking-[-0.05em] tabular-nums">
                    <CountUp value={fact.value} />
                    {fact.suffix}
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="mt-7 space-y-3 text-xl leading-[1.3] tracking-[-0.04em]">
              {education.points.map((point) => (
                <li key={point} className="group flex items-baseline gap-3.5">
                  <Arrow className="w-4.5 transition-transform duration-300 ease-soft group-hover:translate-x-1.5" />
                  <span>{rich(point)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="mt-14">
          <p className="mx-auto max-w-[24em] text-[1.75rem] leading-[1.16] tracking-[-0.055em]">{education.rolesTitle}</p>
          <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
            {education.roles.map((role, i) => (
              <li
                key={role}
                className={`rounded-full px-4.5 py-2 transition-[scale,rotate] duration-300 ease-soft hover:scale-108 hover:-rotate-2 ${i < 2 ? "bg-ink text-white" : "bg-[#FFE1EC]"}`}
              >
                {role}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* My school */}
      <section className={`${wrap} pt-32`}>
        <Reveal>
          <div className="group grid items-center gap-8 overflow-hidden rounded-[2rem] bg-[#DDEBFF] p-7 sm:p-12 md:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="w-fit rounded-full bg-ink px-4 py-1.5 text-base text-white">Where it all started</p>
              <h2 className="display mt-5">{school.name}</h2>
              <p className="mt-3 text-xl font-semibold tracking-[-0.04em]">{school.full}</p>
              <p className="mt-3 max-w-[27em] text-xl leading-[1.38]">{school.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {school.gifts.map((gift) => (
                  <li key={gift} className="rounded-full bg-white px-4 py-1.5 transition-[scale] duration-300 hover:scale-110">
                    {gift}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-base text-[#33333a]">{school.detail}</p>
            </div>
            <div className="relative">
              <span aria-hidden className="float-a absolute -top-2 left-[8%] h-7 w-20 rounded-full bg-white before:absolute before:-top-4 before:left-5 before:size-10 before:rounded-full before:bg-white" />
              <span aria-hidden className="float-b absolute top-[18%] right-[2%] h-5 w-14 rounded-full bg-white before:absolute before:-top-3 before:left-3 before:size-7 before:rounded-full before:bg-white" />
              <Image
                src="/moments/navodaya.webp"
                alt="A drawing of a school building with columns and a blue dome"
                width={620}
                height={560}
                sizes="(min-width: 768px) 460px, 90vw"
                className="relative w-full transition-transform duration-700 ease-soft group-hover:-translate-y-2 group-hover:scale-[1.03]"
              />
              <a href={school.credit.url} target="_blank" rel="noopener noreferrer" className="relative mt-2 block text-center text-xs text-[#4a5a78] underline underline-offset-2">
                {school.credit.text}
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className={`${wrap} pt-36 text-center`}>
        <Eyebrow as="h2" from="calendar" to="heart">
          42 months of me
        </Eyebrow>
        <Months />
      </section>

      <section className={`${wrap} pt-36 text-center`}>
        <Eyebrow as="h2" from="laptop" to="door">
          Where I sat
        </Eyebrow>
        <ol className="mt-10 grid gap-6.5 sm:grid-cols-2 lg:grid-cols-3">
          {site.experience.map((job, i) => (
            <li key={job.company + job.role}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="h-full rounded-[1.75rem] border border-line bg-linear-to-b from-[#fafafb] to-white px-8 pt-10 pb-9 transition-[translate,box-shadow] duration-500 ease-soft hover:-translate-y-2 hover:shadow-soft">
                  <p className="text-[1.625rem] font-bold tracking-[-0.05em]">{job.company}</p>
                  <h3 className="mt-5 text-[1.8125rem] leading-[1.1] tracking-[-0.055em]">{job.role}</h3>
                  <p className="mt-2 text-muted">{job.period}</p>
                  <p className="mx-auto mt-4 max-w-[23em]">{job.summary}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${wrap} pt-36 text-center`}>
        <Eyebrow as="h2" from="cursor" to="lock">
          Plugged in
        </Eyebrow>
        <p className="mt-6 text-xl">Every skill, coloured by which part of me uses it.</p>
        <SkillBoard />
      </section>

      <section className={`${wrap} pt-36 text-center`}>
        <Eyebrow as="h2" from="globe" to="smile">
          My rabbit holes
        </Eyebrow>
        <p className="mt-6 text-xl">Yes, I read real books. Please don’t ask which page I’m on.</p>
        <RabbitHoles />
      </section>

      <section className={`${wrap} pt-36 text-center`}>
        <Eyebrow as="h2" from="star" to="ticket">
          Small wins, written down
        </Eyebrow>
        <ul className="mx-auto mt-10 max-w-4xl border-b border-line text-left">
          {site.wins.map((win) => (
            <li key={win.title} className="border-t border-line">
              <Reveal>
                <div className="group relative flex flex-wrap items-baseline justify-between gap-x-7 gap-y-1 py-5.5 transition-[padding] duration-500 ease-soft">
                  <Icon
                    name={win.icon}
                    className="absolute top-1/2 left-0 size-9 -translate-y-1/2 scale-0 -rotate-90 transition-transform duration-500 ease-soft group-hover:scale-100 group-hover:rotate-0"
                  />
                  <h3 className="text-[1.625rem] leading-[1.15] tracking-[-0.05em] transition-transform duration-500 ease-soft group-hover:translate-x-13">
                    {win.title}
                  </h3>
                  <p className="text-muted">{win.detail}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* The paper */}
      <section className={`${wrap} pt-36 text-center`}>
        <Eyebrow as="h2" from="paper" to="rocket">
          Started research
        </Eyebrow>
        <Reveal className="mx-auto mt-9 max-w-4xl">
          <div className="group relative overflow-hidden rounded-[2rem] bg-ink px-7 py-12 text-white sm:px-14">
            <div aria-hidden className="stars absolute inset-0" />
            <Icon name="rocket" className="fly relative mx-auto size-20" />
            <h3 className="relative mx-auto mt-5 max-w-[22em] text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.12] tracking-[-0.055em]">{paper.title}</h3>
            <p className="relative mt-4 text-white/75">{paper.where}</p>
            <p className="relative mt-1 text-[#FFC531]">{paper.joke}</p>
            <a
              href={`https://orcid.org/${site.orcid}`}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 text-ink transition-[scale] duration-300 ease-soft hover:scale-105"
            >
              <span aria-hidden className="grid size-7 place-items-center rounded-full bg-[#A6CE39] text-sm font-bold tracking-normal">
                iD
              </span>
              ORCID {site.orcid}
            </a>
          </div>
        </Reveal>
      </section>

      <section className={`${wrap} pt-36 text-center`}>
        <Eyebrow as="h2" from="globe" to="heart">
          Work I did for free
        </Eyebrow>
        <p className="mt-6 text-xl">Salary: ₹0. Would do it again.</p>
        <ul className="mt-8 grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
          {site.volunteering.map((v, i) => (
            <li key={v.name} className={i === 0 ? "lg:col-span-3 sm:col-span-2" : ""}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <div
                  className="flex h-full items-center justify-between gap-4 rounded-[1.5rem] px-6 py-5 transition-[scale] duration-300 ease-soft hover:scale-[1.02]"
                  style={{ background: ["#DDEBFF", "#DDF7E5", "#FFE1EC", "#FFF1C2", "#EFEBFF", "#FFE9D6"][i % 6] }}
                >
                  <div>
                    <h3 className={i === 0 ? "text-4xl tracking-[-0.055em]" : "text-xl font-semibold tracking-[-0.045em]"}>{v.name}</h3>
                    <p className="text-[#33333a]">{v.role}</p>
                  </div>
                  <span className="rounded-full bg-ink px-3 py-1 text-base text-white">{v.year}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} pt-36 text-center`}>
        <Eyebrow as="h2" from="smile" to="pot">
          Factory settings
        </Eyebrow>
        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Settings />
          <div className="flex min-h-80 flex-col rounded-[1.75rem] bg-[#FFE1EC] p-7 text-left">
            <h3 className="text-[1.75rem] leading-[1.1] tracking-[-0.055em]">How much I talk, by minute</h3>
            <Bars />
          </div>
          <div className="group flex min-h-72 flex-col rounded-[1.75rem] bg-[#FFE9D6] p-7 text-left md:max-lg:col-span-2">
            <h3 className="text-[1.75rem] tracking-[-0.055em]">Runs on biryani</h3>
            <p className="mt-2 text-xl leading-snug">Navodaya hostel. Night. Kilometres on foot for one plate. I still have the friends.</p>
            <Icon name="pot" className="mt-auto size-32 self-end" />
          </div>
        </div>
      </section>

      <Goodbye page="about" />
    </>
  );
}

function Bars() {
  const top = Math.max(...site.talk);
  return (
    <Reveal className="mt-auto pt-6">
      <div role="img" aria-label="I am nearly silent for nine minutes, then I do not stop" className="flex h-40 items-end gap-1.5">
        {site.talk.map((v, i) => (
          <span key={i} className="flex h-full flex-1 flex-col justify-end text-center text-xs">
            <span className="talk-bar block rounded-md" style={{ height: `${Math.max(2, (v / top) * 86)}%`, background: i > 8 ? "#FF5FA8" : "#EDB4CB", animationDelay: `${i * 90}ms` }} />
            <span className="mt-1.5">{i + 1}</span>
          </span>
        ))}
      </div>
    </Reveal>
  );
}

function RisingName() {
  return site.name.split(" ").map((word, i) => (
    <span key={word}>
      <span className="word-mask">
        <span className="word-rise" style={delay(0.08 + i * 0.08)}>
          {word}
        </span>
      </span>{" "}
    </span>
  ));
}
