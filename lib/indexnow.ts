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
  // Edited posts by edit time, and new ones by publish time: a scheduled post
  // goes live days after its last edit, so the edit time alone would miss it.
  const read = async (field: "modified" | "date") => {
    const res = await fetch(
      `${WP_API_BASE}/posts?per_page=20&orderby=${field}&order=desc&_fields=slug,date_gmt,modified_gmt`,
      { cache: "no-store" },
    );
    return res.ok ? ((await res.json()) as { slug: string; date_gmt: string; modified_gmt: string }[]) : [];
  };
  const posts = [...(await read("modified")), ...(await read("date"))];
  const isRecent = (gmt: string) => Date.now() - Date.parse(`${gmt}Z`) < RECENT_MS;
  const recent = [...new Set(posts.filter((p) => isRecent(p.modified_gmt) || isRecent(p.date_gmt)).map((p) => p.slug))];
  if (!recent.length) return { submitted: [] };

  const urlList = [...recent.map((slug) => `${SITE_URL}/${slug}`), `${SITE_URL}/blog`];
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
