"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { pages } from "@/content/site";

export function NavLinks() {
  const path = usePathname();

  return (
    <ul className="flex flex-wrap justify-between sm:justify-center sm:gap-1">
      {pages.map(({ label, href }) => {
        const current = href === "/" ? path === "/" : path.startsWith(href.slice(0, -1));
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={current ? "page" : undefined}
              className={`block rounded-full px-1.5 py-2 text-sm font-medium min-[375px]:px-2.5 min-[375px]:text-base min-[420px]:px-3.5 sm:px-4 ${
                current ? "bg-violet" : "hover:bg-panel"
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
