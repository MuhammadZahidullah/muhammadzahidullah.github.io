import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { ProjectCard } from "@/components/project-card";
import { ButtonLink, Heading, IconTile, SocialLinks, TalkBanner } from "@/components/ui";
import { projects } from "@/content/projects";
import { services, site, technologies } from "@/content/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Flutter Developer",
  description: site.description,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Swat" },
  knowsAbout: technologies.filter(({ learning }) => !learning).map(({ name }) => name),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />

      <section className="shell grid items-end gap-x-4 gap-y-10 pt-10 lg:grid-cols-[1.25fr_1fr]">
        <div className="lg:pb-14">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-violet bg-panel px-4 py-1.5 text-base font-medium">
            <Icon name="code-xml" className="size-4 text-lilac" />
            {site.ambition}
          </p>
          <h1 className="mt-6 text-4xl min-[400px]:text-5xl sm:text-6xl">
            Hi, I&apos;m <span className="gradient-text block pb-1">{site.name}.</span>
          </h1>
          <p className="mt-4 max-w-xl text-2xl font-medium leading-snug sm:text-3xl">
            Building Modern Applications &amp; Exploring the Future of{" "}
            <span className="text-lilac">AI.</span>
          </p>
          <p className="mt-5 max-w-xl text-lg text-soft">
            I&apos;m a software engineering graduate who builds mobile apps with Flutter and
            Firebase. I built and published HireNear on Google Play, and I&apos;m now learning
            modern web technologies and AI.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href="/projects/" icon="rocket" arrow>
              View My Projects
            </ButtonLink>
            <ButtonLink href="/contact/" icon="mail" outline>
              Let&apos;s Connect
            </ButtonLink>
            {site.cv && (
              <ButtonLink href={site.cv} outline>
                Download CV
              </ButtonLink>
            )}
            <SocialLinks />
          </div>
        </div>
        <Image
          src="/images/art/portrait.webp"
          alt="Illustration of a developer in a dark hoodie working at a laptop"
          width={444}
          height={428}
          loading="eager"
          fetchPriority="high"
          className="art-fade h-auto w-full max-lg:mx-auto max-lg:max-w-md"
        />
      </section>

      <section aria-label="What I do" className="shell mt-6">
        <ul className="grid gap-5 lg:grid-cols-3">
          {services.map(({ title, short, icon }) => (
            <li key={title}>
              <Link href="/skills/" className="panel flex h-full items-center gap-4 p-5 hover:border-lilac">
                <IconTile name={icon} />
                <span className="flex-1">
                  <span className="block text-lg font-semibold">{title}</span>
                  <span className="block text-base leading-snug text-soft">{short}</span>
                </span>
                <Icon name="arrow-right" className="size-5 text-lilac" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell mt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <Heading>Featured Projects</Heading>
          <Link
            href="/projects/"
            className="inline-flex items-center gap-2 py-2 font-semibold text-lilac underline-offset-4 hover:underline"
          >
            View All Projects <Icon name="arrow-right" className="size-4" />
          </Link>
        </div>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section className="shell mt-20 grid items-center gap-x-10 gap-y-8 lg:grid-cols-2">
        <Image
          src="/images/art/desk.webp"
          alt=""
          width={505}
          height={250}
          loading="lazy"
          className="art-fade h-auto w-full"
        />
        <div>
          <Heading>A Little About Me</Heading>
          <p className="mb-7 mt-5 text-lg text-soft">
            My journey started with mobile development, and most of my practical work has been in
            Flutter. I&apos;m now expanding into full-stack and AI-powered systems, because I want
            to build complete products, not only the mobile side.
          </p>
          <ButtonLink href="/about/" arrow>
            Explore My Journey
          </ButtonLink>
        </div>
      </section>

      <TalkBanner title="Have an Idea? Let's Build Something Great." text={site.availability} />
    </>
  );
}
