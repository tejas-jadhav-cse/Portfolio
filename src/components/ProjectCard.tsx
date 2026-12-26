"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import Link from "next/link";
import type { PointerEvent } from "react";
import type { Project } from "@/content";
import { tintOf } from "@/lib/tint";
import { ProjectImage } from "./ProjectImage";

const spring = { stiffness: 220, damping: 22 };

/** A card that tilts gently towards the pointer. */
export function ProjectCard({ project }: { project: Project }) {
  const reduced = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, spring);
  const rotateY = useSpring(ry, spring);

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    ry.set(((event.clientX - box.left) / box.width - 0.5) * 8);
    rx.set(-((event.clientY - box.top) / box.height - 0.5) * 8);
  }

  return (
    <Link href={`/works/${project.slug}`} className="group block" data-cursor="Still warm">
      <div
        onPointerMove={onPointerMove}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
      >
        <motion.div
          className="rounded-[2rem] p-4 sm:p-8"
          style={{ background: tintOf(project.color), rotateX, rotateY, transformPerspective: 900 }}
        >
          <ProjectImage project={project} className="aspect-[8/5]" sizes="(min-width: 768px) 480px, 100vw" />
        </motion.div>
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-2">
        <h3 className="text-[1.9rem] leading-tight tracking-[-0.055em]">{project.name}</h3>
        <p className="text-base text-muted">
          {project.category} · {project.year}
        </p>
      </div>
      <p className="mt-1 px-2 text-[#33333a]">{project.description}</p>
    </Link>
  );
}
