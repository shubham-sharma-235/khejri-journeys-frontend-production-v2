"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { Button } from "@/components/ui/Button";
import { analyticsConfig } from "@/lib/analytics";
import { useConsent } from "./ConsentProvider";

export function ConsentBanner() {
  const { bannerOpen, save, consent } = useConsent();
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(consent?.analytics ?? false);
  const [marketing, setMarketing] = useState(consent?.marketing ?? false);
  const titleId = useId();
  const hasAnalytics = Boolean(analyticsConfig.ga4Id || analyticsConfig.gtmId);
  const hasMarketing = Boolean(analyticsConfig.metaPixelId);

  return (
    <AnimatePresence>
      {bannerOpen && (
        <m.section
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-card border border-line bg-ivory p-6 shadow-soft sm:inset-x-6 sm:bottom-6 sm:left-6 sm:mx-0"
        >
          <h2 id={titleId} className="font-display text-2xl text-forest">
            Your privacy
          </h2>
          <p className="mt-2 text-[0.9375rem] text-stone">
            We use essential storage to run this site. With your permission, we&rsquo;d also like to use analytics
            {hasMarketing ? " and marketing" : ""} cookies to understand how the site is used. See our{" "}
            <Link href="/cookie-policy" className="text-olive underline underline-offset-2">
              Cookie Policy
            </Link>
            .
          </p>

          {custom && (
            <fieldset className="mt-5 space-y-3">
              <legend className="sr-only">Cookie preferences</legend>
              <label className="flex items-start gap-3 text-[0.9375rem]">
                <input type="checkbox" checked disabled className="mt-1 h-4 w-4 accent-olive" />
                <span>
                  <strong className="font-semibold">Essential</strong> — always on
                </span>
              </label>
              {hasAnalytics && (
                <label className="flex items-start gap-3 text-[0.9375rem]">
                  <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="mt-1 h-4 w-4 accent-olive" />
                  <span>
                    <strong className="font-semibold">Analytics</strong> — anonymous usage statistics
                  </span>
                </label>
              )}
              {hasMarketing && (
                <label className="flex items-start gap-3 text-[0.9375rem]">
                  <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-1 h-4 w-4 accent-olive" />
                  <span>
                    <strong className="font-semibold">Marketing</strong> — measure advertising effectiveness
                  </span>
                </label>
              )}
            </fieldset>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            {custom ? (
              <Button size="sm" onClick={() => save({ analytics: hasAnalytics && analytics, marketing: hasMarketing && marketing })}>
                Save preferences
              </Button>
            ) : (
              <Button size="sm" onClick={() => save({ analytics: hasAnalytics, marketing: hasMarketing })}>
                Accept all
              </Button>
            )}
            <Button size="sm" variant="secondary" onClick={() => save({ analytics: false, marketing: false })}>
              Essential only
            </Button>
            {!custom && (
              <Button size="sm" variant="text" onClick={() => setCustom(true)}>
                Customise
              </Button>
            )}
          </div>
        </m.section>
      )}
    </AnimatePresence>
  );
}

/** Footer link to reopen the preferences — only rendered when tracking exists. */
export function CookieSettingsButton({ className }: { className?: string }) {
  const { openSettings } = useConsent();
  const hasTracking = Boolean(analyticsConfig.ga4Id || analyticsConfig.gtmId || analyticsConfig.metaPixelId);
  if (!hasTracking) return null;
  return (
    <button type="button" onClick={openSettings} className={className}>
      Cookie settings
    </button>
  );
}
