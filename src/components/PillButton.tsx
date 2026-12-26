import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "./Icon";
import { InterruptButton } from "./Interrupt";

type Props = {
  children: string;
  /** Leave out to open the "I'm listening" card instead */
  href?: string;
  variant?: "dark" | "light";
  download?: string;
  external?: boolean;
  arrow?: "right" | "down" | "none";
  cursor?: string; // label for the trailing cursor tag
};

export function PillButton({ children, href, variant = "dark", download, external, arrow = "right", cursor }: Props) {
  const dark = variant === "dark";
  const down = arrow === "down";
  const glide = "absolute inset-0 grid place-items-center transition-transform duration-500 ease-soft";
  const turn = down ? "rotate-90" : "";

  const className = `group inline-flex min-h-14 items-center rounded-full text-lg tracking-[-0.04em] transition-[scale,background-color,color] duration-300 ease-soft hover:scale-[1.03] active:scale-[0.97] ${
    arrow === "none" ? "px-8" : "gap-5 pr-2 pl-7 max-sm:gap-2.5 max-sm:pl-5 max-sm:text-base"
  } ${dark ? "bg-ink text-white hover:bg-[#2a2933]" : "border border-ink bg-white text-ink hover:bg-[#ececef]"}`;

  const content: ReactNode = (
    <>
      {children}
      {arrow !== "none" && (
        <span
          aria-hidden
          className={`relative size-10 shrink-0 overflow-hidden rounded-full ${dark ? "bg-white text-ink" : "bg-[#ececef] group-hover:bg-white"}`}
        >
          <span className={`${glide} ${down ? "group-hover:translate-y-full" : "group-hover:translate-x-full"}`}>
            <Arrow className={`w-4 ${turn}`} />
          </span>
          <span
            className={`${glide} ${
              down ? "-translate-y-full group-hover:translate-y-0" : "-translate-x-full group-hover:translate-x-0"
            }`}
          >
            <Arrow className={`w-4 ${turn}`} />
          </span>
        </span>
      )}
    </>
  );

  if (!href) return <InterruptButton className={className}>{content}</InterruptButton>;

  if (href.startsWith("/") && !download) {
    return (
      <Link href={href} data-cursor={cursor} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      data-ask
      download={download}
      data-cursor={cursor}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={className}
    >
      {content}
    </a>
  );
}
