"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { site } from "@/content";
import { CountUp } from "./CountUp";
import { Eyebrow } from "./Eyebrow";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

const wrap = "mx-auto max-w-[73.75rem] px-5 pt-36 sm:px-7";
const soft = [0.22, 1, 0.36, 1] as const;

function Title({ id, rows }: { id: string; rows: string[] }) {
  return (
    <h2 id={id} className="display mt-7">
      {rows.map((row) => (
        <span key={row} className="block">
          {row}
        </span>
      ))}
    </h2>
  );
}

/** The guidebook I wrote and never open. It agrees with me. */
function Guidebook() {
  const { book } = site.sunhacks;
  const [tries, setTries] = useState(0);
  return (
    <div className="grid justify-items-center gap-5">
      <button
        type="button"
        data-cursor="Open it?"
        aria-label={`The guidebook. ${tries ? book.replies[(tries - 1) % book.replies.length] : "Try to open it"}`}
        onClick={() => setTries((n) => n + 1)}
        className="relative h-80 w-60 [perspective:900px]"
      >
        <span className="absolute inset-y-1.5 right-0 left-2 rounded-r-2xl rounded-l-md border border-line bg-white shadow-soft" />
        <span className="absolute inset-y-2.5 right-1.5 left-2 grid place-items-center rounded-r-xl bg-[#FFFDF5] p-6 text-center text-xl leading-snug">{book.inside}</span>
        <motion.span
          key={tries}
          className="absolute inset-0 flex origin-left flex-col rounded-r-2xl rounded-l-md bg-[#0B7A43] p-6 text-left text-white [backface-visibility:hidden]"
          initial={{ rotateY: 0 }}
          animate={tries ? { rotateY: [0, -62, -54, 0, -7, 0] } : { rotateY: 0 }}
          transition={{ duration: 1.1, times: [0, 0.36, 0.52, 0.72, 0.86, 1], ease: "easeInOut" }}
        >
          <span aria-hidden className="absolute inset-y-0 left-3 w-px bg-white/25" />
          <span className="pl-2 text-[2rem] leading-[1.02] tracking-[-0.055em]">{book.title}</span>
          <span className="mt-3 pl-2 text-base text-white/80">{book.sub}</span>
          <span className="mt-auto w-fit rounded-full bg-[#FFC531] px-3 py-1 text-base text-ink">{book.tag}</span>
        </motion.span>
      </button>
      <p role="status" className="min-h-7 text-center text-lg">
        {tries ? book.replies[(tries - 1) % book.replies.length] : book.hint}
      </p>
    </div>
  );
}

