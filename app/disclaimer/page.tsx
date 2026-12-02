import type { Metadata } from "next";
import { pageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ogDefaults } from "@/lib/site";
import { LegalPage, type LegalSection } from "@/components/LegalPage";

// Text supplied by Sorta Famous (Disclaimer_SF.docx); only the section headings were added.
const LAST_UPDATED = "2 December 2026";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Website content is for general information only. Sorta Famous does not guarantee specific media coverage, reach or campaign results.",
  keywords: ["Sorta Famous disclaimer", "disclaimer"],
  alternates: { canonical: "/disclaimer" },
  openGraph: { ...ogDefaults, url: "/disclaimer", title: "Disclaimer · Sorta Famous" },
};

const sections: LegalSection[] = [
  {
    id: "general-information",
    title: "General information",
    blocks: [
      {
        type: "p",
        content:
          "The content on this website is intended for general information purposes only. While we strive to keep the information accurate and up to date, Sorta Famous does not guarantee specific results in terms of media coverage, brand visibility, audience reach, engagement or campaign performance, as outcomes may vary depending on several factors, including market conditions and third-party platforms.",
      },
    ],
  },
  {
    id: "featured-work",
    title: "Featured projects and campaigns",
    blocks: [
      {
        type: "p",
        content:
          "The projects and campaigns featured on this website are shared to showcase our work and experience and should not be considered a guarantee of similar results. All services and deliverables are subject to mutually agreed terms between Sorta Famous and its clients.",
      },
    ],
  },
  {
    id: "content-ownership",
    title: "Content ownership",
    blocks: [
      {
        type: "p",
        content:
          "All content, visuals, designs and materials on this website are owned by or used with permission by Sorta Famous and may not be reproduced or used without prior authorisation.",
      },
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd
        data={pageSchema({
          path: "/disclaimer",
          name: "Disclaimer",
          description: String(metadata.description),
          crumbs: [{ name: "Disclaimer", path: "/disclaimer" }],
        })}
      />
      <LegalPage
        eyebrow="Disclaimer"
        title="What we share,"
        italic="and what it means"
        lastUpdated={LAST_UPDATED}
        intro="What the information and featured work on this website do, and do not, promise."
        sections={sections}
      />
    </>
  );
}
