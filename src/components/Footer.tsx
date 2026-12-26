import { site } from "@/content";
import { Coffee } from "./Coffee";
import { siteHost, siteUrl, socials } from "@/lib/links";

const links = [...socials, { label: siteHost, url: siteUrl }];

export function Footer() {
  return (
    <footer className="overflow-clip pt-6 text-center">
      {/* Six equal cells: two, three or six to a row, so no row is ever left short */}
      <ul className="mx-auto grid max-w-[73.75rem] grid-cols-2 gap-2.5 px-5 text-base tracking-[-0.04em] min-[22rem]:text-lg sm:grid-cols-3 lg:grid-cols-6">
        {links.map((link) => (
          <li key={link.label} className="min-w-0">
            <a
              href={link.url}
              {...(link.url === siteUrl ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="flex min-h-14 items-center justify-center rounded-2xl bg-[#f7f7f9] px-2 transition-colors duration-300 hover:bg-ink hover:text-white"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <Coffee />
      {/* A big signature, sunk into the floor: each letter jumps as you run over it */}
      <p aria-hidden className="wordmark mt-14 -mb-[0.24em] whitespace-nowrap">
        {site.name.split(" ").map((word, w) => (
          <span key={w} className="mx-[0.09em] inline-block">
            {[...word].map((letter, i) => (
              <span
                key={i}
                className="inline-block transition-[translate,color] duration-500 ease-soft hover:-translate-y-[0.14em] hover:text-accent hover:duration-150"
              >
                {letter}
              </span>
            ))}
          </span>
        ))}
      </p>
    </footer>
  );
}
