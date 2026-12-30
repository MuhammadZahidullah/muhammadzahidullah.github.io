import type { Metadata } from "next";
import { BrandIcon, Icon } from "@/components/icon";
import { ButtonLink, Heading, IconTile, PageHero, TalkBanner } from "@/components/ui";
import { site, skillCards, technologies } from "@/content/site";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Flutter, Dart, Firebase and Firestore security rules, plus the web and AI technologies I'm learning now.",
};

function Learning() {
  return (
    <span className="ml-2 inline-block rounded-full border border-edge px-2.5 text-sm text-lilac">
      Learning
    </span>
  );
}

export default function SkillsPage() {
  return (
    <>
      <PageHero
        title={
          <>
            My <span className="gradient-text">Skills</span>
          </>
        }
        tagline="Technologies I Work With"
        text="Flutter and Firebase are where I'm strongest. I've marked the technologies I'm still learning, so you know exactly what to expect."
        art={{ src: "/images/art/skills.webp", width: 560, height: 372 }}
      >
        <ButtonLink href="/projects/" arrow>
          Explore My Projects
        </ButtonLink>
      </PageHero>

      <section aria-label="Skills by area" className="shell">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCards.map(({ title, text, icon, skills }) => (
            <li key={title} className="panel p-6">
              <div className="flex gap-4 border-b border-edge pb-5">
                <IconTile name={icon} />
                <div>
                  <h2 className="text-xl">{title}</h2>
                  <p className="mt-1.5 text-base leading-snug text-soft">{text}</p>
                </div>
              </div>
              <ul className="mt-5 space-y-3">
                {skills.map(({ name, learning }) => (
                  <li key={name} className="flex gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-violet">
                      <Icon name={learning ? "book-open" : "check"} className="size-3.5" />
                    </span>
                    <span>
                      {name}
                      {learning && <Learning />}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell mt-20">
        <Heading>Technologies &amp; Tools</Heading>
        <ul className="mt-8 grid grid-cols-2 gap-4 min-[480px]:grid-cols-3 lg:grid-cols-9 lg:gap-3">
          {technologies.map(({ name, icon, color, learning }) => (
            <li key={name} className="panel flex flex-col items-center gap-2 px-2 py-5 text-center">
              <span style={{ color }}>
                <BrandIcon name={icon} className="size-10" />
              </span>
              <span className="text-base font-medium leading-tight">{name}</span>
              {learning && <span className="text-sm text-lilac">Learning</span>}
            </li>
          ))}
        </ul>
      </section>

      <TalkBanner
        title={
          <>
            Let&apos;s Turn Ideas <span className="text-lilac">into Reality</span>
          </>
        }
        text={site.availability}
        art={{ src: "/images/art/summit.webp", width: 432, height: 208 }}
      />
    </>
  );
}
