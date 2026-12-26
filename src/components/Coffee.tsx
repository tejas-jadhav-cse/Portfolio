import Image from "next/image";
import { site } from "@/content";

/** The copyright line. The cup leans in and clinks the words. */
export function Coffee() {
  const { wrong, right, instead, cheers } = site.coffee;
  return (
    <div className="coffee mx-auto mt-10 flex max-w-[73.75rem] flex-wrap items-center justify-center gap-x-10 gap-y-2 px-5 text-xl tracking-[-0.045em] sm:text-[1.375rem] lg:flex-nowrap lg:justify-between" data-cursor={cheers}>
      <p>
        © {new Date().getFullYear()} Copy<s className="decoration-[#FF5FA8] decoration-[3px] text-muted">{wrong}</s>{" "}
        <span className="text-accent">{right}</span>
      </p>
      <p className="text-base text-muted max-lg:order-last max-lg:w-full max-lg:text-center lg:text-lg">{site.signOff}</p>
      <p className="flex items-center gap-3 lg:whitespace-nowrap">
        <span className="coffee-text inline-block text-right">{instead}</span>
        <span aria-hidden className="relative shrink-0">
          <span className="coffee-cheers absolute -top-5 -left-9 text-base font-semibold whitespace-nowrap text-[#C2410C]">{cheers}</span>
          <svg viewBox="0 0 40 40" className="coffee-spark absolute top-3 -left-4 size-7" stroke="#FFC531" strokeWidth="4" strokeLinecap="round">
            <path d="M20 4V12M6 12L12 17M4 26H11" />
          </svg>
          <Image src="/moments/coffee.webp" alt="" width={120} height={170} className="coffee-cup h-20 w-auto" />
        </span>
      </p>
    </div>
  );
}
