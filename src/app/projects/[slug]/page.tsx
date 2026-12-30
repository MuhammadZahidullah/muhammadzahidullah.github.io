import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ProjectVisual } from "@/components/project-visual";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const project = await findProject(props);
  return { title: `${project.name} case study`, description: project.summary };
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-12 gap-y-4 border-t border-line py-10 lg:grid-cols-[1fr_2fr]">
      <h2 className="text-2xl sm:text-3xl">{title}</h2>
      <div className="min-w-0 max-w-2xl space-y-5 text-lg">{children}</div>
    </section>
  );
}

export default async function ProjectPage(props: Props) {
  const project = await findProject(props);
  const other = projects.find(({ slug }) => slug !== project.slug);

  return (
    <article className="shell pt-10 sm:pt-16">
      <p className="font-semibold text-accent">{project.status}</p>
      <h1 className="mt-2 text-[clamp(2.75rem,8vw,6rem)]">{project.name}</h1>
      <p className="mt-5 max-w-2xl text-xl">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-x-6">
        {project.links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="link inline-block py-2">
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="my-12">
        <ProjectVisual project={project} priority captions />
      </div>

      <Section title="The problem">
        <p>{project.problem}</p>
      </Section>
      <Section title="My role">
        <p>{project.role}</p>
      </Section>
      <Section title="What it does">
        <ul className="list-disc space-y-2 pl-5 marker:text-accent">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </Section>
      <Section title="How it works">
        {project.howItWorks.map((step) => (
          <p key={step}>{step}</p>
        ))}
      </Section>
      <Section title={project.decision.title}>
        {project.decision.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {project.decision.code && (
          <figure>
            <pre
              tabIndex={0}
              role="region"
              aria-label={project.decision.code.label}
              className="overflow-x-auto rounded-lg bg-wash p-5 text-sm leading-relaxed"
            >
              <code>{project.decision.code.text}</code>
            </pre>
            <figcaption className="mt-3 text-base text-muted">
              {project.decision.code.label}
            </figcaption>
          </figure>
        )}
      </Section>
      {project.reflection && (
        <>
          <Section title="What I learned">
            <p>{project.reflection.learned}</p>
          </Section>
          <Section title="What I'd improve">
            <p>{project.reflection.improve}</p>
          </Section>
        </>
      )}
      <Section title="Built with">
        <p>{project.builtWith.join(", ")}</p>
      </Section>

      {other && (
        <p className="border-t border-line pt-10">
          <Link href={`/projects/${other.slug}/`} className="link text-xl">
            Next project: {other.name}
          </Link>
        </p>
      )}
    </article>
  );
}
