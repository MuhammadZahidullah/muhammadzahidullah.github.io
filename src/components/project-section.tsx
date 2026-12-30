import Link from "next/link";
import type { Project } from "@/content/projects";
import { ProjectVisual } from "./project-visual";

export function ProjectSection({ project, priority }: { project: Project; priority?: boolean }) {
  return (
    <article>
      <div className="mb-8 grid gap-x-12 gap-y-4 lg:grid-cols-[1fr_1fr] lg:items-end">
        <div>
          <p className="font-semibold text-accent">{project.status}</p>
          <h3 className="mt-2 text-4xl sm:text-6xl">{project.name}</h3>
        </div>
        <div>
          <p className="max-w-xl text-lg">{project.summary}</p>
          <ul className="mt-3 flex flex-wrap gap-x-6">
            <li>
              <Link href={`/projects/${project.slug}/`} className="link inline-block py-2">
                Read the {project.name} case study
              </Link>
            </li>
            {project.links.slice(0, 1).map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link inline-block py-2">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ProjectVisual project={project} priority={priority} />
    </article>
  );
}
