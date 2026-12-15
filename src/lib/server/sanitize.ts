import "server-only";

/** Removes control characters and invisible formatting, normalises whitespace. */
export function sanitizeText(value: string, { multiline = false } = {}): string {
  let v = value.normalize("NFKC");
  // strip control chars except newline/tab, and bidi/zero-width characters
  v = v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩﻿]/g, "");
  if (multiline) {
    v = v.replace(/\r\n?/g, "\n").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n");
  } else {
    v = v.replace(/\s+/g, " ");
  }
  return v.trim();
}

/** Recursively sanitises every string in a plain object/array. */
export function sanitizeDeep<T>(input: T, multilineKeys: string[] = []): T {
  const walk = (value: unknown, key?: string): unknown => {
    if (typeof value === "string") return sanitizeText(value, { multiline: key ? multilineKeys.includes(key) : false });
    if (Array.isArray(value)) return value.map((v) => walk(v));
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, walk(v, k)]));
    }
    return value;
  };
  return walk(input) as T;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
