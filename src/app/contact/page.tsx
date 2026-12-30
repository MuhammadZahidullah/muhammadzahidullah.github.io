import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { Icon, type IconName } from "@/components/icon";
import { Heading, PageHero, SocialLinks } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch about a job, a freelance Flutter project or a question. Open to remote roles and relocation.",
};

const notes: { title: string; text: string; icon: IconName }[] = [
  { title: "Open to Jobs", text: "Remote roles, or relocation for the right one.", icon: "briefcase" },
  {
    title: "Freelance Flutter Projects",
    text: "App screens, Firebase login and database setup, and improvements to existing apps.",
    icon: "layers",
  },
  { title: "Always Learning", text: "Exploring web, cloud and AI technologies.", icon: "graduation-cap" },
];

function Detail({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <li className="panel flex items-center gap-4 p-5">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#2a1280] text-lilac">
        <Icon name={icon} className="size-6" />
      </span>
      <div className="min-w-0">
        <h2 className="text-lg">{title}</h2>
        <div className="text-base text-soft wrap-anywhere">{children}</div>
      </div>
    </li>
  );
}

const link = "underline underline-offset-4 hover:text-white";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Contact <span className="gradient-text">Me</span>
          </>
        }
        tagline="Let's Connect"
        text="I'm open to jobs, freelance projects and collaboration. Email is the best way to reach me."
        art={{ src: "/images/art/envelope.webp", width: 500, height: 372 }}
      >
        <SocialLinks />
        <CopyEmail email={site.email} />
      </PageHero>

      <section aria-label="Contact details" className="shell">
        <ul className="grid gap-5 lg:grid-cols-3">
          <Detail icon="mail" title="Email">
            <a href={`mailto:${site.email}`} className={link}>
              {site.email}
            </a>
          </Detail>
          <Detail icon="map-pin" title="Location">
            {site.location}
          </Detail>
          <Detail icon="user" title="LinkedIn">
            <a href={site.linkedin} className={link}>
              linkedin.com/in/
              <wbr />
              muhammadzahidullah
            </a>
          </Detail>
        </ul>
      </section>

      <section className="shell mt-10">
        <div className="panel grid gap-x-12 gap-y-10 p-6 sm:p-10 lg:grid-cols-[1.35fr_1fr]">
          <div className="needs-js">
            <Heading>
              Send Me a <span className="text-lilac">Message</span>
            </Heading>
            <p className="mb-7 mt-4 text-lg text-soft">
              Have a question or a project idea? I&apos;d love to hear from you.
            </p>
            <ContactForm email={site.email} />
          </div>
          <div className="border-edge lg:border-l lg:pl-12">
            <Image
              src="/images/art/monitor.webp"
              alt=""
              width={376}
              height={240}
              loading="lazy"
              className="art-fade h-auto w-full max-lg:hidden"
            />
            <ul className="mt-4 space-y-6">
              {notes.map(({ title, text, icon }) => (
                <li key={title} className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#2a1280] text-lilac">
                    <Icon name={icon} className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-lg">{title}</h3>
                    <p className="text-base text-soft">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
