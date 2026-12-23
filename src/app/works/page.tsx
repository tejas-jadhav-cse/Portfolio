import type { Metadata } from "next";
import { WorksGrid } from "@/components/WorksGrid";
import { site } from "@/content";

export const metadata: Metadata = {
  title: "Works",
  description: `Selected projects by ${site.name}, ${site.role}.`,
  alternates: { canonical: "/works" },
};

export default function Works() {
  return (
    <section className="mx-auto min-h-[80svh] max-w-5xl px-5 pt-32 pb-32 sm:pt-40">
      <h1 className="display rise mb-12 text-center">Works</h1>
      <WorksGrid projects={site.projects} />
    </section>
  );
}
