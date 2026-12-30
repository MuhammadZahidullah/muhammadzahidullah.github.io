import { ProjectSection } from "@/components/project-section";
import { projects } from "@/content/projects";
import { about, education, freelance, languages, site, skillGroups } from "@/content/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Software Engineer",
  description: site.description,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Swat" },
  knowsAbout: skillGroups[0]?.skills,
};

const button = "inline-block rounded-md border px-5 py-3 font-semibold";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />

      <section className="shell pb-20 pt-12 sm:pb-28 sm:pt-20">
        <h1 className="max-w-5xl text-[clamp(2.5rem,7.6vw,5.75rem)] leading-[1.04]">
          {site.headline}
        </h1>
        <div className="mt-8 grid gap-x-12 gap-y-8 lg:mt-12 lg:grid-cols-2">
          <p className="max-w-xl text-lg sm:text-xl">{site.intro}</p>
          <div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className={`${button} border-accent bg-accent text-paper hover:border-ink hover:bg-ink`}
              >
                View projects
              </a>
              <a href={`mailto:${site.email}`} className={`${button} border-ink hover:bg-wash`}>
                Email me
              </a>
              {site.cv && (
                <a href={site.cv} download className={`${button} border-ink hover:bg-wash`}>
                  Download CV
                </a>
              )}
            </div>
            <ul className="mt-4 flex gap-6">
              <li>
                <a href={site.github} className="link inline-block py-2">
                  GitHub
                </a>
              </li>
              <li>
                <a href={site.linkedin} className="link inline-block py-2">
                  LinkedIn
                </a>
              </li>
            </ul>
            <p className="mt-3 text-muted">{site.availability}</p>
          </div>
        </div>
      </section>

      <section id="projects" className="shell">
        <h2 className="sr-only">Projects</h2>
        <div className="space-y-24 sm:space-y-32">
          {projects.map((project, index) => (
            <ProjectSection key={project.slug} project={project} priority={index === 0} />
          ))}
        </div>
      </section>

      <section id="skills" className="shell mt-24 sm:mt-32">
        <h2 className="text-4xl sm:text-5xl">Skills</h2>
        <dl className="mt-8 border-t border-line">
          {skillGroups.map((group) => (
            <div
              key={group.name}
              className="grid gap-x-12 gap-y-1 border-b border-line py-5 lg:grid-cols-[1fr_2fr]"
            >
              <dt className="font-semibold text-accent">{group.name}</dt>
              <dd className="text-lg sm:text-xl">{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="about" className="shell mt-24 sm:mt-32">
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="text-4xl sm:text-5xl">About me</h2>
            <div className="mt-8 max-w-2xl space-y-5 text-lg">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="space-y-10 lg:pt-3">
            <div>
              <h2 className="text-2xl">Education</h2>
              <p className="mt-3 font-semibold">{education.degree}</p>
              <p>{education.school}</p>
            </div>
            <div>
              <h2 className="text-2xl">Languages</h2>
              <p className="mt-3">{languages}</p>
            </div>
            <div>
              <h2 className="text-2xl">Freelance work</h2>
              <p className="mt-3">{freelance}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
