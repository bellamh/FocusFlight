import type { ReactNode } from "react";

interface SectionCardProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
  tone?: "default" | "highlight";
}

export function SectionCard({
  eyebrow,
  title,
  description,
  children,
  className = "",
  tone = "default",
}: SectionCardProps) {
  const baseClass =
    tone === "highlight"
      ? "rounded-[2rem] border border-[var(--surface)] bg-gradient-to-br from-[var(--ff-persian)] to-[var(--ff-dusk)] p-8 shadow-2xl shadow-black/20"
      : "rounded-[2rem] border border-[var(--surface)] bg-[var(--surface)] p-8 shadow-2xl shadow-black/10 md:p-10";

  return (
    <div className={`${baseClass} ${className}`.trim()}>
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--ff-icy)]">
        {eyebrow}
      </p>
      {title ? (
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{title}</h2>
      ) : null}
      {description ? (
        <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
