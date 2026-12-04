import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { pageSchema } from "@/lib/seo";
import { SITE_URL, ogDefaults } from "@/lib/site";
import { getCase } from "@/lib/cases";
import { OFFICE_PAGE, getServicePage, servicePages } from "@/lib/service-pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) return {};
  const path = `/services/${s.slug}`;
  return {
    title: { absolute: s.title },
    description: s.description,
    keywords: s.keywords,
    alternates: { canonical: path },
    openGraph: { ...ogDefaults, url: path, title: s.title, description: s.description, images: [s.img] },
  };
}

const wrap = "px-6 md:px-12 lg:px-16 xl:px-28";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow mb-4 flex items-center gap-2">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {children}
    </div>
  );
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) notFound();

  const path = `/services/${s.slug}`;
  const cases = s.cases.map(getCase).filter((c) => c && !c.hidden);
  const others = servicePages.filter((o) => o.slug !== s.slug);

  return (
    <div className="bg-cream text-ink overflow-x-clip">
      <Nav />
      <main>
        <JsonLd
          data={pageSchema({
            path,
            name: s.h1,
            description: s.description,
            crumbs: [
              { name: "Services", path: "/services" },
              { name: s.name, path },
            ],
            extra: [
              {
                "@type": "Service",
                "@id": `${SITE_URL}${path}#service`,
                name: s.name,
                serviceType: s.name,
                description: s.description,
                url: `${SITE_URL}${path}`,
                image: `${SITE_URL}${s.img}`,
                provider: { "@id": `${SITE_URL}/#organization` },
                areaServed: [
                  { "@type": "City", name: "Mumbai" },
                  { "@type": "Country", name: "India" },
                ],
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: `${s.name} services`,
                  itemListElement: s.included.map((it) => ({
                    "@type": "Offer",
                    itemOffered: { "@type": "Service", name: it.name, description: it.desc },
                  })),
                },
              },
              {
                "@type": "FAQPage",
                "@id": `${SITE_URL}${path}#faq`,
                mainEntity: [s.definition, ...s.faqs].map((f) => ({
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
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: s.name }]} />
            <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <div>
                <Reveal>
                  <h1 className="serif text-[clamp(2.4rem,6vw,5.2rem)] leading-[1] tracking-[-0.03em]">{s.h1}</h1>
                </Reveal>
                <Reveal delay={60}>
                  <p className="serif-italic text-xl md:text-2xl mt-5 text-brand max-w-xl">{s.feel}</p>
                </Reveal>
                <Reveal delay={120}>
                  <div className="mt-8 space-y-4 text-ink-soft text-lg leading-relaxed max-w-2xl">
                    {s.intro.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </Reveal>
                <Reveal delay={180}>
                  <div className="mt-10 flex flex-wrap gap-3">
                    <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-brand text-cream px-7 py-4 text-sm hover:opacity-90 transition">
                      Book a consultation <span aria-hidden>→</span>
                    </Link>
                    <Link href="/#work" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-4 text-sm hover:border-brand transition">
                      See our work
                    </Link>
                  </div>
                </Reveal>
              </div>
              <Reveal delay={100}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-brand/15 bg-muted">
                  <img
                    src={s.img}
                    srcSet={`${s.img.replace(/\.webp$/, "-800.webp")} 800w, ${s.img} 1200w`}
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    width={1200}
                    height={900}
                    alt={s.alt}
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* quick answer: a quotable definition and a comparison */}
        <section className={`${wrap} py-16 md:py-24 border-t border-ink/10`}>
          <div className="mx-auto max-w-[1480px] grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div>
              <Eyebrow>Quick answer</Eyebrow>
              <h2 className="serif text-4xl md:text-5xl">{s.definition.q}</h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">{s.definition.a}</p>
            </div>
            <div className="min-w-0">
              <h3 className="font-sans text-base font-medium text-ink mb-4">{s.comparison.title}</h3>
              <div className="overflow-x-auto rounded-[1.5rem] border border-ink/10 bg-card">
                <table className="w-full min-w-[34rem] text-left text-sm">
                  <thead>
                    <tr className="border-b border-ink/10">
                      {s.comparison.cols.map((c, i) => (
                        <th key={i} scope="col" className={`px-5 py-4 font-medium ${i === 0 ? "text-ink-soft" : "text-ink"}`}>
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10">
                    {s.comparison.rows.map((r) => (
                      <tr key={r[0]} className="align-top">
                        <th scope="row" className="px-5 py-4 font-normal text-ink-soft">{r[0]}</th>
                        <td className="px-5 py-4 leading-relaxed text-ink">{r[1]}</td>
                        <td className="px-5 py-4 leading-relaxed text-ink">{r[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* what's included */}
        <section className={`${wrap} py-16 md:py-24 border-t border-ink/10`}>
          <div className="mx-auto max-w-[1480px]">
            <Eyebrow>What&apos;s included</Eyebrow>
            <h2 className="serif text-4xl md:text-5xl max-w-3xl">
              Our {s.name.toLowerCase()} <span className="serif-italic">services</span>
            </h2>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.included.map((it) => (
                <li key={it.name} className="rounded-[1.5rem] border border-ink/10 bg-card p-6 md:p-8">
                  <h3 className="font-sans text-base font-medium text-ink">{it.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{it.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* approach */}
        <section className={`${wrap} py-16 md:py-24 border-t border-ink/10`}>
          <div className="mx-auto max-w-[1480px] grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Eyebrow>How we work</Eyebrow>
              <h2 className="serif text-4xl md:text-5xl">
                From first call to <span className="serif-italic">results</span>
              </h2>
              <p className="mt-5 text-ink-soft leading-relaxed max-w-md">
                Monthly retainers or one-time projects. Every engagement starts with a discovery call and a clear proposal, with no
                fixed packages: the scope follows your goals.
              </p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {s.approach.map((a, i) => (
                <li key={a.t} className="rounded-[1.5rem] border border-ink/10 bg-card p-6">
                  <span className="serif text-3xl text-ink/25 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-sans text-base font-medium text-ink">{a.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* who it's for */}
        <section className={`${wrap} py-16 md:py-24 border-t border-ink/10`}>
          <div className="mx-auto max-w-[1480px] grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Eyebrow>Who it&apos;s for</Eyebrow>
              <h2 className="serif text-4xl md:text-5xl">
                Built for <span className="serif-italic">people like you</span>
              </h2>
            </div>
            <ul className="space-y-4">
              {s.forWhom.map((w) => (
                <li key={w} className="flex gap-3 text-lg text-ink-soft leading-relaxed">
                  <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* related work */}
        {cases.length > 0 && (
          <section className={`${wrap} py-16 md:py-24 border-t border-ink/10`}>
            <div className="mx-auto max-w-[1480px]">
              <Eyebrow>Selected work</Eyebrow>
              <h2 className="serif text-4xl md:text-5xl">
                {s.name} <span className="serif-italic">in practice</span>
              </h2>
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cases.map((c) => (
                  <Link key={c!.slug} href={`/work/${c!.slug}`} className="group block">
                    <div className="aspect-video overflow-hidden rounded-[1.5rem] bg-muted">
                      <img
                        src={c!.cover}
                        alt={`${c!.client}: ${c!.t}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-4 text-sm text-ink-soft">{c!.outlet}</div>
                    <div className="serif text-2xl mt-1 group-hover:text-brand transition">{c!.client}</div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className={`${wrap} py-16 md:py-24 border-t border-ink/10`}>
          <div className="mx-auto max-w-[1480px] grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="serif text-4xl md:text-5xl">
                {s.name}, <span className="serif-italic">answered</span>
              </h2>
            </div>
            <div className="divide-y divide-ink/15 border-y border-ink/15">
              {s.faqs.map((f) => (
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

        {/* reading + other services */}
        <section className={`${wrap} py-16 md:py-24 border-t border-ink/10`}>
          <div className="mx-auto max-w-[1480px] grid gap-12 md:grid-cols-2">
            <div>
              <Eyebrow>Further reading</Eyebrow>
              <ul className="space-y-3">
                {s.reading.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="text-lg text-ink underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition">
                      {r.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Eyebrow>Other services</Eyebrow>
              <ul className="space-y-3">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/services/${o.slug}`} className="text-lg text-ink underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition">
                      {o.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={OFFICE_PAGE} className="text-lg text-ink underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition">
                    Our office in Andheri West
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* closing CTA */}
        <section className={`${wrap} pb-20 md:pb-28`}>
          <div className="mx-auto max-w-[1480px] rounded-[2rem] bg-ink-gradient text-cream p-10 md:p-16">
            <h2 className="serif text-[clamp(2rem,5vw,4rem)] leading-[1.05] max-w-3xl">
              Let&apos;s talk about your <span className="serif-italic">{s.name.toLowerCase()}</span>
            </h2>
            <p className="mt-6 text-cream/70 max-w-xl">
              Tell us where you are and where you want to be. We&apos;ll reply with a clear plan, whether it&apos;s a retainer or a
              one-time project.
            </p>
            <Link href="/contact" className="mt-10 inline-flex items-center gap-2 rounded-full bg-cream text-ink px-7 py-4 text-sm hover:opacity-90 transition">
              Book a consultation <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
