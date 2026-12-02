import Link from "next/link";

type Crumb = { name: string; href?: string };

/**
 * Visible breadcrumb trail. Mirrors the BreadcrumbList schema on the same
 * page; the last crumb is the current page and is not a link.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((c, i) => (
          <li key={i} className="flex min-w-0 items-center gap-2">
            {i > 0 && <span aria-hidden className="text-ink/30">›</span>}
            {c.href ? (
              <Link href={c.href} className="transition hover:text-ink">
                {c.name}
              </Link>
            ) : (
              <span aria-current="page" className="truncate text-ink max-w-[16rem] sm:max-w-md">
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
