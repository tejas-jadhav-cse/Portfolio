import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { JsonLd } from "@/components/JsonLd";
import { PillButton } from "@/components/PillButton";
import { ProjectMedia } from "@/components/ProjectMedia";
import { Reveal } from "@/components/Reveal";
import { Strike } from "@/components/Strike";
import { site } from "@/content";
import { projectSchema } from "@/lib/schema";
import { tintOf } from "@/lib/tint";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false; // unknown addresses show the 404 page
export const generateStaticParams = () => site.projects.map(({ slug }) => ({ slug }));

const find = (slug: string) => site.projects.find((p) => p.slug === slug);
const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = find((await params).slug);
  if (!project) return {};
  return {
    title: { absolute: `${project.name} · Case Study by ${site.name}` },
    description: `${project.description} ${project.role} by ${site.name}. ${project.outcome}.`,
    alternates: { canonical: `/works/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = find((await params).slug);
  if (!project) notFound();

  const index = site.projects.indexOf(project);
  const next = site.projects[(index + 1) % site.projects.length];

  return (
    <article className="mx-auto max-w-5xl px-5 pt-32 pb-32 sm:pt-40">
      <JsonLd graph={projectSchema(project)} />
      <header className="text-center">
        <h1 className="display rise" style={delay(0.08)}>
          {project.name}
        </h1>
        <p className="rise mx-auto mt-6 max-w-[27em] text-xl leading-[1.32] tracking-[-0.045em] sm:text-[1.375rem]" style={delay(0.16)}>
          {project.description}
        </p>
        <p className="rise mt-3 text-muted" style={delay(0.18)}>
          A project by{" "}
          <Link href="/about" className="text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent">
            {site.name}
          </Link>
        </p>
        <dl className="rise mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4" style={delay(0.2)}>
          {[
            ["My role", project.role],
            ["Year", project.year],
            ["Type", project.category],
            ["Outcome", project.outcome],
          ].map(([term, value]) => (
            <div key={term} className="bg-white px-4 py-4">
              <dt className="text-sm text-muted">{term}</dt>
              <dd className="mt-1 text-base">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="rise mt-9 flex flex-wrap justify-center gap-3" style={delay(0.24)}>
          <PillButton href={project.link} external>
            See it live
          </PillButton>
          {project.repo && (
            <PillButton href={project.repo} variant="light" external>
              Read the code
            </PillButton>
          )}
        </div>
      </header>

      <div className="rise mt-16" style={delay(0.32)}>
        <ProjectMedia
          project={project}
          className="aspect-[8/5]"
          sizes="(min-width: 1024px) 960px, 100vw"
          alt={`Screenshot of ${project.name}`}
          eager
        />
      </div>

      <ul className="mt-5 grid gap-5 md:grid-cols-2">
        {project.gallery.map((shot) => (
          <li key={shot.src} className={shot.phone ? "md:col-span-2" : ""}>
            <Reveal
              className="grid h-full place-items-center overflow-hidden rounded-[2rem] p-4 sm:p-8"
              style={{ background: tintOf(project.color) }}
            >
              {shot.phone ? (
                <div className="w-full max-w-64 overflow-hidden rounded-[2.25rem] border-[7px] border-ink bg-white shadow-soft">
                  <Image src={shot.src} alt={shot.alt} width={780} height={1688} sizes="256px" className="block w-full" />
                </div>
              ) : (
                <Image src={shot.src} alt={shot.alt} width={1280} height={800} sizes="(min-width: 768px) 460px, 100vw" className="w-full rounded-2xl shadow-soft" />
              )}
            </Reveal>
          </li>
        ))}
      </ul>

      {/* The thinking: problem to result */}
      <div className="py-24">
        {project.sections.map((section, i) => (
          <section key={section.title} className="grid gap-3 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-10">
            <h2 className="text-base text-muted md:sticky md:top-28 md:self-start">
              <span className="mr-3 tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
              {section.title}
            </h2>
            <Reveal>
              <p className="text-[1.625rem] leading-[1.22] tracking-[-0.05em] sm:text-[2rem]">{section.body}</p>
            </Reveal>
          </section>
        ))}
      </div>

      {/* Why it looks and works the way it does */}
      {project.decisions.length > 0 && (
        <section aria-labelledby="decisions" className="pb-24">
          <Reveal>
            <h2 id="decisions" className="title mb-12 text-center">
              Decisions I made
            </h2>
          </Reveal>
          <ul className="grid gap-4 md:grid-cols-2">
            {project.decisions.map((decision, i) => (
              <li key={decision.question + i}>
                <Reveal delay={i * 0.1} className="h-full">
                  <div className="h-full rounded-[2rem] border border-line p-6 sm:p-8">
                    <h3 className="text-[1.8125rem] leading-[1.1] tracking-[-0.055em]">{decision.question}</h3>
                    <dl className="mt-6 space-y-3 text-base">
                      <div className="rounded-2xl px-4 py-3" style={{ background: tintOf(project.color) }}>
                        <dt className="text-sm text-muted">Chose</dt>
                        <dd>{decision.chose}</dd>
                      </div>
                      <div className="px-4">
                        <dt className="text-sm text-muted">Instead of</dt>
                        <dd>
                          <Strike>{decision.instead}</Strike>
                        </dd>
                      </div>
                      <div className="px-4">
                        <dt className="text-sm text-muted">Because</dt>
                        <dd>{decision.because}</dd>
                      </div>
                    </dl>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label="Projects" className="flex flex-wrap items-center justify-center gap-3">
        <PillButton href="/works" variant="light" arrow="none">
          All work
        </PillButton>
        {next.slug !== project.slug && <PillButton href={`/works/${next.slug}`}>{`Next: ${next.name}`}</PillButton>}
      </nav>
    </article>
  );
}
