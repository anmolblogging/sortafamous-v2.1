// Cookie consent: what the visitor agreed to, stored in a first-party cookie.
// Read by the inline Consent Mode script in app/layout.tsx (keep the cookie
// name and JSON shape in sync with it).

export const CONSENT_COOKIE = "sf_consent";
/** Bump when the cookie categories or policy change, so everyone is asked again. */
export const CONSENT_VERSION = 2; // 2: Google Ads added (17 Dec 2026)
const MAX_AGE_SECONDS = 180 * 24 * 60 * 60; // 6 months

export const META_PIXEL_ID = "917020514406906";

export type ConsentChoices = { analytics: boolean; marketing: boolean; functional: boolean };
export type Consent = ConsentChoices & {
  /** Random ID for this browser's consent record. */
  id: string;
  /** When consent was given or last changed (ISO). */
  ts: string;
  v: number;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[] };
    _fbq?: unknown;
  }
}

export function readConsent(): Consent | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`));
  if (!m) return null;
  try {
    const c = JSON.parse(decodeURIComponent(m[1])) as Consent;
    return c.v === CONSENT_VERSION ? c : null;
  } catch {
    return null;
  }
}

export function saveConsent(choices: ConsentChoices): Consent {
  const previous = readConsent();
  const consent: Consent = {
    ...choices,
    id: previous?.id ?? crypto.randomUUID(),
    ts: new Date().toISOString(),
    v: CONSENT_VERSION,
  };
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(consent))}; Max-Age=${MAX_AGE_SECONDS}; Path=/; SameSite=Lax; Secure`;
  applyConsent(consent, previous);
  window.dispatchEvent(new CustomEvent("sf-consent", { detail: consent }));
  return consent;
}

/** Passes the choices to Google Consent Mode and loads or pauses the Meta Pixel. */
export function applyConsent(consent: Consent, previous?: Consent | null) {
  window.gtag?.("consent", "update", {
    analytics_storage: consent.analytics ? "granted" : "denied",
    ad_storage: consent.marketing ? "granted" : "denied",
    ad_user_data: consent.marketing ? "granted" : "denied",
    ad_personalization: consent.marketing ? "granted" : "denied",
  });
  if (previous?.analytics && !consent.analytics) deleteCookies(/^_ga/);

  if (consent.marketing) loadMetaPixel();
  else if (window.fbq) window.fbq("consent", "revoke");
  if (previous?.marketing && !consent.marketing) {
    deleteCookies(/^_fbp$/);
    deleteCookies(/^_gcl_/); // Google Ads
    try {
      localStorage.removeItem("lastExternalReferrer");
      localStorage.removeItem("lastExternalReferrerTime");
    } catch {}
  }
}

/** Meta Pixel, loaded only after marketing consent. */
function loadMetaPixel() {
  if (window.fbq) {
    window.fbq("consent", "grant");
    return;
  }
  const fbq = function (...args: unknown[]) {
    const self = fbq as unknown as { callMethod?: (...a: unknown[]) => void; queue: unknown[] };
    if (self.callMethod) self.callMethod(...args);
    else self.queue.push(args);
  } as Window["fbq"] & { push?: unknown; loaded?: boolean; version?: string; queue: unknown[] };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");
}

function deleteCookies(name: RegExp) {
  for (const part of document.cookie.split(";")) {
    const key = part.split("=")[0].trim();
    if (!name.test(key)) continue;
    for (const domain of ["", location.hostname, `.${location.hostname.replace(/^www\./, "")}`]) {
      document.cookie = `${key}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ""}`;
    }
  }
}

/** Opens the preferences panel (used by the footer "Cookie settings" link). */
export function openCookieSettings() {
  window.dispatchEvent(new Event("sf-open-cookie-settings"));
}
