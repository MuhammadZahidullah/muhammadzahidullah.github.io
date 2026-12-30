import Link from "next/link";
import { site } from "@/content/site";
import { ThemeSwitch } from "./theme-switch";

const links = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  return (
    <header className="shell flex flex-wrap items-center justify-between gap-x-8 py-4">
      <Link href="/" className="py-2 font-serif text-lg hover:text-accent">
        {site.name}
      </Link>
      <div className="flex items-center gap-1">
        <nav aria-label="Main">
          <ul className="-ml-3 flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block px-3 py-2.5 font-medium underline-offset-4 hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeSwitch />
      </div>
    </header>
  );
}
