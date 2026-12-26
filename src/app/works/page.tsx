import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Art } from "@/components/Art";
import { Eyebrow } from "@/components/Eyebrow";
import { Goodbye } from "@/components/Goodbye";
import { Arrow } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { RisingWords } from "@/components/RisingWords";
import { WorksGrid } from "@/components/WorksGrid";
import { site } from "@/content";
import { worksSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: site.seo.works.title },
  description: site.seo.works.description,
  alternates: { canonical: "/works" },
};

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;
const wrap = "mx-auto max-w-[73.75rem] px-5 sm:px-7";

export default function Works() {
  return (
    <>
      <JsonLd graph={worksSchema} />
      <section className={`${wrap} pt-36 text-center sm:pt-40`}>
        <div className="rise">
          <Eyebrow from="laptop" to="coin">
            Works by {site.name}
          </Eyebrow>
        </div>
        <h1 className="display mt-8">
          <span className="block">
            <RisingWords text="Six things" start={0.08} />
          </span>
          <span className="block">
            <RisingWords text="I didn’t leave half done." start={0.2} />
          </span>
        </h1>
        <p className="rise mx-auto mt-6 max-w-[27em] text-xl leading-[1.32] tracking-[-0.045em] sm:text-[1.375rem]" style={delay(0.5)}>
          Each one has a number, because I’d ask for one too.
        </p>
      </section>

      <ul className={`${wrap} flex flex-col gap-24 pt-24 sm:gap-28`}>
        {site.things.map((thing, i) => (
          <li key={thing.id} id={thing.id} className="scroll-mt-28">
            <article className={`group grid items-center gap-x-16 gap-y-8 ${i % 2 ? "md:grid-cols-[1fr_1.26fr]" : "md:grid-cols-[1.26fr_1fr]"}`}>
              <Reveal className={i % 2 ? "md:order-2" : ""}>
                <div className="transition-transform duration-500 ease-soft group-hover:-translate-y-2">
                  <Art name={thing.art} tint={thing.tint} large />
                </div>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="text-muted">{thing.period}</p>
                <h2 className="title mt-2">{thing.name}</h2>
                <p className="mt-4.5 max-w-[24em] text-xl leading-[1.38] tracking-[-0.04em]">{thing.text}</p>
                <ul className="mt-5.5 space-y-2.5 text-xl leading-[1.3] tracking-[-0.04em]">
                  {thing.points.map((point) => (
                    <li key={point} className="flex items-baseline gap-3.5">
                      <Arrow className="w-4.5" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </article>
          </li>
        ))}
      </ul>

      <section className={`${wrap} pt-40 text-center`}>
        <Eyebrow from="cursor" to="globe">
          Go on, click them
        </Eyebrow>
        <h2 className="title mt-6 mb-10">Five more. All live, all warm.</h2>
        <div className="text-left">
          <WorksGrid projects={site.projects} />
        </div>
      </section>

      <Goodbye page="works" />
    </>
  );
}
