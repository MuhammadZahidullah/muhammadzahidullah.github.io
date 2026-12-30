import { brandIcons, outlineIcons } from "./icon-shapes";

export type IconName = keyof typeof outlineIcons;
export type BrandName = keyof typeof brandIcons;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      dangerouslySetInnerHTML={{ __html: outlineIcons[name] }}
    />
  );
}

export function BrandIcon({ name, className = "size-6" }: { name: BrandName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={brandIcons[name]} />
    </svg>
  );
}
