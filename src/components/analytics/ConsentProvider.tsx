"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { trackingConfigured } from "@/lib/analytics";

export type Consent = { analytics: boolean; marketing: boolean };
type Stored = Consent & { v: 1; at: string };

const STORAGE_KEY = "kj-consent";

type Ctx = {
  consent: Consent | null;
  ready: boolean;
  bannerOpen: boolean;
  openSettings: () => void;
  save: (c: Consent) => void;
};

const ConsentCtx = createContext<Ctx>({ consent: null, ready: false, bannerOpen: false, openSettings: () => {}, save: () => {} });

function readStored(): Consent | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Stored;
    return v.v === 1 ? { analytics: !!v.analytics, marketing: !!v.marketing } : null;
  } catch {
    return null;
  }
}

/**
 * Stores the visitor's choice for non-essential cookies. No analytics or
 * marketing script loads until the visitor opts in. If no tracking IDs are
 * configured there is nothing to consent to, and no banner is shown.
 */
export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    const stored = readStored();
    /* eslint-disable react-hooks/set-state-in-effect -- reading localStorage after hydration */
    setConsent(stored);
    setBannerOpen(trackingConfigured && !stored);
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    if (stored) window.__kjConsent = stored;
  }, []);

  const save = useCallback((c: Consent) => {
    setConsent(c);
    setBannerOpen(false);
    window.__kjConsent = c;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...c, v: 1, at: new Date().toISOString() } satisfies Stored));
    } catch {
      /* storage unavailable — consent applies to this visit only */
    }
    // Withdrawing consent after scripts loaded: reload to unload them cleanly.
    window.gtag?.("consent", "update", {
      analytics_storage: c.analytics ? "granted" : "denied",
      ad_storage: c.marketing ? "granted" : "denied",
      ad_user_data: c.marketing ? "granted" : "denied",
      ad_personalization: c.marketing ? "granted" : "denied",
    });
  }, []);

  const openSettings = useCallback(() => setBannerOpen(true), []);

  return <ConsentCtx.Provider value={{ consent, ready, bannerOpen, openSettings, save }}>{children}</ConsentCtx.Provider>;
}

export function useConsent() {
  return useContext(ConsentCtx);
}
