/**
 * Legal page status. Set NEXT_PUBLIC_LEGAL_APPROVED=true only after the
 * business owner (ideally with legal advice) has reviewed and completed every
 * section marked for review. Until then, pages show a "starter template" note
 * and highlight passages that need attention.
 */
export const legalConfig = {
  approved: process.env.NEXT_PUBLIC_LEGAL_APPROVED === "true",
  /** e.g. "1 March 2026" */
  lastUpdated: process.env.NEXT_PUBLIC_LEGAL_LAST_UPDATED?.trim() || null,
  /** Registered business name, if different from the trading name */
  legalEntityName: process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME?.trim() || null,
};
