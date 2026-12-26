"use client";

import { motion } from "motion/react";
import Image from "next/image";
import type { Project } from "@/content";

type Props = {
  project: Project;
  className: string; // aspect ratio
  sizes: string;
  alt?: string;
  eager?: boolean;
};

/** The picture itself: a curtain in the project's colour lifts to reveal it. */
export function ProjectImage({ project, className, sizes, alt = `Screenshot of ${project.name}`, eager }: Props) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-white shadow-soft ${className}`}>
      <div className="absolute inset-0 transition-transform duration-700 ease-soft group-hover:scale-[1.06]">
        <Image
          src={project.image}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className="object-cover object-top"
        />
      </div>
      {!eager && (
        <motion.div
          aria-hidden
          data-curtain
          className="absolute inset-0 origin-top"
          style={{ background: `color-mix(in srgb, ${project.color} 30%, white)` }}
          initial={{ scaleY: 1 }}
          whileInView={{ scaleY: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
        />
      )}
    </div>
  );
}
