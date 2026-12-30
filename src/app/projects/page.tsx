import type { Metadata } from "next";
import Image from "next/image";
import { ProjectCard } from "@/components/project-card";
import { ProjectFilter } from "@/components/project-filter";
import { ButtonLink, Heading, PageHero, TalkBanner } from "@/components/ui";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "HireNear, live on Google Play, Suffah Education, in closed testing, and how each project was built.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title={
          <>
            My <span className="gradient-text">Projects</span>
          </>
        }
        tagline="Real Apps, Real Code"
        text="Each project has a short case study: the problem, what I did and one technical decision explained. The code is on GitHub."
        art={{ src: "/images/art/projects.webp", width: 540, height: 360 }}
      >
        <ButtonLink href={site.github} arrow>
          See My GitHub
        </ButtonLink>
      </PageHero>

      <section className="shell">
        <h2 className="sr-only">All projects</h2>
        <ProjectFilter
          items={projects.map((project) => ({
            id: project.slug,
            categories: project.categories,
            card: <ProjectCard project={project} />,
          }))}
        />
      </section>

      <section className="shell mt-20">
        <div className="panel grid items-center gap-x-8 overflow-hidden lg:grid-cols-[1fr_1.2fr]">
          <Image
            src="/images/art/windows.webp"
            alt=""
            width={425}
            height={232}
            loading="lazy"
            className="art-fade h-auto w-full"
          />
          <div className="p-7 sm:p-10">
            <Heading>
              Building for a <span className="text-lilac">Smarter Tomorrow</span>
            </Heading>
            <p className="mb-7 mt-5 text-lg text-soft">
              I&apos;m learning AI engineering, cloud computing and modern web frameworks, so I can
              build more complete and useful software.
            </p>
            <ButtonLink href="/skills/" arrow>
              Explore My Skills
            </ButtonLink>
          </div>
        </div>
      </section>

      <TalkBanner title="Have a Project in Mind?" text={site.availability} />
    </>
  );
}
