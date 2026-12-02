"use client";

import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Standard section header used across the site:
 * a small eyebrow label with a green accent dot, and a large serif heading
 * stacked directly beneath it. Pass `marker` for the optional right-side note
 * (e.g. "/ 4 / ©") and `dark` on ink-background sections.
 */
export function SectionHeader({
  eyebrow,
  title,
  marker,
  dark = false,
  className = "",
  as: Heading = "h2",
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  marker?: ReactNode;
  dark?: boolean;
  className?: string;
  /**
   * "h1" when the section is the page's main heading; "eyebrow-h1" makes the
   * small eyebrow label the H1 (keyword line) and the large title a <p>.
   */
  as?: "h1" | "h2" | "eyebrow-h1";
}) {
  const Eyebrow = Heading === "eyebrow-h1" ? "h1" : "div";
  const Title = Heading === "eyebrow-h1" ? "p" : Heading;
  return (
    <div className={`flex items-end justify-between gap-6 ${className}`}>
      <Reveal>
        <Eyebrow className={`eyebrow mb-3 flex items-center gap-2 font-sans ${dark ? "text-cream/50" : ""}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {eyebrow}
        </Eyebrow>
        <Title className={`serif text-4xl md:text-6xl ${dark ? "text-cream" : ""}`}>{title}</Title>
      </Reveal>
      {marker && (
        <Reveal delay={80}>
          <div className={`serif-italic text-sm shrink-0 ${dark ? "text-cream/40" : "text-ink-soft"}`}>
            {marker}
          </div>
        </Reveal>
      )}
    </div>
  );
}
