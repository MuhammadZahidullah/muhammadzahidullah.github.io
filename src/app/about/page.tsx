import type { Metadata } from "next";
import { Icon } from "@/components/icon";
import { ButtonLink, Heading, IconTile, PageHero, Tag, TalkBanner } from "@/components/ui";
import { interests, languages, services, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Software engineering graduate from the University of Swat, building Flutter apps and learning full-stack and AI engineering.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={
          <>
            About <span className="gradient-text">Me</span>
          </>
        }
        tagline="Turning Ideas into Working Apps"
        text={`I'm ${site.name}, a software engineering graduate from Pakistan. I build mobile apps with Flutter and Firebase, and I'm always eager to learn, build and improve.`}
        art={{ src: "/images/art/workspace.webp", width: 560, height: 345 }}
      />

      <section className="shell grid gap-x-10 gap-y-10 lg:grid-cols-2">
        <div>
          <Heading>My Journey</Heading>
          <div className="mb-7 mt-6 space-y-4 text-lg text-soft">
            <p>
              I studied software engineering at the University of Swat, and most of my practical
              work has been in Flutter. My final year project, HireNear, took me through the whole
              process: planning features, building the app, connecting it to Firebase and getting
              it published on Google Play.
            </p>
            <p>
              I&apos;m now developing Suffah Education, a school management app for madrasas.
              Alongside it, I&apos;m learning web development and AI engineering.
            </p>
          </div>
          <ButtonLink href="/skills/" arrow>
            Explore My Skills
          </ButtonLink>
        </div>
        <div className="space-y-5">
          <div className="panel flex gap-5 p-6">
            <Icon name="graduation-cap" className="size-10 text-lilac" />
            <div>
              <h2 className="text-xl">Education</h2>
              <p className="mt-2 text-lg font-semibold">BS Software Engineering</p>
              <p className="text-soft">University of Swat, Pakistan</p>
            </div>
          </div>
          <div className="panel flex gap-5 p-6">
            <Icon name="briefcase" className="size-10 text-lilac" />
            <div>
              <h2 className="text-xl">Professional Interests</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <li key={interest}>
                    <Tag>{interest}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="panel flex gap-5 p-6">
            <Icon name="message-circle" className="size-10 text-lilac" />
            <div>
              <h2 className="text-xl">Languages</h2>
              <p className="mt-2 text-soft">{languages}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="shell mt-20">
        <Heading>What I Do</Heading>
        <ul className="mt-8 grid gap-5 lg:grid-cols-3">
          {services.map(({ title, text, icon }) => (
            <li key={title} className="panel flex gap-5 p-6">
              <IconTile name={icon} />
              <div>
                <h3 className="text-xl">{title}</h3>
                <p className="mt-2 text-soft">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <TalkBanner
        title={
          <>
            Let&apos;s Build a <span className="text-lilac">Smarter Future</span> Together
          </>
        }
        text={site.availability}
        art={{ src: "/images/art/summit.webp", width: 432, height: 208 }}
      />
    </>
  );
}