export function SunhacksStory() {
  const s = site.sunhacks;
  const [step, setStep] = useState(0);
  return (
    <section aria-labelledby="sunhacks-title" className={wrap}>
      <div className="text-center">
        <Eyebrow from="mic" to="heart">
          SUNHacks, organiser
        </Eyebrow>
        <Title id="sunhacks-title" rows={s.title} />
      </div>

      <div className="mt-14 grid items-center gap-x-14 gap-y-12 md:grid-cols-[1fr_18rem]">
        <ol className="space-y-6">
          {s.beats.map((beat, i) => (
            <li key={beat.text}>
              <Reveal delay={i * 0.06}>
                <p className="text-muted">{beat.when}</p>
                <p className="mt-1 text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.16] tracking-[-0.055em]">{beat.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Guidebook />
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-[1fr_1.55fr]">
        <Reveal className="grid content-between gap-7 rounded-[1.375rem] bg-[#DDF7E5] p-7 sm:p-8">
          <div>
            <h3 className="text-xl font-semibold">{s.loopTitle}</h3>
            <div role="group" aria-label={s.loopTitle} className="mt-4 flex flex-wrap gap-2">
              {s.loop.map((l, i) => (
                <button
                  key={l.name}
                  type="button"
                  aria-pressed={step === i}
                  onClick={() => setStep(i)}
                  className={`min-h-11 rounded-full px-4 transition-[background-color,color,scale] duration-300 hover:scale-105 active:scale-95 ${step === i ? "bg-ink text-white" : "bg-white"}`}
                >
                  {l.name}
                </button>
              ))}
            </div>
            <p key={step} role="status" className="flash mt-4 block min-h-14 text-xl leading-snug">
              {s.loop[step].line}
            </p>
          </div>
          <p className="text-[2rem] leading-[1.05] tracking-[-0.055em]">{s.last}</p>
        </Reveal>
        <Photo src="/moments/sunhacks.webp" alt="SUNHacks winners and organisers on stage with giant prize cheques" tint="#DDF7E5" className="aspect-[16/10] md:aspect-auto md:min-h-96" sizes="(min-width: 768px) 680px, 100vw" position="50% 70%" />
      </div>
    </section>
  );
}

/** Two dandiya sticks. Tap and they clack. */
function Dandiya() {
  const [clacks, setClacks] = useState(0);
  return (
    <button type="button" aria-label="Clack the dandiya sticks" data-cursor="Clack!" onClick={() => setClacks((n) => n + 1)} className="relative mx-auto block size-40 sm:size-48">
      {[-1, 1].map((side) => (
        <motion.svg
          key={`${side}-${clacks}`}
          viewBox="0 0 40 180"
          aria-hidden
          className="absolute inset-y-0 left-1/2 h-full origin-bottom -translate-x-1/2"
          initial={{ rotate: side * 46 }}
          whileInView={{ rotate: [side * 46, side * 20, side * 34, side * 20, side * 27] }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <rect x="13" y="6" width="14" height="168" rx="7" fill={side < 0 ? "#F4502E" : "#7C3AED"} />
          {[24, 58, 92, 126].map((y, i) => (
            <rect key={y} x="13" y={y} width="14" height="13" fill={["#FFC531", "#17C964", "#FF5FA8", "#7BE4FF"][i]} />
          ))}
        </motion.svg>
      ))}
      <AnimatePresence>
        <motion.span
          key={clacks}
          aria-hidden
          className="absolute -top-4 left-1/2 text-2xl font-semibold whitespace-nowrap text-[#C2410C]"
          initial={{ opacity: 0, scale: 0.4, x: "-50%" }}
          animate={{ opacity: clacks ? [0, 1, 1, 0] : 0, scale: 1.1, x: "-50%", y: -18 }}
          transition={{ duration: 1.1, delay: 0.15, ease: soft }}
        >
          {site.garba.clack[clacks % site.garba.clack.length]}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function GarbaStory() {
  const g = site.garba;
  const [open, setOpen] = useState(0);
  return (
    <section id="garba" aria-labelledby="garba-title" className={`${wrap} scroll-mt-10`}>
      <div className="text-center">
        <Dandiya />
        <div className="mt-7">
          <Eyebrow from="ticket" to="coin">
            Garba Ni Raat, Nashik
          </Eyebrow>
        </div>
        <Title id="garba-title" rows={g.title} />
        <p className="mx-auto mt-6 max-w-[31em] text-xl leading-[1.38] sm:text-[1.375rem]">{g.text}</p>
      </div>

      <div className="relative mt-12">
        <Photo src="/moments/garba.webp" alt="Thousands of people facing a lit stage under a gold chandelier at Garba Ni Raat" tint="#FFE9D6" className="aspect-[4/3] sm:aspect-[2/1]" sizes="(min-width: 1180px) 1120px, 100vw" position="50% 62%" />
        <dl className="relative mx-auto -mt-10 grid max-w-4xl grid-cols-1 gap-3 px-4 sm:-mt-14 sm:grid-cols-3">
          {g.numbers.map((n, i) => (
            <Reveal key={n.label} delay={i * 0.08} className="flex flex-col-reverse rounded-[1.5rem] px-6 py-5 text-center shadow-soft" style={{ background: n.color }}>
              <dt className="mt-1">{n.label}</dt>
              <dd className="text-[2.75rem] leading-none font-bold tracking-[-0.05em] tabular-nums">
                {n.prefix}
                <CountUp value={n.value} />
                {n.suffix}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>

      <div className="mx-auto mt-14 max-w-4xl text-center">
        <h3 className="text-[2rem] tracking-[-0.055em]">{g.jobsTitle}</h3>
        <div role="group" aria-label={g.jobsTitle} className="mt-6 flex flex-wrap justify-center gap-2.5">
          {g.jobs.map((job, i) => (
            <button
              key={job.name}
              type="button"
              aria-pressed={open === i}
              onClick={() => setOpen(i)}
              className="relative min-h-12 rounded-full bg-[#FFE9D6] px-5 text-lg transition-[scale] duration-300 ease-soft hover:scale-105 active:scale-95"
            >
              {open === i && <motion.span layoutId="garba-job" className="absolute inset-0 bg-ink" style={{ borderRadius: 999 }} transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className={`relative transition-colors duration-300 ${open === i ? "text-white" : ""}`}>{job.name}</span>
            </button>
          ))}
        </div>
        <p key={open} role="status" className="flash mt-6 block min-h-20 text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.16] tracking-[-0.055em]">
          {g.jobs[open].line}
        </p>
      </div>
    </section>
  );
}
