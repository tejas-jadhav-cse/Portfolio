type Props = {
  children: string;
  href?: string;
  variant?: "dark" | "light";
  download?: boolean;
  external?: boolean;
  /** "down" for downloads, "right" for everything else */
  arrow?: "right" | "down";
  cursor?: string; // label for the trailing cursor tag
};

function Arrow({ direction }: { direction: "right" | "down" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`size-4 ${direction === "down" ? "rotate-90" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function PillButton({
  children,
  href,
  variant = "dark",
  download,
  external,
  arrow = "right",
  cursor,
}: Props) {
  const dark = variant === "dark";
  const move =
    arrow === "right"
      ? ["group-hover:translate-x-full", "-translate-x-full group-hover:translate-x-0"]
      : ["group-hover:translate-y-full", "-translate-y-full group-hover:translate-y-0"];
  const glide = "absolute inset-0 grid place-items-center transition-transform duration-500 ease-soft";

  const className = `group inline-flex items-center gap-4 rounded-full py-2 pr-2 pl-6 text-base transition-transform duration-300 ${
    dark ? "bg-ink text-white" : "border border-line bg-white text-ink shadow-soft"
  } ${href ? "hover:scale-[1.03] active:scale-[0.98]" : "cursor-not-allowed"}`;

  const content = (
    <>
      {children}
      <span
        aria-hidden
        className={`relative size-9 shrink-0 overflow-hidden rounded-full ${
          dark ? "bg-white text-ink" : "bg-ink text-white"
        }`}
      >
        <span className={`${glide} ${move[0]}`}>
          <Arrow direction={arrow} />
        </span>
        <span className={`${glide} ${move[1]}`}>
          <Arrow direction={arrow} />
        </span>
      </span>
    </>
  );

  // Without a destination (placeholder details) it is shown, but not clickable.
  if (!href) {
    return (
      <span className={className} aria-disabled="true">
        {content}
      </span>
    );
  }

  return (
    <a
      href={href}
      download={download}
      data-cursor={cursor}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={className}
    >
      {content}
    </a>
  );
}
