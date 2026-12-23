import { isPlaceholder, site } from "@/content";

export function Footer() {
  const links = [{ label: "LinkedIn", url: site.linkedin }, ...site.otherLinks];

  return (
    <footer className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-28">
      {/* A big signature: each letter lifts as you run over it */}
      <p aria-hidden className="wordmark mb-6 flex flex-wrap justify-center gap-x-[0.25em] text-center">
        {site.name.split(" ").map((word, w) => (
          <span key={w} className="whitespace-nowrap">
            {[...word].map((letter, i) => (
              <span
                key={i}
                className="inline-block transition-[transform,color] duration-300 ease-soft hover:-translate-y-[0.12em] hover:text-accent"
              >
                {letter}
              </span>
            ))}
          </span>
        ))}
      </p>
      <div className="flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-base text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.city}
        </p>
        <ul className="flex flex-wrap justify-center gap-6">
          {links.map((link) => (
            <li key={link.label}>
              {isPlaceholder(link.url) ? (
                <span title="Add this link in src/content.ts">{link.label}</span>
              ) : (
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
