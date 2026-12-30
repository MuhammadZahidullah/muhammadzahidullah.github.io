import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { LocalNames } from "@/components/project-card";
import { ButtonLink } from "@/components/ui";
import { projects, type Project } from "@/content/projects";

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

function Visual({ project }: { project: Project }) {
  if (project.screenshots.length > 0) {
    return (
      <ul className="panel my-12 grid grid-cols-2 gap-x-4 gap-y-6 p-4 sm:gap-x-6 sm:p-8 lg:grid-cols-4">
        {project.screenshots.map((shot, index) => (
          <li key={shot.src}>
            <figure>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading={index < 2 ? "eager" : "lazy"}
                className="h-auto w-full rounded-xl"
              />
              <figcaption className="mt-3 text-base leading-snug text-soft">
                {shot.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    );
  }

  if (project.logo) {
    return (
      <div className="panel my-12 flex flex-wrap items-center justify-center gap-x-16 gap-y-6 p-8">
        <Image
          src={project.logo}
          alt={`${project.name} logo`}
          width={480}
          height={480}
          loading="eager"
          className="h-auto w-56"
        />
        <LocalNames project={project} large />
      </div>
    );
  }

  return <div className="mt-12" />;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-12 gap-y-4 border-t border-edge py-10 lg:grid-cols-[1fr_2fr]">
      <h2 className="text-2xl sm:text-3xl">{title}</h2>
      <div className="min-w-0 max-w-2xl space-y-5 text-lg">{children}</div>
    </section>
  );
}

export default async function ProjectPage(props: Props) {
  const project = await findProject(props);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="shell pt-10 sm:pt-16">
      <p className="font-semibold text-lilac">{project.status}</p>
      <h1 className="mt-2 text-5xl sm:text-7xl">{project.name}</h1>
      <p className="mt-5 max-w-2xl text-xl">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-x-6">
        {project.links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="inline-block py-2 font-semibold text-lilac underline underline-offset-4 hover:text-white">
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <Visual project={project} />

      <Section title="The problem">
        <p>{project.problem}</p>
      </Section>
      <Section title="My role">
        <p>{project.role}</p>
      </Section>
      <Section title="What it does">
        <ul className="list-disc space-y-2 pl-5 marker:text-lilac">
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
              className="overflow-x-auto rounded-lg border border-edge bg-panel p-5 text-sm leading-relaxed"
            >
              <code>{project.decision.code.text}</code>
            </pre>
            <figcaption className="mt-3 text-base text-soft">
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

      {next && (
        <div className="flex flex-wrap gap-4 border-t border-edge pt-10">
          <ButtonLink href={`/projects/${next.slug}/`} arrow>
            Next: {next.name}
          </ButtonLink>
          <ButtonLink href="/projects/" outline>
            All Projects
          </ButtonLink>
        </div>
      )}
    </article>
  );
}
