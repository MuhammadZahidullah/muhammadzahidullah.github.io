import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="shell py-20 sm:py-32">
      <h1 className="text-5xl sm:text-7xl">Page not found</h1>
      <p className="mt-6 max-w-xl text-lg">
        This address doesn&apos;t match a page on the site. It may have been typed incorrectly or
        moved.
      </p>
      <div className="mt-8">
        <ButtonLink href="/" arrow>
          Go to the home page
        </ButtonLink>
      </div>
    </div>
  );
}
