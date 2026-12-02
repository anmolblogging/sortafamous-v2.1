"use client";

import { openCookieSettings } from "@/lib/consent";

/** Footer link that reopens the cookie preferences panel. */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie settings
    </button>
  );
}
