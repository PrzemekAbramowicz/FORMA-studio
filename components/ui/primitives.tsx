import Link from "@/components/ui/site-link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function Action({
  href,
  children,
  kind = "solid",
}: {
  href: string;
  children: ReactNode;
  kind?: "solid" | "outline" | "text" | "light";
}) {
  return (
    <Link href={href} className={`action action--${kind}`}>
      {children}
      <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.6} />
    </Link>
  );
}

export function SectionLabel({ number, children }: { number?: string; children: ReactNode }) {
  return (
    <p className="eyebrow">
      {number && <span>{number} /</span>}
      {children}
    </p>
  );
}

export function PageIntro({
  label,
  title,
  children,
}: {
  label: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="shell page-intro">
      <SectionLabel>{label}</SectionLabel>
      <div className="page-intro-grid">
        <h1 className="display">{title}</h1>
        {children && (
          <div className="intro-note">
            <ArrowDownRight aria-hidden="true" size={23} strokeWidth={1.3} />
            <p>{children}</p>
          </div>
        )}
      </div>
    </header>
  );
}
