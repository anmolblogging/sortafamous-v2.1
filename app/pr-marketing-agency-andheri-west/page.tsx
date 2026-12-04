import type { Metadata } from "next";
import Link from "next/link";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { MapEmbed } from "@/components/MapEmbed";
import { pageSchema } from "@/lib/seo";
import { SITE_URL, ogDefaults } from "@/lib/site";
import { cases } from "@/lib/cases";
import { OFFICE_PAGE, servicePages } from "@/lib/service-pages";

const TITLE = "PR & Marketing Agency in Andheri West, Mumbai";
const DESCRIPTION =
  "Sorta Famous is a PR and marketing agency in Andheri West, Mumbai, off New Link Road. PR, social media, branding and performance marketing. Mon–Fri, 10am–7pm.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["PR agency Andheri West", "marketing agency Andheri West", "PR agency Andheri", "social media agency Andheri", "digital marketing agency Andheri West", "PR agency near me Mumbai"],
  alternates: { canonical: OFFICE_PAGE },
  openGraph: { ...ogDefaults, url: OFFICE_PAGE, title: TITLE, description: DESCRIPTION, images: ["/images/art/office-andheri-west.webp"] },
};

const ADDRESS =
  "Patel Commercial Premises, 203, Off New Link Rd, opp. T-Series, above HDFC bank, Veera Desai Industrial Estate, Andheri West, Mumbai, Maharashtra 400053";
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Sorta Famous, ${ADDRESS}`)}`;

const AREAS = ["Andheri West", "Andheri East", "Versova", "Lokhandwala", "Oshiwara", "Juhu", "Jogeshwari", "Goregaon", "Vile Parle", "Bandra"];

const FAQS = [
  {
    q: "Where is the Sorta Famous office?",
    a: `Our office is at ${ADDRESS}, opposite T-Series and above HDFC Bank.`,
  },
  {
    q: "Can I meet the team at the office?",
    a: "Yes. We're open Monday to Friday, 10am to 7pm. Call or WhatsApp us on +91 88149 99939 before you visit so the right strategist is there to meet you. We also meet online.",
  },
  {
    q: "Do you only work with businesses in Andheri?",
    a: "No. Andheri West is our base, and we work with brands, founders and public figures across Mumbai and India.",
  },
  {
    q: "Which services do you offer from Andheri West?",
    a: "Public relations, social media marketing, brand management, performance marketing and personal branding, as monthly retainers or one-time projects.",
  },
];

const wrap = "px-6 md:px-12 lg:px-16 xl:px-28";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow mb-4 flex items-center gap-2">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {children}
    </div>
  );
}

