"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/content";
import { mailTo, whatsappHref } from "@/lib/links";
import { Face } from "./Stickers";
import { Arrow, Icon, type IconName } from "./Icon";

const OPEN = "interrupt";
/** Fired when the card closes, however it was closed. */
export const INTERRUPT_CLOSED = "interrupt-closed";

export const interrupt = () => window.dispatchEvent(new Event(OPEN));

/** Opens the "I'm listening" card. Without JavaScript it is a link to Contact. */
export function InterruptButton({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <Link
      href="/contact"
      data-ask
      aria-haspopup="dialog"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        interrupt();
      }}
      className={className}
    >
      {children}
    </Link>
  );
}

const ways: { icon: IconName; title: string; note: string; href: string; external?: boolean; download?: string }[] = [
  { icon: "chat", title: "WhatsApp me", note: "For tiny thoughts", href: whatsappHref(`Hi Tejas, sorry to interrupt. `), external: true },
  { icon: "mail", title: "Email me", note: "For love letters", href: mailTo("Sorry to interrupt") },
  { icon: "calendar", title: "Pick a time", note: "Bring your chai", href: site.calendar, external: true },
  { icon: "paper", title: "Download me", note: "One page, no crumbs", href: site.cv, download: site.cvName },
];

/** The card behind every "Interrupt me" button. The headphones come off as it opens. */
export function InterruptDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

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
    if (!open) return;
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [open, lenis]);

  return (
    <dialog
      ref={dialog}
      onClose={() => {
        setOpen(false);
        window.dispatchEvent(new Event(INTERRUPT_CLOSED));
      }}
      onClick={(event) => event.target === event.currentTarget && setOpen(false)}
      aria-labelledby="interrupt-title"
      data-lenis-prevent
      className="interrupt m-auto max-h-dvh w-[min(27rem,calc(100vw-2rem))] max-w-none overflow-visible bg-transparent p-0 text-ink"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative mt-12 flow-root rounded-[2rem] bg-white p-3 pt-0 shadow-soft"
          >
            <div className="listening mx-auto -mt-16 w-fit">
              <Face className="w-27" />
            </div>
            <h2 id="interrupt-title" className="mt-3 text-center text-[2rem] leading-none tracking-[-0.055em]">
              Go on. I’m listening.
            </h2>
            <p className="mx-auto mt-2 max-w-72 text-center text-base leading-snug text-muted">The first ten minutes are all yours. After that, good luck stopping me.</p>
            <ul className="mt-5 space-y-1.5">
              {ways.map((way, i) => (
                <motion.li
                  key={way.title}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.12 + i * 0.06 }}
                >
                  <a
                    href={way.href}
                    download={way.download}
                    {...(way.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 rounded-3xl bg-[#f7f7f9] px-5 py-3.5 transition-colors duration-300 hover:bg-ink hover:text-white"
                  >
                    <Icon
                      name={way.icon}
                      className="size-8 transition-transform duration-300 ease-soft group-hover:scale-125 group-hover:-rotate-12"
                    />
                    <span className="grow">{way.title}</span>
                    <span className="text-[0.95rem] text-muted max-sm:hidden transition-colors group-hover:text-white/70">{way.note}</span>
                    <Arrow className="w-4 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
                  </a>
                </motion.li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-1.5 w-full rounded-3xl py-3 text-base text-muted transition-colors hover:text-ink"
            >
              Never mind, I got shy
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
