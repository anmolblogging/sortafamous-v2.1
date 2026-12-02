import { WP_API_BASE } from "@/lib/blogs";
import { SITE_URL } from "@/lib/site";

// IndexNow (https://www.indexnow.org) tells Bing and other participating
// search engines about changed URLs straight away. The key is public by
// design; Bing verifies it at /<key>.txt.
export const INDEXNOW_KEY = "f3cf7dda5943cfa6de25760a52b12095";

/** Posts edited within this window count as "just changed". */
const RECENT_MS = 6 * 60 * 60 * 1000;

/**
 * Sends recently published or edited articles (plus the blog page) to
 * IndexNow. Reads WordPress directly, uncached, so it sees the edit that
 * triggered the call.
 */
export async function pingRecentPosts(): Promise<{ submitted: string[]; status?: number }> {
  const res = await fetch(
    `${WP_API_BASE}/posts?per_page=20&orderby=modified&order=desc&_fields=slug,modified_gmt`,
    { cache: "no-store" },
  );
  if (!res.ok) return { submitted: [] };
  const posts: { slug: string; modified_gmt: string }[] = await res.json();
  const recent = posts.filter((p) => Date.now() - Date.parse(`${p.modified_gmt}Z`) < RECENT_MS);
  if (!recent.length) return { submitted: [] };

  const urlList = [...recent.map((p) => `${SITE_URL}/${p.slug}`), `${SITE_URL}/blog`];
  const ping = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE_URL).host,
      key: INDEXNOW_KEY,
      keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
      urlList,
    }),
  });
  return { submitted: urlList, status: ping.status };
}
