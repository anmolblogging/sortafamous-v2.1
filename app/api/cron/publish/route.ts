/**
 * Daily nudge so scheduled articles go out on their date.
 *
 * WordPress only releases a scheduled post when something visits it, and this
 * site caches its pages, so visits can be hours apart. Vercel Cron calls this
 * link each day just after 11:00 IST (see vercel.json); it opens WordPress's
 * own public cron page, which publishes anything due. WordPress then tells the
 * site to refresh through /api/revalidate.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET() {
  const res = await fetch(`https://cms.sortafamous.in/wp-cron.php?doing_wp_cron=${Date.now() / 1000}`, {
    cache: "no-store",
  }).catch(() => null);
  return Response.json({ ok: Boolean(res?.ok) }, { status: res?.ok ? 200 : 502 });
}
