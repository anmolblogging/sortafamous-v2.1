import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse, after } from "next/server";
import { pingRecentPosts } from "@/lib/indexnow";

/**
 * Instant updates from WordPress.
 *
 * WordPress calls this link whenever a post, page or property is published,
 * edited, unpublished or deleted. The whole site's cached pages are then marked
 * out of date, so the very next visitor gets fresh content from WordPress.
 *
 * Recently edited articles are also sent to IndexNow (lib/indexnow.ts).
 *
 * Protected by the REVALIDATE_SECRET environment variable (set in Vercel).
 * WordPress sends it in the "x-revalidate-secret" header (or ?secret=...).
 */
export const dynamic = "force-dynamic";

function handle(req: NextRequest) {
  const expected = process.env.REVALIDATE_SECRET;
  const given =
    req.headers.get("x-revalidate-secret") ??
    req.nextUrl.searchParams.get("secret");

  if (!expected || given !== expected) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  revalidatePath("/", "layout");
  // These two are files, not pages, so the line above does not reach them.
  revalidatePath("/sitemap.xml");
  revalidatePath("/llms.txt");
  // Tell Bing (IndexNow) about the article that just changed, after replying
  // so WordPress isn't kept waiting.
  after(() => pingRecentPosts().catch(() => {}));
  return NextResponse.json({ ok: true, revalidated: new Date().toISOString() });
}

export const POST = handle;
export const GET = handle;
