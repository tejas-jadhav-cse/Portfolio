import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { PillButton } from "@/components/PillButton";
import { ProjectMedia } from "@/components/ProjectMedia";
import { Reveal } from "@/components/Reveal";
import { Strike } from "@/components/Strike";
import { isPlaceholder, site } from "@/content";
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
    title: project.name,
    description: project.description,
    alternates: { canonical: `/works/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = find((await params).slug);
  if (!project) notFound();

  const index = site.projects.indexOf(project);
  const next = site.projects[(index + 1) % site.projects.length];
  const link = project.link && !isPlaceholder(project.link) ? project.link : undefined;

  return (
    <article className="mx-auto max-w-5xl px-5 pt-32 pb-32 sm:pt-40">
      <header className="text-center">
        <h1 className="display rise" style={delay(0.08)}>
          {project.name}
        </h1>
        <p className="rise mx-auto mt-7 max-w-xl text-muted sm:text-xl" style={delay(0.16)}>
          {project.description}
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
        <div className="rise mt-10 flex flex-col items-center gap-3" style={delay(0.24)}>
          <PillButton href={link} external>
            Visit project
          </PillButton>
          {!link && <p className="text-sm text-muted">[Placeholder] No project link added yet.</p>}
        </div>
      </header>

      <div className="rise mt-16" style={delay(0.32)}>
        <ProjectMedia
          project={project}
          className="aspect-[4/3] sm:aspect-[16/9]"
          sizes="(min-width: 1024px) 960px, 100vw"
          alt={`Screenshot of ${project.name}`}
          eager
        />
      </div>

      {/* The thinking: problem to result */}
      <div className="py-24">
        {project.sections.map((section, i) => (
          <section key={section.title} className="grid gap-3 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-10">
            <h2 className="text-base text-muted md:sticky md:top-28 md:self-start">
              <span className="mr-3 tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
              {section.title}
            </h2>
            <Reveal>
              <p className="text-2xl leading-snug tracking-[-0.025em] sm:text-3xl">{section.body}</p>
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
                    <h3 className="text-2xl tracking-[-0.03em]">{decision.question}</h3>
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
        <Link
          href="/works"
          className="rounded-full border border-line px-6 py-3 text-base transition-transform duration-300 hover:scale-[1.04]"
        >
          All work
        </Link>
        {next.slug !== project.slug && <PillButton href={`/works/${next.slug}`}>{`Next: ${next.name}`}</PillButton>}
      </nav>
    </article>
  );
}
