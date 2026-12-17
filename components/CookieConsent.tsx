"use client";

import { useEffect, useState } from "react";
import { applyConsent, readConsent, saveConsent, type ConsentChoices } from "@/lib/consent";

const CATEGORIES: { key: keyof ConsentChoices; title: string; text: string }[] = [
  {
    key: "analytics",
    title: "Analytics",
    text: "Google Analytics helps us understand which pages are visited and how people find us. Cookies: _ga, _ga_0QMZDRK92R.",
  },
  {
    key: "marketing",
    title: "Marketing",
    text: "The Meta Pixel and Google Ads measure the results of our ad campaigns on Facebook, Instagram and Google. Cookies: _fbp, _gcl_au.",
  },
  {
    key: "functional",
    title: "Functional",
    text: "Lets us show the embedded Google Map of our office. Google sets its own cookies when the map loads.",
  },
];

const NONE: ConsentChoices = { analytics: false, marketing: false, functional: false };
const ALL: ConsentChoices = { analytics: true, marketing: true, functional: true };

/**
 * Cookie banner and preferences panel. Nothing non-essential runs until the
 * visitor chooses; the choice is saved for 6 months and can be changed from
 * the "Cookie settings" link in the footer.
 */
export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [choices, setChoices] = useState<ConsentChoices>(NONE);

  useEffect(() => {
    const saved = readConsent();
    if (saved) {
      applyConsent(saved);
      setChoices({ analytics: saved.analytics, marketing: saved.marketing, functional: saved.functional });
    } else {
      setShowBanner(true);
    }
    const open = () => {
      const current = readConsent();
      if (current) setChoices({ analytics: current.analytics, marketing: current.marketing, functional: current.functional });
      setShowPanel(true);
    };
    window.addEventListener("sf-open-cookie-settings", open);
    return () => window.removeEventListener("sf-open-cookie-settings", open);
  }, []);

  const decide = (c: ConsentChoices) => {
    saveConsent(c);
    setChoices(c);
    setShowBanner(false);
    setShowPanel(false);
  };

  if (!showBanner && !showPanel) return null;

  const button = "rounded-full px-5 py-2.5 text-sm transition";
  const primary = `${button} bg-brand text-cream hover:opacity-90`;
  const secondary = `${button} border border-ink/20 text-ink hover:border-ink/50`;

  if (showPanel) {
    return (
      <div className="fixed inset-0 z-[10000] flex items-end justify-center bg-ink/40 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="cookie-panel-title">
        <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[1.5rem] bg-cream p-6 text-ink shadow-2xl md:p-8">
          <h2 id="cookie-panel-title" className="serif text-3xl">Cookie preferences</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Choose which cookies we may use. You can change this at any time from &ldquo;Cookie settings&rdquo; at the
            bottom of every page. See our <a href="/cookie-policy" className="underline hover:text-ink">Cookie Policy</a>.
          </p>

          <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
            <div className="flex items-start justify-between gap-6 py-4">
              <div>
                <div className="font-medium">Strictly necessary</div>
                <p className="mt-1 text-sm text-ink-soft">Remember your cookie choice and basic site behaviour. Always on.</p>
              </div>
              <span className="shrink-0 text-xs text-ink-soft pt-1">Always on</span>
            </div>
            {CATEGORIES.map((c) => (
              <label key={c.key} className="flex cursor-pointer items-start justify-between gap-6 py-4">
                <div>
                  <div className="font-medium">{c.title}</div>
                  <p className="mt-1 text-sm text-ink-soft">{c.text}</p>
                </div>
                <input
                  type="checkbox"
                  className="mt-1 h-5 w-5 shrink-0 accent-brand"
                  checked={choices[c.key]}
                  onChange={(e) => setChoices((prev) => ({ ...prev, [c.key]: e.target.checked }))}
                />
              </label>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className={primary} onClick={() => decide(choices)}>Save preferences</button>
            <button type="button" className={secondary} onClick={() => decide(ALL)}>Accept all</button>
            <button type="button" className={secondary} onClick={() => decide(NONE)}>Reject all</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-[10000] rounded-[1.5rem] border border-ink/10 bg-cream p-5 text-ink shadow-2xl sm:left-6 sm:right-auto sm:bottom-6 sm:max-w-md md:p-6"
    >
      <p className="font-medium">We value your privacy</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        We use cookies for analytics and to measure our marketing, only if you agree. Necessary cookies keep the site
        working. <a href="/cookie-policy" className="underline hover:text-ink">Cookie Policy</a>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={primary} onClick={() => decide(ALL)}>Accept all</button>
        <button type="button" className={secondary} onClick={() => decide(NONE)}>Reject all</button>
        <button type="button" className={`${button} text-ink-soft underline-offset-4 hover:underline`} onClick={() => setShowPanel(true)}>
          Manage
        </button>
      </div>
    </div>
  );
}
