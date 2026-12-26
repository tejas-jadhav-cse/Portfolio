import { site } from "@/content";
import { Coffee } from "./Coffee";
import { socials } from "@/lib/links";

export function Footer() {
  return (
    <footer className="overflow-clip pt-6 text-center">
      <ul className="flex flex-wrap justify-center gap-x-12 gap-y-1 px-5 text-xl tracking-[-0.04em] sm:gap-x-16">
        {socials.map((link) => (
          <li key={link.label}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-grow relative block py-2 transition-colors duration-300 hover:text-accent"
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
