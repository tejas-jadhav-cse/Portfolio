"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import type { Project } from "@/content";
import { tintOf } from "@/lib/tint";
import { ProjectImage } from "./ProjectImage";

type CardProps = { project: Project; index: number; total: number; progress: MotionValue<number> };

function DeckCard({ project, index, total, progress }: CardProps) {
  // Each card shrinks a little as the ones after it slide over it
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.05]);

  return (
    <li className="sticky mb-12" style={{ top: `calc(6rem + ${index * 1.25}rem)` }}>
      <motion.div style={{ scale }} className="deck-card origin-top">
        <Link
          href={`/works/${project.slug}`}
          data-cursor="Open it"
          className="group grid gap-6 rounded-[2rem] border border-white p-4 shadow-soft sm:p-8 md:grid-cols-[1fr_1.5fr] md:items-center md:gap-8"
          style={{ background: tintOf(project.color) }}
        >
          <div className="order-2 px-2 pb-2 md:order-1 md:px-0 md:pb-0">
            <p className="text-sm tabular-nums" aria-hidden>
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>
            <h3 className="mt-3 text-3xl tracking-[-0.04em] sm:text-4xl">{project.name}</h3>
            <p className="mt-3 text-base">{project.description}</p>
            <p className="mt-3 text-sm text-muted">
              {project.category} · {project.year}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-base text-white">
              View project
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </div>
          <ProjectImage
            project={project}
            className="order-1 aspect-[4/3] md:order-2 md:aspect-[3/2]"
            sizes="(min-width: 768px) 560px, 100vw"
          />
        </Link>
      </motion.div>
    </li>
  );
}

/** Featured work as a deck of cards that stack up while you scroll. */
export function ProjectDeck({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <ol ref={ref}>
      {projects.map((project, i) => (
        <DeckCard
          key={project.slug}
          project={project}
          index={i}
          total={projects.length}
          progress={scrollYProgress}
        />
      ))}
    </ol>
  );
}
