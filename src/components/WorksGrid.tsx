"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { site, type Project } from "@/content";
import { Arrow, Icon } from "./Icon";
import { ProjectCard } from "./ProjectCard";

export function WorksGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", ...new Set(projects.map((p) => p.category))];
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter by category" className="rise mb-14 flex flex-wrap justify-center gap-2">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className="relative rounded-full border border-line px-5 py-2.5 text-base"
          >
            {filter === name && (
              <motion.span
                layoutId="filter-highlight"
                className="absolute -inset-px bg-ink"
                style={{ borderRadius: 999 }}
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <span className={`relative transition-colors duration-300 ${filter === name ? "text-white" : ""}`}>
              {name}
            </span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "project" : "projects"} shown
      </p>

      <motion.ul layout="position" className="relative grid gap-x-6 gap-y-14 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project) => (
            <motion.li
              key={project.slug}
              layout="position"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
          {filter === "All" && (
            <motion.li
              key="more"
              layout="position"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href={site.more.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-64 flex-col justify-between rounded-[2rem] bg-[#FFC531] p-7 transition-[scale] duration-500 ease-soft hover:scale-[1.02] active:scale-[0.98] sm:p-9 md:aspect-[8/5.4]"
              >
                <Icon name="laptop" className="size-16 transition-transform duration-500 ease-soft group-hover:-rotate-12 group-hover:scale-115" />
                <span>
                  <span className="title flex items-center justify-between gap-4">
                    {site.more.title}
                    <Arrow className="w-10 transition-transform duration-500 ease-soft group-hover:translate-x-2" />
                  </span>
                  <span className="mt-3 block text-xl leading-snug">{site.more.text}</span>
                </span>
              </a>
            </motion.li>
          )}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
