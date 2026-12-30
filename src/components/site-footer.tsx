import { site } from "@/content/site";
import { CopyEmail } from "./copy-email";

export function SiteFooter() {
  return (
    <footer id="contact" className="mt-24 bg-wash py-16 sm:py-24">
      <div className="shell">
        <h2 className="text-4xl sm:text-5xl">Contact</h2>
        <p className="mt-5 max-w-xl text-lg">{site.availability}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={`mailto:${site.email}`} className="link text-lg wrap-anywhere sm:text-2xl">
            {site.email}
          </a>
          <CopyEmail email={site.email} />
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <ul className="flex gap-6">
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
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
