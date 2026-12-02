"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * Sends a GA4 event when a visitor taps a WhatsApp, phone or email link
 * anywhere on the site. GA4 does not count these on its own.
 */
export function ContactClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) track("whatsapp_click");
      else if (href.startsWith("tel:")) track("phone_click");
      else if (href.startsWith("mailto:")) track("email_click");
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
