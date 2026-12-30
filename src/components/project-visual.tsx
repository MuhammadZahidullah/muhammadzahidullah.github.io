import Image from "next/image";
import type { Project } from "@/content/projects";

const scripts = {
  ur: "font-urdu text-[clamp(2.75rem,7vw,5.5rem)] leading-[2.2]",
  ar: "font-arabic text-[clamp(3rem,7.5vw,6rem)] leading-[1.5]",
};

type Props = { project: Project; priority?: boolean; captions?: boolean };

/** Screenshots when a project has them; otherwise its name in the other languages it runs in. */
export function ProjectVisual({ project, priority, captions }: Props) {
  if (project.screenshots.length > 0) {
    return (
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-2xl bg-wash p-4 sm:gap-x-6 sm:p-8 lg:grid-cols-4 lg:p-10">
        {project.screenshots.map((shot, index) => (
          <li key={shot.src}>
            <figure>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading={priority && index < 2 ? "eager" : "lazy"}
                className="h-auto w-full rounded-xl border border-line"
              />
              {captions && (
                <figcaption className="mt-3 text-base leading-snug">{shot.caption}</figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
    );
  }

  if (!project.localNames) return null;

  return (
    <div className="flex flex-col items-center justify-around gap-x-12 gap-y-2 rounded-2xl bg-wash px-5 py-8 text-accent sm:py-12 lg:flex-row">
      {project.localNames.map((name) => (
        <p key={name.lang} lang={name.lang} dir="rtl" className={scripts[name.lang]}>
          {name.text}
        </p>
      ))}
    </div>
  );
}
