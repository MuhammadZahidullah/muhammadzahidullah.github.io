import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { BrandIcon, Icon, type IconName } from "./icon";

type ButtonProps = {
  href: string;
  children: ReactNode;
  icon?: IconName;
  arrow?: boolean;
  outline?: boolean;
};

export function ButtonLink({ href, children, icon, arrow, outline }: ButtonProps) {
  const look = outline
    ? "border-lilac hover:bg-panel"
    : "border-violet bg-linear-to-b from-violet to-violet-deep hover:from-violet-deep";
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center gap-2.5 rounded-full border px-6 py-2.5 font-semibold ${look}`}
    >
      {icon && <Icon name={icon} />}
      {children}
      {arrow && <Icon name="arrow-right" className="size-4" />}
    </Link>
  );
}

export function SocialLinks() {
  const link =
    "grid size-12 place-items-center rounded-full border border-edge hover:border-lilac hover:bg-panel";
  return (
    <ul className="flex gap-3">
      <li>
        <a href={site.github} aria-label="GitHub" className={link}>
          <BrandIcon name="github" />
        </a>
      </li>
      <li>
        <a href={site.linkedin} aria-label="LinkedIn" className={link}>
          <BrandIcon name="linkedin" className="size-5" />
        </a>
      </li>
    </ul>
  );
}

export function IconTile({ name }: { name: IconName }) {
  return (
    <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-edge bg-linear-to-br from-[#2a1280] to-[#160a4d] text-lilac">
      <Icon name={name} className="size-7" />
    </span>
  );
}

export function Heading({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="text-3xl sm:text-4xl">
      <span aria-hidden="true" className="mb-3 block h-1 w-14 rounded-full bg-violet" />
      {children}
    </h2>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-edge bg-panel px-3.5 py-1 text-base">
      {children}
    </span>
  );
}

export type Art = { src: string; width: number; height: number };

type HeroProps = {
  title: ReactNode;
  tagline: string;
  text: string;
  art: Art;
  children?: ReactNode;
};

export function PageHero({ title, tagline, text, art, children }: HeroProps) {
  return (
    <section className="shell grid items-center gap-x-6 gap-y-8 pb-14 pt-10 lg:grid-cols-[1fr_1.15fr]">
      <div>
        <span aria-hidden="true" className="mb-5 block h-1 w-14 rounded-full bg-violet" />
        <h1 className="text-5xl sm:text-6xl xl:text-7xl">{title}</h1>
        <p className="mt-4 text-2xl font-semibold text-soft sm:text-3xl">{tagline}</p>
        <p className="mt-5 max-w-xl text-lg">{text}</p>
        {children && <div className="mt-7 flex flex-wrap items-center gap-4">{children}</div>}
      </div>
      <Image
        src={art.src}
        width={art.width}
        height={art.height}
        alt=""
        loading="eager"
        className="art-fade h-auto w-full max-lg:mx-auto max-lg:max-w-lg"
      />
    </section>
  );
}

export function TalkBanner({ title, text, art }: { title: ReactNode; text: string; art?: Art }) {
  return (
    <section className="shell mt-20">
      <div className="panel grid overflow-hidden sm:items-center lg:grid-cols-[auto_1fr]">
        {art ? (
          <Image
            src={art.src}
            width={art.width}
            height={art.height}
            alt=""
            loading="lazy"
            className="h-full max-h-72 w-full object-cover lg:w-[27rem] lg:[mask-image:linear-gradient(90deg,#000_75%,transparent)]"
          />
        ) : (
          <span className="hidden pl-12 text-lilac lg:block">
            <Icon name="rocket" className="size-16" />
          </span>
        )}
        <div className="flex flex-wrap items-center justify-between gap-6 p-7 sm:p-10">
          <div className="max-w-xl">
            <h2 className="text-3xl">{title}</h2>
            <p className="mt-3 text-lg text-soft">{text}</p>
          </div>
          <ButtonLink href="/contact/" icon="message-circle" arrow>
            Let&apos;s Talk
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
