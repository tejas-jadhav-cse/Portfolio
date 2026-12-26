"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content";
import { DownloadButton } from "./DownloadButton";
import { InterruptButton } from "./Interrupt";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/works", label: "Works" },
  { href: "/contact", label: "Contact" },
];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

/** My name. The cursor tag says something new each time, and nothing repeats until every line has had a turn. */
function Name() {
  const lines = site.nameSays;
  const [line, setLine] = useState(lines[0]);
  const waiting = useRef(lines.slice(1));
  // Picked on the way out, so the next line is ready before the pointer comes back
  const next = () => {
    if (!waiting.current.length) waiting.current = lines.filter((l) => l !== line);
    setLine(waiting.current.splice(Math.floor(Math.random() * waiting.current.length), 1)[0]);
  };
  return (
    <Link href="/" data-cursor={line} onPointerLeave={next} className="flex min-h-11 items-center text-[1.375rem] tracking-[-0.05em]">
      {site.name}
    </Link>
  );
}

/** Fades a white pill in behind its parent: only opacity changes. */
function PillBackground({ visible }: { visible: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute inset-0 rounded-full border border-line bg-white shadow-soft transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const dialog = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && el.open) {
      el.close();
    }
    if (!open) {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [open, lenis]);

  const highlighted = hovered ?? links.find((l) => isActive(pathname, l.href))?.href;

  return (
    <header>
      {/* Name and button sit at the top of the page and scroll away with it */}
      <div className="absolute inset-x-0 top-0 z-30 mx-auto flex h-24 max-w-[81.25rem] items-center justify-between px-5 sm:px-7">
        <Name />
        <InterruptButton className="hidden min-h-12 items-center rounded-full bg-ink px-6.5 text-base tracking-[-0.03em] text-white transition-[scale,background-color] duration-300 ease-soft hover:scale-[1.04] hover:bg-[#2a2933] active:scale-95 md:flex">
          Interrupt me
        </InterruptButton>
      </div>

      {/* Desktop menu */}
      <nav
        aria-label="Main"
        className="pointer-events-none fixed inset-x-0 top-5 z-40 hidden justify-center md:flex"
      >
        <div data-el="tabs" className="pointer-events-auto relative rounded-full p-1.5">
          <span aria-hidden className="absolute inset-0 rounded-full bg-white shadow-[0_4px_28px_rgb(12_12_16/0.07)]" />
          <PillBackground visible={scrolled} />
          <ul className="relative flex gap-1.5" onMouseLeave={() => setHovered(null)}>
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  onMouseEnter={() => setHovered(link.href)}
                  onFocus={() => setHovered(link.href)}
                  onBlur={() => setHovered(null)}
                  className="relative block rounded-full px-5 py-2.5 text-base font-medium tracking-[-0.03em] lg:px-6"
                >
                  {highlighted === link.href && (
                    <motion.span
                      layoutId="nav-highlight"
                      className="absolute inset-0 bg-[#ececef]"
                      style={{ borderRadius: 999 }}
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Phone menu button */}
      <div className="fixed top-6 right-4 z-40 rounded-full md:hidden">
        <PillBackground visible={scrolled} />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="relative flex h-12 items-center gap-3 rounded-full px-5 text-base"
        >
          Menu
          <span aria-hidden className="flex flex-col gap-1">
            <span className="h-px w-4 bg-ink" />
            <span className="h-px w-4 bg-ink" />
          </span>
        </button>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label="Menu"
        data-lenis-prevent
        className="m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-ink"
      >
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col px-5 pt-6 pb-10"
            >
              <div className="flex h-12 items-center justify-between">
                <span className="text-[1.375rem] tracking-[-0.05em]">{site.name}</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="h-12 rounded-full border border-line px-5 text-base"
                >
                  Close
                </button>
              </div>
              <ul className="my-auto flex flex-col items-center gap-3">
                {links.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i + 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(pathname, link.href) ? "page" : undefined}
                      className={`title block rounded-full px-6 py-2 ${
                        isActive(pathname, link.href) ? "bg-[#ececef]" : ""
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <span onClick={() => setOpen(false)}>
                  <InterruptButton className="flex min-h-14 items-center rounded-full bg-ink px-7 text-lg text-white">
                    Interrupt me
                  </InterruptButton>
                </span>
                <DownloadButton />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </header>
  );
}
