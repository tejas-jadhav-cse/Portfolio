"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/works", label: "Works" },
  { href: "/contact", label: "Contact" },
];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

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
      {/* Name and CV sit at the top of the page and scroll away with it */}
      <div className="absolute inset-x-0 top-0 z-30 mx-auto flex h-24 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="text-lg tracking-tight">
          {site.name}
        </Link>
        <a
          href={site.cv}
          download
          className="hidden rounded-full bg-ink px-5 py-2.5 text-[0.95rem] text-white transition-transform duration-300 hover:scale-[1.04] md:block"
        >
          Download me
        </a>
      </div>

      {/* Desktop menu */}
      <nav
        aria-label="Main"
        className="pointer-events-none fixed inset-x-0 top-5 z-40 hidden justify-center md:flex"
      >
        <div className="pointer-events-auto relative rounded-full p-1.5">
          <PillBackground visible={scrolled} />
          <ul className="relative flex" onMouseLeave={() => setHovered(null)}>
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  onMouseEnter={() => setHovered(link.href)}
                  onFocus={() => setHovered(link.href)}
                  onBlur={() => setHovered(null)}
                  className="relative block rounded-full px-5 py-2 text-base"
                >
                  {highlighted === link.href && (
                    <motion.span
                      layoutId="nav-highlight"
                      className="absolute inset-0 bg-[#f1f1f3]"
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
                <span className="text-lg tracking-tight">{site.name}</span>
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
                        isActive(pathname, link.href) ? "bg-[#f1f1f3]" : ""
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <a
                href={site.cv}
                download
                className="rounded-full bg-ink py-4 text-center text-base text-white"
              >
                Download me
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </header>
  );
}
