import Link from "next/link";
import { pages, site } from "@/content/site";
import { NavLinks } from "./nav-links";
import { ButtonLink, SocialLinks } from "./ui";

function Logo() {
  return <span className="gradient-text text-3xl font-extrabold tracking-tight">ZK.</span>;
}

export function SiteHeader() {
  return (
    <header className="shell pt-4">
      <div className="panel flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-2 py-2.5 min-[400px]:px-4 sm:px-6">
        <Link href="/" className="relative flex items-center gap-4 py-1">
          <Logo />
          <span className="font-semibold max-xl:sr-only">{site.name}</span>
        </Link>
        <nav aria-label="Main" className="max-lg:order-last max-lg:w-full">
          <NavLinks />
        </nav>
        <ButtonLink href="/contact/" icon="message-circle">
          Let&apos;s Talk
        </ButtonLink>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-edge/60">
      <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-6 py-8">
        <div className="flex items-center gap-4">
          <Logo />
          <div>
            <p className="font-semibold">{site.name}</p>
            <p className="text-base text-soft">{site.ambition}</p>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="-mx-3 flex flex-wrap">
            {pages.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="block px-3 py-2 underline-offset-4 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
      </div>
      <p className="border-t border-edge/60 px-4 py-6 text-center text-base text-soft">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
