import type { Project } from "@/content";
import { tintOf } from "@/lib/tint";
import { ProjectImage } from "./ProjectImage";

type Props = {
  project: Project;
  className: string; // aspect ratio
  sizes: string;
  alt?: string;
  eager?: boolean;
};

/** A rounded project image on a soft tint of the project's own colour. */
export function ProjectMedia(props: Props) {
  return (
    <div className="rounded-[2rem] p-4 sm:p-8" style={{ background: tintOf(props.project.color) }}>
      <ProjectImage {...props} />
    </div>
  );
}
