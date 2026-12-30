import Image from "next/image";
import type { Project } from "@/content/projects";
import { BrandIcon, Icon } from "./icon";
import { ButtonLink, Tag } from "./ui";

function Cover({ project }: { project: Project }) {
  const [first, second] = project.screenshots;

  if (first && second) {
    return (
      <div className="relative h-56 overflow-hidden bg-linear-to-br from-[#1c6fff] to-[#6a2bff]">
        <Image
          src={first.src}
          alt={first.alt}
          width={first.width}
          height={first.height}
          className="absolute left-[14%] top-7 h-auto w-[36%] -rotate-6 rounded-xl border-4 border-[#0a0d2c]"
        />
        <Image
          src={second.src}
          alt={second.alt}
          width={second.width}
          height={second.height}
          className="absolute right-[12%] top-12 h-auto w-[36%] rotate-6 rounded-xl border-4 border-[#0a0d2c]"
        />
      </div>
    );
  }

  if (project.logo) {
    return (
      <div className="flex h-56 items-center justify-center gap-6 bg-linear-to-br from-[#0b6b4a] to-[#0a1f4d] px-5">
        <Image
          src={project.logo}
          alt={`${project.name} logo`}
          width={480}
          height={480}
          className="h-auto w-36"
        />
        <LocalNames project={project} />
      </div>
    );
  }

  return (
    <div className="grid h-56 place-items-center bg-linear-to-br from-[#4a19c9] to-[#160a4d]">
      <Image
        src="/images/art/windows.webp"
        alt=""
        width={425}
        height={232}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export function LocalNames({ project, large }: { project: Project; large?: boolean }) {
  const size = {
    ur: large ? "text-5xl leading-[2.2] sm:text-7xl sm:leading-[2.2]" : "text-3xl leading-[2.1]",
    ar: large ? "text-5xl leading-[1.5] sm:text-7xl sm:leading-[1.5]" : "text-3xl leading-[1.5]",
  };
  return (
    <div>
      {project.localNames?.map(({ lang, text }) => (
        <p
          key={lang}
          lang={lang}
          dir="rtl"
          className={`${lang === "ur" ? "font-urdu" : "font-arabic"} ${size[lang]}`}
        >
          {text}
        </p>
      ))}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const code = project.links.find(({ href }) => href.startsWith("https://github.com"));

  return (
    <article className="panel flex h-full flex-col overflow-hidden">
      <Cover project={project} />
      <div className="flex flex-1 flex-col p-6">
        <p className="font-semibold text-lilac">{project.status}</p>
        <h3 className="mt-1 text-2xl">{project.name}</h3>
        <p className="mt-3 text-soft">{project.summary}</p>
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-3 pt-6">
          <ButtonLink href={`/projects/${project.slug}/`}>
            View Project <span className="sr-only">{project.name}</span>
            <Icon name="arrow-right" className="size-4" />
          </ButtonLink>
          {code && (
            <a
              href={code.href}
              aria-label={code.label}
              className="grid size-12 place-items-center rounded-full border border-edge hover:border-lilac"
            >
              <BrandIcon name="github" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