export default function AndheriWestPage() {
  const work = cases.filter((c) => !c.hidden).slice(0, 3);

  return (
    <div className="bg-cream text-ink overflow-x-clip">
      <Nav />
      <main>
        <JsonLd
          data={pageSchema({
            path: OFFICE_PAGE,
            name: TITLE,
            description: DESCRIPTION,
            crumbs: [{ name: "Andheri West office", path: OFFICE_PAGE }],
            extra: [
              {
                "@type": "FAQPage",
                "@id": `${SITE_URL}${OFFICE_PAGE}#faq`,
                mainEntity: FAQS.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              },
            ],
          })}
        />

        {/* hero */}
        <section className={`${wrap} pt-28 md:pt-40 pb-14 md:pb-20`}>
          <div className="mx-auto max-w-[1480px]">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Andheri West office" }]} />
            <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              <div>
                <Reveal>
                  <h1 className="serif text-[clamp(2.4rem,6vw,5.2rem)] leading-[1] tracking-[-0.03em]">
                    PR &amp; Marketing Agency in <span className="serif-italic">Andheri West, Mumbai</span>
                  </h1>
                </Reveal>
                <Reveal delay={80}>
                  <div className="mt-8 space-y-4 text-ink-soft text-lg leading-relaxed max-w-2xl">
                    <p>
                      Sorta Famous works out of Andheri West, off New Link Road, in the middle of Mumbai&apos;s media and
                      entertainment district. It&apos;s where we plan PR campaigns, create content, run ad accounts and meet the
                      brands, founders and public figures we work with.
                    </p>
                    <p>
                      Being here keeps us close to the journalists, studios, creators and production houses that much of our work
                      depends on, and an easy trip for clients across the western suburbs.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={140}>
                  <dl className="mt-10 grid gap-5 rounded-[1.5rem] border border-ink/10 bg-card p-6 md:p-8 sm:grid-cols-2">
                    <div className="flex gap-3 sm:col-span-2">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                      <div>
                        <dt className="eyebrow">Address</dt>
                        <dd className="mt-1 text-ink leading-relaxed">Sorta Famous, {ADDRESS}</dd>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                      <div>
                        <dt className="eyebrow">Hours</dt>
                        <dd className="mt-1 text-ink">Mon–Fri, 10am–7pm<br /><span className="text-ink-soft">Sat–Sun closed</span></dd>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                      <div>
                        <dt className="eyebrow">Phone &amp; WhatsApp</dt>
                        <dd className="mt-1"><a href="tel:+918814999939" className="text-ink hover:text-brand transition">+91 88149 99939</a></dd>
                      </div>
                    </div>
                    <div className="flex gap-3 sm:col-span-2">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                      <div>
                        <dt className="eyebrow">Email</dt>
                        <dd className="mt-1"><a href="mailto:hellothere@sortafamous.in" className="text-ink hover:text-brand transition">hellothere@sortafamous.in</a></dd>
                      </div>
                    </div>
                  </dl>
                </Reveal>

              </div>

              <div>
              <Reveal delay={100}>
                <figure>
                  <div className="aspect-[2/3] max-h-[78vh] overflow-hidden rounded-[2rem] border border-brand/15 bg-muted">
                    <img
                      src="/images/art/office-andheri-west.webp"
                      srcSet="/images/art/office-andheri-west-600.webp 600w, /images/art/office-andheri-west.webp 1000w"
                      sizes="(min-width: 1024px) 35vw, 90vw"
                      width={1000}
                      height={1500}
                      alt="Reception and glass-walled meeting rooms at the Sorta Famous office in Andheri West, Mumbai"
                      fetchPriority="high"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-sm text-ink-soft">Our office at Patel Commercial Premises, Andheri West.</figcaption>
                </figure>
              </Reveal>
                <Reveal delay={180}>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-brand text-cream px-7 py-4 text-sm hover:opacity-90 transition">
                      Book a consultation <span aria-hidden>→</span>
                    </Link>
                    <a href={DIRECTIONS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-4 text-sm hover:border-brand transition">
                      Get directions <span aria-hidden>↗</span>
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* map */}
        <section className={`${wrap} pb-16 md:pb-24`}>
          <div className="mx-auto max-w-[1480px]">
            <div className="h-72 md:h-96 overflow-hidden rounded-[2rem] bg-ink-gradient">
              <MapEmbed />
            </div>
          </div>
        </section>

        {/* services */}
        <section className={`${wrap} py-16 md:py-24 border-t border-ink/10`}>
          <div className="mx-auto max-w-[1480px]">
            <Eyebrow>What we do</Eyebrow>
            <h2 className="serif text-4xl md:text-5xl max-w-3xl">
              Services from our <span className="serif-italic">Andheri West</span> studio
            </h2>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {servicePages.map((s) => (
                <li key={s.slug} className="rounded-[1.5rem] border border-ink/10 bg-card overflow-hidden">
                  <Link href={`/services/${s.slug}`} className="group block h-full p-6 md:p-8 hover:bg-brand/[0.04] transition">
                    <h3 className="serif text-2xl group-hover:text-brand transition">{s.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.feel}</p>
                    <span className="mt-4 inline-block text-sm text-brand">Explore {s.name.toLowerCase()} →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* areas */}
        <section className={`${wrap} py-16 md:py-24 border-t border-ink/10`}>
          <div className="mx-auto max-w-[1480px] grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Eyebrow>Nearby</Eyebrow>
              <h2 className="serif text-4xl md:text-5xl">
                Working with brands <span className="serif-italic">across Mumbai</span>
              </h2>
            </div>
            <div>
              <p className="text-lg text-ink-soft leading-relaxed">
                Clients from across the western suburbs meet us here, and we work with brands, founders and
                public figures across Mumbai and India, in person or online.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {AREAS.map((a) => (
                  <li key={a} className="pill">{a}</li>
                ))}
              </ul>
              <p className="mt-6 text-ink-soft">
                Local business? Read our guide to{" "}
                <Link href="/social-media-marketing-in-andheri" className="text-ink underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition">
                  social media marketing in Andheri
                </Link>{" "}
                and{" "}
                <Link href="/local-pr-guide-andheri-mumbai" className="text-ink underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition">
                  local PR in Andheri
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* work */}
        <section className={`${wrap} py-16 md:py-24 border-t border-ink/10`}>
          <div className="mx-auto max-w-[1480px]">
            <Eyebrow>Selected work</Eyebrow>
            <h2 className="serif text-4xl md:text-5xl">
              Made in <span className="serif-italic">Andheri West</span>
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {work.map((c) => (
                <Link key={c.slug} href={`/work/${c.slug}`} className="group block">
                  <div className="aspect-video overflow-hidden rounded-[1.5rem] bg-muted">
                    <img src={c.cover} alt={`${c.client}: ${c.t}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-4 text-sm text-ink-soft">{c.outlet}</div>
                  <div className="serif text-2xl mt-1 group-hover:text-brand transition">{c.client}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className={`${wrap} py-16 md:py-24 border-t border-ink/10`}>
          <div className="mx-auto max-w-[1480px] grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="serif text-4xl md:text-5xl">
                Visiting <span className="serif-italic">us</span>
              </h2>
            </div>
            <div className="divide-y divide-ink/15 border-y border-ink/15">
              {FAQS.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg text-ink [&::-webkit-details-marker]:hidden">
                    <h3 className="font-sans text-lg font-medium">{f.q}</h3>
                    <span aria-hidden className="mt-1 text-xl leading-none text-brand transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-ink-soft leading-relaxed max-w-2xl">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
