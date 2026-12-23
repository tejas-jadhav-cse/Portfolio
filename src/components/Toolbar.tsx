"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { setTool, useTool, type Tool } from "./tool-store";

const tools: { id: Tool; label: string; key: string; path: string }[] = [
  { id: "browse", label: "Browse", key: "V", path: "M5 3l13 8-6 1.5L9 18z" },
  { id: "inspect", label: "Inspect", key: "I", path: "M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M9 9h6v6H9z" },
  { id: "note", label: "Note", key: "N", path: "M4 5h16v11H11l-5 4v-4H4zM8 9.5h8M8 12.5h5" },
];

const hints: Record<Tool, string> = {
  browse: "",
  inspect: "Hover or tap anything to see how it’s built. Esc to stop.",
  note: "Click anywhere to pin a note for me. Esc to stop.",
};

/** A tiny design-tool toolbar: browse, inspect how it's built, or leave a note. */
export function Toolbar() {
  const tool = useTool();
  const [scrolled, setScrolled] = useState(false);
  // Stays out of the way on the first screen; always there while a tool is in use
  const shown = scrolled || tool !== "browse";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "Escape") return setTool("browse");
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable], dialog")) return;
      const match = tools.find((t) => t.key === event.key.toUpperCase());
      if (match) setTool(match.id);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <p
        role="status"
        data-tool-ui
        className={`fixed inset-x-4 top-24 z-[46] mx-auto w-fit max-w-full rounded-full bg-ink px-4 py-2 text-center text-sm text-white shadow-soft transition-[opacity,transform] duration-300 md:top-20 ${
          hints[tool] ? "opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        {hints[tool]}
      </p>

      <div
        role="toolbar"
        aria-label="Page tools"
        data-tool-ui
        inert={!shown}
        className={`fixed bottom-4 left-1/2 z-[45] flex -translate-x-1/2 gap-1 rounded-full border border-line bg-white p-1 shadow-soft transition-[opacity,translate] duration-300 ease-soft sm:bottom-6 ${
          shown ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        {tools.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-label={`${t.label} (${t.key})`}
            aria-pressed={tool === t.id}
            onClick={() => setTool(t.id)}
            className="relative flex h-10 items-center gap-2 rounded-full px-3 text-sm"
          >
            {tool === t.id && (
              <motion.span
                layoutId="tool-highlight"
                className="absolute inset-0 bg-ink"
                style={{ borderRadius: 999 }}
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className={`relative size-5 transition-colors ${tool === t.id ? "text-white" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={t.path} />
            </svg>
            {tool === t.id && <span className="relative pr-1 text-white">{t.label}</span>}
          </button>
        ))}
      </div>
    </>
  );
}
