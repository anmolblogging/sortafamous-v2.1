import type { Metadata } from "next";
import { pageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ogDefaults } from "@/lib/site";
import { LegalPage, LegalLink, type LegalSection } from "@/components/LegalPage";
import { CookieSettingsLink } from "@/components/CookieSettingsLink";
import { LEGAL_EMAIL } from "@/lib/legal";

// Text supplied by Sorta Famous (Cookie Policy_SF.docx). Placeholders are filled in;
// the "Cookies used on this website" list comes from the 2 December 2026 cookie scan.
const LAST_UPDATED = "17 December 2026";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How Sorta Famous uses cookies and similar technologies on its website, which cookies are used, and how to manage your cookie preferences.",
  keywords: ["Sorta Famous cookie policy", "cookie policy"],
  alternates: { canonical: "/cookie-policy" },
  openGraph: { ...ogDefaults, url: "/cookie-policy", title: "Cookie Policy · Sorta Famous" },
};

const mail = <LegalLink href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</LegalLink>;
const site = <LegalLink href="https://sortafamous.in">https://sortafamous.in</LegalLink>;

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    blocks: [
      {
        type: "p",
        content: (
          <>
            Sorta Famous, a partnership firm established under the laws of India (hereinafter referred to as
            &ldquo;Sorta Famous&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;), operates the website {site} (&ldquo;Website&rdquo;).
          </>
        ),
      },
      {
        type: "p",
        content: (
          <>
            This Cookie Policy explains how we use cookies and similar tracking technologies when you visit or interact
            with our Website. It also explains the types of cookies that may be used, the purposes for which they are used
            and the choices available to you to manage your cookie preferences. This Policy should be read along with our{" "}
            <LegalLink href="/privacy-policy">Privacy Notice</LegalLink>, which provides further information regarding the
            collection, use, storage and processing of personal data by Sorta Famous.
          </>
        ),
      },
    ],
  },
  {
    id: "what-are-cookies",
    title: "What are cookies?",
    blocks: [
      {
        type: "p",
        content:
          "Cookies are small text files that are placed on your computer, mobile device or other electronic device when you visit a website. They help websites recognise your device, remember certain preferences, improve website functionality and understand how visitors interact with the website.",
      },
      { type: "p", content: "Cookies may be classified as:" },
      {
        type: "list",
        items: [
          <><strong className="text-ink">Session Cookies:</strong> These are temporary cookies that remain on your device during a browsing session and are generally deleted when you close your browser.</>,
          <><strong className="text-ink">Persistent Cookies:</strong> These cookies remain on your device for a specified period or until they are manually deleted.</>,
          <><strong className="text-ink">First-Party Cookies:</strong> These are cookies placed directly by Sorta Famous through its Website.</>,
          <><strong className="text-ink">Third-Party Cookies:</strong> These are cookies placed by third-party service providers whose tools, services or integrations may be used on our Website.</>,
        ],
      },
      {
        type: "p",
        content:
          "Apart from cookies, we may also use similar technologies such as pixels, tags, scripts and web beacons for analytics, functionality and measurement purposes.",
      },
    ],
  },
  {
    id: "types",
    title: "Types of cookies we use",
    blocks: [
      {
        type: "p",
        content:
          "Depending on the functionality and technology implemented on our Website, Sorta Famous may use the following categories of cookies:",
      },
      {
        type: "sub",
        title: "3.1 Strictly Necessary Cookies",
        blocks: [
          {
            type: "p",
            content:
              "These cookies are essential for the basic functioning, security and accessibility of our Website. They enable core functionalities such as page navigation, website security and remembering cookie consent preferences. These cookies cannot generally be disabled through our cookie preference mechanism as the Website may not function properly without them.",
          },
        ],
      },
      {
        type: "sub",
        title: "3.2 Functional Cookies",
        blocks: [
          {
            type: "p",
            content:
              "These cookies enable the Website to remember certain preferences and settings to provide an improved browsing experience. They may support functionalities such as embedded content, social media integrations and other interactive features.",
          },
        ],
      },
      {
        type: "sub",
        title: "3.3 Analytics and Performance Cookies",
        blocks: [
          {
            type: "p",
            content:
              "These cookies help us understand how visitors interact with our Website, including the pages visited, time spent on the Website, traffic sources and general browsing patterns. The information collected may be used to analyse website performance, identify areas for improvement and enhance the overall user experience.",
          },
        ],
      },
      {
        type: "sub",
        title: "3.4 Advertising and Marketing Cookies",
        blocks: [
          {
            type: "p",
            content:
              "Where implemented, these cookies may be used to measure the effectiveness of marketing campaigns, understand visitor interests and deliver relevant advertisements or promotional content across websites and digital platforms.",
          },
        ],
      },
      {
        type: "sub",
        title: "3.5 Social Media Cookies",
        blocks: [
          {
            type: "p",
            content:
              "Where social media features, plugins or embedded content are integrated into our Website, the relevant social media platforms may place cookies or use similar technologies to facilitate their services, measure engagement or track interactions.",
          },
        ],
      },
    ],
  },
  {
    id: "third-party",
    title: "Third-party cookies and technologies",
    blocks: [
      {
        type: "p",
        content:
          "Our Website may integrate third-party services and tools to support website functionality, analytics, marketing and social media integrations.",
      },
      { type: "p", content: "Depending on the tools implemented, these may include services provided by:" },
      {
        type: "list",
        items: [
          <><strong className="text-ink">Google Analytics and Google Tag Manager:</strong> for website analytics and tag management.</>,
          <><strong className="text-ink">Meta Platforms (Facebook and Instagram):</strong> for social media integrations and advertising measurement.</>,
          <><strong className="text-ink">LinkedIn:</strong> for social media integrations and campaign measurement.</>,
          <><strong className="text-ink">YouTube:</strong> for embedded video content.</>,
          "Other analytics, advertising, social media or technology service providers engaged by Sorta Famous.",
        ],
      },
      {
        type: "p",
        content:
          "These third-party service providers may collect information about your interaction with our Website through cookies, pixels or similar technologies. Their collection and use of information may also be governed by their respective privacy and cookie policies. Sorta Famous does not control the independent cookie practices of third-party platforms. Users are encouraged to review the relevant third-party privacy policies for further information.",
      },
      {
        type: "p",
        content: (
          <>
            <strong className="text-ink">Note:</strong> The above list is indicative and does not mean that every listed
            service is necessarily active on our Website. The cookies currently in use are listed in the next section.
          </>
        ),
      },
    ],
  },
  {
    id: "cookie-list",
    title: "Cookies used on this website",
    blocks: [
      {
        type: "p",
        content:
          "Non-essential cookies are set only after you give consent for the relevant category through our cookie banner or cookie settings.",
      },
      {
        type: "table",
        head: ["Name", "Provider", "Category", "Purpose", "Duration"],
        rows: [
          ["sf_consent", "Sorta Famous", "Strictly necessary", "Stores your cookie choices, a random consent ID, the date and the policy version", "6 months"],
          ["sf:intro-seen, sf:lead-popup-seen (session storage)", "Sorta Famous", "Strictly necessary", "Shows the opening animation and the enquiry pop-up only once per visit", "Until the browser tab is closed"],
          ["_ga", "Google (Google Analytics 4)", "Analytics", "Distinguishes unique visitors", "2 years"],
          ["_ga_0QMZDRK92R", "Google (Google Analytics 4)", "Analytics", "Keeps the visit (session) state", "2 years"],
          ["_fbp", "Meta Platforms", "Marketing", "Identifies the browser to measure Facebook and Instagram ad campaigns", "90 days"],
          ["lastExternalReferrer, lastExternalReferrerTime (local storage)", "Meta Platforms", "Marketing", "Records which external website you came from, for ad measurement", "Until cleared or consent is withdrawn"],
          ["_gcl_au", "Google (Google Ads)", "Marketing", "Measures which Google ads lead to enquiries", "90 days"],
          ["fr (on facebook.com)", "Meta Platforms", "Marketing", "Ad delivery and measurement, set by Meta on its own domain for people who use Facebook", "90 days"],
          ["Google Maps cookies, e.g. NID (on google.com)", "Google", "Functional", "Set by Google inside the embedded office map to run the map service", "Up to 6 months"],
        ],
      },
    ],
  },
  {
    id: "purpose",
    title: "Purpose of using cookies",
    blocks: [
      { type: "p", content: "We use cookies and similar technologies, where applicable, for the following purposes:" },
      {
        type: "list",
        items: [
          "To ensure the proper functioning and security of our Website.",
          "To remember user preferences and settings.",
          "To understand visitor behaviour and website usage patterns.",
          "To analyse website traffic and performance.",
          "To improve website functionality and user experience.",
          "To measure the effectiveness of our marketing and advertising campaigns.",
          "To support social media integrations and embedded content.",
          "To identify technical issues and improve our Website.",
        ],
      },
    ],
  },
  {
    id: "your-choices",
    title: "Your cookie preferences and choices",
    blocks: [
      { type: "p", content: "We respect your choices regarding the use of cookies on our Website." },
      { type: "p", content: "Where applicable, our Website may display a cookie consent banner through which you can:" },
      {
        type: "list",
        items: ["Accept all cookies.", "Reject non-essential cookies.", "Manage or customise your cookie preferences."],
      },
      {
        type: "p",
        content: (
          <>
            You can change or withdraw your choices at any time from{" "}
            <CookieSettingsLink className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition" />{" "}
            at the bottom of every page.
          </>
        ),
      },
      {
        type: "p",
        content:
          "Strictly necessary cookies may continue to operate as they are required for the basic functioning and security of the Website. You may also manage or delete cookies through your browser settings. Most browsers allow you to view, block or delete cookies stored on your device. Please note that disabling certain cookies may affect the availability or functionality of some features of our Website.",
      },
    ],
  },
  {
    id: "browser",
    title: "How to manage cookies through your browser",
    blocks: [
      {
        type: "p",
        content:
          "You may manage cookie settings through your browser. The relevant settings are generally available under the privacy or security section of your browser.",
      },
      { type: "p", content: "For reference:" },
      {
        type: "list",
        items: [
          "Google Chrome: Settings → Privacy and Security → Third-party cookies.",
          "Mozilla Firefox: Settings → Privacy & Security → Cookies and Site Data.",
          "Safari: Settings → Privacy.",
          "Microsoft Edge: Settings → Privacy, Search & Services → Cookies.",
        ],
      },
      {
        type: "p",
        content: (
          <>
            <strong className="text-ink">Note:</strong> Please refer to your browser&rsquo;s official support documentation for detailed instructions.
          </>
        ),
      },
    ],
  },
  {
    id: "retention",
    title: "Data protection and retention",
    blocks: [
      {
        type: "p",
        content: (
          <>
            Information collected through cookies and similar technologies may constitute personal data where it relates
            to an identifiable individual. Sorta Famous will handle such information in accordance with its{" "}
            <LegalLink href="/privacy-policy">Privacy Policy</LegalLink> and applicable Indian data protection laws,
            including the Digital Personal Data Protection Act, 2023 and the rules thereunder, to the extent applicable.
          </>
        ),
      },
      {
        type: "p",
        content:
          "Cookie-related information will be retained only for as long as necessary for the purposes for which it is collected, subject to applicable legal requirements. Where consent is required, we will provide an appropriate mechanism for obtaining and managing such consent and maintain relevant consent records, wherever applicable.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to this Cookie Policy",
    blocks: [
      {
        type: "p",
        content:
          "Sorta Famous reserves the right to modify or update this Cookie Policy from time to time to reflect changes in our website functionality, technology, business practices or applicable legal requirements. Any updates will be published on this page along with the revised \"Last Updated\" date. We encourage visitors to review this Policy periodically.",
      },
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    blocks: [
      {
        type: "p",
        content:
          "If you have any questions, concerns or requests regarding this Cookie Policy or our use of cookies and similar technologies, you may contact us at:",
      },
      {
        type: "contact",
        rows: [
          { label: "Name", value: "Sorta Famous" },
          { label: "Email", value: mail },
          { label: "Website", value: site },
        ],
      },
      { type: "p", content: "We will endeavour to address your queries and concerns in accordance with applicable laws." },
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd
        data={pageSchema({
          path: "/cookie-policy",
          name: "Cookie Policy",
          description: String(metadata.description),
          crumbs: [{ name: "Cookie Policy", path: "/cookie-policy" }],
        })}
      />
      <LegalPage
        eyebrow="Cookie Policy"
        title="Cookies,"
        italic="and your choices"
        lastUpdated={LAST_UPDATED}
        intro="Which cookies and similar technologies our website uses, why, and how you can manage them."
        sections={sections}
      />
    </>
  );
}
