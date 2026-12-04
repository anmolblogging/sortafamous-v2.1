import Link from "next/link";
import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { Breadcrumbs } from "./Breadcrumbs";
import { BlogList } from "./BlogList";
import type { BlogPost, TaxonomyTerm } from "@/lib/blogs";

const wrap = "px-6 md:px-12 lg:px-16 xl:px-28";

/**
 * Shared layout for the blog category and tag archives: a header with an
 * intro and article count, a scrollable category bar, the latest article as
 * a large feature, the rest in the standard grid, related topics and a
 * closing call to action.
 */
export function BlogArchive({
  eyebrow,
  title,
  intro,
  crumbs,
  categories,
  activeCategoryId,
  posts,
  totalPages,
  totalCount,
  categoryId,
  tagId,
  topics,
  service,
  schema,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  crumbs: { name: string; href?: string }[];
  categories: TaxonomyTerm[];
  activeCategoryId?: number;
  posts: BlogPost[];
  totalPages: number;
  totalCount: number;
  categoryId?: number;
  tagId?: number;
  topics: TaxonomyTerm[];
  service?: { href: string; label: string };
  schema?: ReactNode;
}) {
  const [featured, ...rest] = posts;
  const latest = featured?.formattedDate;

  return (
    <div className="bg-cream text-ink overflow-x-clip min-h-screen flex flex-col">
      <Nav />
      <main className="flex-grow">
        {schema}

        {/* header */}
        <section className={`${wrap} pt-28 md:pt-36`}>
          <div className="mx-auto max-w-[1480px]">
            <Breadcrumbs items={crumbs} />
            <div className="mt-8 grid gap-10 border-b border-ink/15 pb-10 md:pb-14 lg:grid-cols-[1.5fr_1fr] lg:items-end">
              <div>
                <div className="eyebrow mb-4 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {eyebrow}
                </div>
                <h1 className="serif text-[clamp(2.6rem,6.5vw,5.6rem)] leading-[0.98] tracking-[-0.03em]">{title}</h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>
              </div>
              <div className="flex flex-col gap-4 lg:items-end">
                <div className="flex flex-wrap gap-2 text-sm text-ink-soft">
                  <span className="pill">
                    {totalCount} {totalCount === 1 ? "article" : "articles"}
                  </span>
                  {latest && <span className="pill">Latest · {latest}</span>}
                </div>
                {service && (
                  <Link
                    href={service.href}
                    className="group flex w-full max-w-sm items-center justify-between gap-4 rounded-[1.5rem] border border-ink/10 bg-card px-6 py-5 transition hover:border-brand"
                  >
                    <span>
                      <span className="block text-xs uppercase tracking-[0.14em] text-ink-soft">Need a hand?</span>
                      <span className="serif mt-1 block text-xl leading-tight">{service.label} services</span>
                    </span>
                    <span aria-hidden className="text-xl text-brand transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                )}
              </div>
            </div>

            {/* category bar */}
            <nav aria-label="Blog categories" className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
              <ul className="flex w-max gap-2 py-5 md:w-auto md:flex-wrap">
                <li>
                  <Link
                    href="/blog"
                    className="inline-block whitespace-nowrap rounded-full border border-ink/20 px-4 py-2 text-sm text-ink-soft transition hover:border-ink/50 hover:text-ink"
                  >
                    All articles
                  </Link>
                </li>
                {categories.map((c) => {
                  const active = c.id === activeCategoryId;
                  return (
                    <li key={c.id}>
                      <Link
                        href={`/category/${c.slug}`}
                        aria-current={active ? "page" : undefined}
                        className={`inline-block whitespace-nowrap rounded-full border px-4 py-2 text-sm transition ${
                          active ? "border-brand bg-brand text-cream" : "border-ink/20 text-ink-soft hover:border-ink/50 hover:text-ink"
                        }`}
                      >
                        {c.name}
                        {c.count ? <span className={active ? "text-cream/70" : "text-ink/40"}> · {c.count}</span> : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </section>

        {/* latest article */}
        {featured && (
          <section className={`${wrap} pt-6 pb-14 md:pb-20`}>
            <div className="mx-auto max-w-[1480px]">
              <article className="group grid items-center gap-8 rounded-[2rem] border border-ink/10 bg-card p-4 md:p-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
                <Link href={`/${featured.slug}`} className="block aspect-video overflow-hidden rounded-[1.5rem] bg-muted">
                  {featured.featuredImageUrl ? (
                    <img
                      src={featured.featuredImageUrl}
                      alt={featured.title}
                      fetchPriority="high"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="h-full w-full bg-ink/5" />
                  )}
                </Link>
                <div className="px-2 pb-4 lg:px-0 lg:pb-0 lg:pr-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-ink-soft">
                    <span className="rounded-full bg-brand px-3 py-1 text-cream">Latest</span>
                    {featured.categories?.[0] && <span className="rounded-full bg-ink/[0.06] px-3 py-1">{featured.categories[0].name}</span>}
                    <span>{featured.formattedDate}</span>
                    {featured.readTime && <span>· {featured.readTime}</span>}
                  </div>
                  <h2 className="serif mt-5 text-3xl leading-tight md:text-4xl">
                    <Link href={`/${featured.slug}`} className="transition-colors group-hover:text-brand">
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-4 line-clamp-3 leading-relaxed text-ink-soft">{featured.excerpt}</p>
                  <Link href={`/${featured.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm text-brand">
                    Read the article <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            </div>
          </section>
        )}

        {/* the rest */}
        {(rest.length > 0 || totalPages > 1) && (
          <section className={`${wrap} pb-16 md:pb-24`}>
            <div className="mx-auto max-w-[1480px]">
              <h2 className="eyebrow mb-8 font-sans">More articles</h2>
              <BlogList initialPosts={rest} totalPages={totalPages} categoryId={categoryId} tagId={tagId} />
            </div>
          </section>
        )}

        {/* related topics */}
        {topics.length > 0 && (
          <section className={`${wrap} pb-16 md:pb-24`}>
            <div className="mx-auto max-w-[1480px] border-t border-ink/15 pt-10">
              <h2 className="eyebrow mb-5 font-sans">Related topics</h2>
              <ul className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <li key={t.id}>
                    <Link
                      href={`/tag/${t.slug}`}
                      className="inline-block rounded-full bg-ink/[0.05] px-3.5 py-1.5 text-sm text-ink-soft transition hover:bg-ink/10 hover:text-ink"
                    >
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* closing CTA */}
        <section className={`${wrap} pb-20 md:pb-28`}>
          <div className="mx-auto max-w-[1480px] rounded-[2rem] bg-ink-gradient p-10 text-cream md:p-16">
            <h2 className="serif max-w-3xl text-[clamp(2rem,5vw,4rem)] leading-[1.05]">
              Rather have it <span className="serif-italic">done for you?</span>
            </h2>
            <p className="mt-6 max-w-xl text-cream/70">
              Tell us what you&apos;re working on. We&apos;ll reply with a clear plan, whether it&apos;s a retainer or a one-time project.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-cream px-7 py-4 text-sm text-ink transition hover:opacity-90">
                Book a consultation <span aria-hidden>→</span>
              </Link>
              <Link href={service?.href ?? "/services"} className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-7 py-4 text-sm transition hover:border-cream">
                {service ? `Explore ${service.label.toLowerCase()}` : "Explore our services"}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

/** The most used tags across a set of posts, for the "Related topics" row. */
export function topicsFromPosts(posts: BlogPost[], limit = 14, exclude?: number): TaxonomyTerm[] {
  const counts = new Map<number, TaxonomyTerm & { n: number }>();
  posts.forEach((p) =>
    p.tags?.forEach((t) => {
      if (t.id === exclude) return;
      const e = counts.get(t.id);
      e ? e.n++ : counts.set(t.id, { ...t, n: 1 });
    }),
  );
  return [...counts.values()].sort((a, b) => b.n - a.n).slice(0, limit);
}
