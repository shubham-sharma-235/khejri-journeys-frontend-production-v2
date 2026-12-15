"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { EnquiryContext } from "@/types/travel";

type State = { context: EnquiryContext; hasStickyBar: boolean };
type Ctx = State & { set: (s: State | null) => void };

const defaultState: State = { context: { kind: "general" }, hasStickyBar: false };
const WhatsAppCtx = createContext<Ctx>({ ...defaultState, set: () => {} });

/** Holds the current page's enquiry context so the floating button can send a relevant message. */
export function WhatsAppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(defaultState);
  return <WhatsAppCtx.Provider value={{ ...state, set: (s) => setState(s ?? defaultState) }}>{children}</WhatsAppCtx.Provider>;
}

export function useWhatsAppContext() {
  return useContext(WhatsAppCtx);
}

/** Drop into a page to give the floating WhatsApp button page-specific context. */
export function SetWhatsAppContext({ context, hasStickyBar = false }: { context: EnquiryContext; hasStickyBar?: boolean }) {
  const { set } = useWhatsAppContext();
  const key = JSON.stringify(context);
  useEffect(() => {
    set({ context: JSON.parse(key) as EnquiryContext, hasStickyBar });
    return () => set(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, hasStickyBar]);
  return null;
}
